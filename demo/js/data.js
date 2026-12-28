// Loads one case, decodes the binaries, caches frames. Everything handed out is in THREE.JS WORLD COORDINATES
// (x right, y up, z toward the first camera): cv (x,y,z) -> (x,-y,-z) is applied here, once, and nowhere else.
//
// Case
//   id, meta (case.json), N, fps, width, height (source px), W, H (grid)
//   cam {fx,fy,cx,cy (grid px), invMin, invMax, c2w: [N] of Float32Array(16) column-major, three convention}
//   depth Uint16Array, label Uint8Array   (stream in; geomReady(f) says whether frame f has arrived)
//   frames: FrameStore   .get(f) ImageBitmap|null now   .ensure(f) Promise<ImageBitmap> (cached, may be evicted)   .decode(f) private copy
//   z(f,u,v) metric depth at a grid pixel (0 = invalid)     labelAt(f,x,y) label at a source px
//   lift(f,x,y,out[3],{label}) source px -> world xyz; median of valid depth in a 5x5 window (only pixels of `label` if given); null if none
//   gridToPx(u,v) / pxToGrid(x,y)
//   plate {pad:[px,py], W, H, up, segs:[{from,to,c2w,file,moving?}]} | null   the clean background; loadSeg(i) -> its pictures + depth
//   fg Uint8Array [N,H,W,2]: class (0 belongs to the plate, 1-4 as label, 5 another moving thing), cut<<7 | distance to the class border in 1/16 px
//   loadMetric(id) -> Promise<data|null>; afterwards case[id] holds the data below; null = the file does not exist
//
// case.robot       {links:[{name, ref, length, n, m, p90:[N], has(f), T(f, target:Matrix4)->Matrix4|null,
//                    refPts F32[n*3], tracks F32[N*n*3], vis U8[N*n], ghost F32[m*3], ghostRGB U8[m*3], residual F32[N*n] (|track-T ref|/length, NaN if no T)}]}
// case.object      {ref, kind, grid:[gw,gh], frames:[N], patches F32[N*gh*gw], match I16[N*gh*gw], refURL, cropURL(f)}
// case.contact     json + a3,b3 flipped to world, tracks F32[N*(no+nt)*2] source px, vis U8
// case.solidity    json + pen F32 rows [frame,x,y,z,depth], penAt(f) -> subarray, solid F32[k*3], shellAt(f)-> {frame, points F32} of the nearest key frame
// case.persistence json as is
import { Matrix4 } from 'three';

const J = async (url, signal) => {
  const r = await fetch(url, { signal });
  if (!r.ok) throw Object.assign(new Error(`${r.status} ${url}`), { status: r.status });
  return r.json();
};

/** gunzip a url into `into` (Uint8Array), calling progress(bytes) as it streams. A server that already decoded gzip works too. */
async function gunzipInto(url, into, signal, progress) {      // one more try: a phone drops connections
  try { return await gunzipOnce(url, into, signal, progress); } catch (e) { if (e.name === 'AbortError' || e.status === 404) throw e; await new Promise(r => setTimeout(r, 1500)); if (signal?.aborted) throw e; return gunzipOnce(url, into, signal, progress); }
}
async function gunzipOnce(url, into, signal, progress) {
  const r = await fetch(url, { signal });
  if (!r.ok) throw Object.assign(new Error(`${r.status} ${url}`), { status: r.status });
  const [head, rest] = await peek(r.body);
  const stream = head[0] === 0x1f && head[1] === 0x8b ? rest.pipeThrough(new DecompressionStream('gzip')) : rest;
  const rd = stream.getReader(); let at = 0, parts = into ? null : [];
  for (;;) {
    const { done, value } = await rd.read();
    if (done) break;
    if (into) into.set(at + value.length > into.length ? value.subarray(0, into.length - at) : value, at); else parts.push(value);
    at += value.length; progress?.(at);
  }
  if (into) { if (at !== into.length) console.warn(`${url}: ${at} bytes, expected ${into.length}`); return into; }
  const out = new Uint8Array(at); let o = 0;
  for (const p of parts) { out.set(p, o); o += p.length; }
  return out;
}
async function peek(body) {
  const rd = body.getReader(); const first = (await rd.read()).value || new Uint8Array(0);
  return [first, new ReadableStream({
    start(c) { c.enqueue(first); },
    async pull(c) { const { done, value } = await rd.read(); if (done) c.close(); else c.enqueue(value); },
    cancel(e) { return rd.cancel(e); },
  })];
}
const bytes = (url, signal) => gunzipInto(url, null, signal);
const f32 = b => new Float32Array(b.buffer, b.byteOffset, b.byteLength >> 2);
const flip = (a, stride = 3, off = 0) => { for (let i = off; i < a.length; i += stride) { a[i + 1] = -a[i + 1]; a[i + 2] = -a[i + 2]; } return a; };
/** row-major cv pose -> column-major three pose: F M F, F = diag(1,-1,-1,1) */
const flipPose = m => {
  const s = [1, -1, -1, 1], o = new Float32Array(16);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) o[c * 4 + r] = m[r * 4 + c] * s[r] * s[c];
  return o;
};

export class FrameStore {
  constructor(base, N, { keep = 160, signal } = {}) {
    Object.assign(this, { base, N, keep, signal, blobs: new Array(N), bmp: new Map(), busy: new Map(), focus: 0, onReady: null, loaded: 0 });
    this.queue = null; this.active = 0;
  }
  url(f) { return `${this.base}frames/${String(f).padStart(4, '0')}.webp`; }
  get(f) { const b = this.bmp.get(f); if (b) { this.bmp.delete(f); this.bmp.set(f, b); } return b || null; }
  has(f) { return this.bmp.has(f); }
  async #blob(f) {
    return this.blobs[f] ||= fetch(this.url(f), { signal: this.signal }).then(r => {
      if (!r.ok) throw new Error(`${r.status} frame ${f}`); return r.blob();
    }).then(b => { this.loaded++; return b; });
  }
  ensure(f) {
    const hit = this.bmp.get(f); if (hit) return Promise.resolve(hit);
    let p = this.busy.get(f);
    if (!p) {
      p = this.#blob(f).then(b => createImageBitmap(b, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' })).then(b => {
        if (this.dead) { b.close(); throw new DOMException('gone', 'AbortError'); }
        this.bmp.set(f, b); this.#evict(); this.onReady?.(f); return b;
      }).finally(() => this.busy.delete(f));
      this.busy.set(f, p);
    }
    return p;
  }
  /** a private decoded copy, outside the cache; close() it yourself */
  decode(f) { return this.#blob(f).then(b => createImageBitmap(b, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' })); }
  #dist(f) { const d = (f - this.focus + this.N) % this.N; return Math.min(d, (this.N - d) * 3); }   // ahead of the playhead first
  #evict() {
    while (this.bmp.size > this.keep) {
      let worst = -1, wd = -1;
      for (const k of this.bmp.keys()) { const d = this.#dist(k); if (d > wd) { wd = d; worst = k; } }
      this.bmp.get(worst).close(); this.bmp.delete(worst);
    }
  }
  /** keep decoding around the focus until the cache is full */
  pump(focus = this.focus) {
    this.focus = focus;
    while (!this.dead && this.active < 8) {
      let best = -1, bd = Math.min(this.keep * .72, this.N) + 1;
      if (this.keep >= this.N) bd = Infinity;
      for (let f = 0; f < this.N; f++) if (!this.bmp.has(f) && !this.busy.has(f) && !this.failed?.has(f)) { const d = this.#dist(f); if (d < bd) { bd = d; best = f; } }
      if (best < 0) break;
      this.active++;
      this.ensure(best).catch(e => { if (e.name !== 'AbortError') { (this.failed ||= new Set()).add(best); console.warn(e.message); } })
        .finally(() => { this.active--; this.pump(); });
    }
  }
  dispose() { this.dead = true; for (const b of this.bmp.values()) b.close(); this.bmp.clear(); }
}

export class Case {
  constructor(id, { compact = false } = {}) {
    this.id = id; this.base = new URL(`../cases/${id}/`, import.meta.url).href;
    this.abort = new AbortController(); this.compact = compact; this.pending = {}; this.gotDepth = this.gotLabel = 0;
  }
  async open(first = 0) {
    const s = this.abort.signal;
    const [meta, cam, plate] = await Promise.all([J(this.base + 'case.json', s), J(this.base + 'camera.json', s), J(this.base + 'plate.json', s).catch(e => { if (e.name === 'AbortError') throw e; return null; })]);
    this.plate = plate && { ...plate, up: [plate.up[0], -plate.up[1], -plate.up[2]], segs: plate.segs.map(g => ({ ...g, c2w: flipPose(g.c2w) })) }; this.segs = new Map();
    this.meta = meta; Object.assign(this, { N: meta.N, fps: meta.fps, width: meta.width, height: meta.height, W: meta.gridW, H: meta.gridH });
    this.cam = { ...cam, c2w: cam.c2w.map(flipPose) };
    this.frames = new FrameStore(this.base, this.N, { keep: this.compact ? 44 : 160, signal: s });
    this.size = this.W * this.H;
    this.depth = new Uint16Array(this.N * this.size); this.label = new Uint8Array(this.N * this.size); this.fg = this.plate ? new Uint8Array(this.N * this.size * 2) : null; this.gotFg = this.plate ? 0 : this.N;
    const seg = this.plate ? this.loadSeg(this.segOf(Math.min(first, this.N - 1))) : null; seg?.catch(() => {}); await this.frames.ensure(Math.min(first, this.N - 1));
    this.geometry = Promise.all([ seg, this.fg && gunzipInto(this.base + 'fg.bin.gz', this.fg, s, n => { this.gotFg = n / (2 * this.size) | 0; this.onGeom?.(); }),
      gunzipInto(this.base + 'depth.bin.gz', new Uint8Array(this.depth.buffer), s, n => { this.gotDepth = n / (2 * this.size) | 0; this.onGeom?.(); }),
      gunzipInto(this.base + 'label.bin.gz', this.label, s, n => { this.gotLabel = n / this.size | 0; this.onGeom?.(); }),
    ]);
    this.geometry.catch(e => { if (e.name !== 'AbortError') console.error(e); });
    return this;
  }
  geomReady(f) { return f < this.gotDepth && f < this.gotLabel && f < this.gotFg; }
  segOf(f) { return this.plate ? this.plate.segs.findIndex(g => f >= g.from && f < g.to) : -1; }
  /** -> {front, deep: ImageBitmap, q, qDeep: Uint16Array [H,W], bits: Uint8Array}; seg.data once it is there */
  loadSeg(i) {
    const g = this.plate?.segs[i]; if (!g) return Promise.resolve(null); const s = this.abort.signal;
    return g.pending ||= Promise.all([this.#bitmap(g.file + '.webp'), this.#bitmap(g.file + '_deep.webp'), bytes(this.base + g.file + '.bin.gz', s)]).then(([front, deep, b]) => {
      const n = this.plate.W * this.plate.H, q = new Uint16Array(b.buffer, b.byteOffset, 2 * n); return g.data = { front, deep, q: q.subarray(0, n), qDeep: q.subarray(n), bits: b.subarray(4 * n, 5 * n) };
    }).catch(e => { if (e.name === 'AbortError') throw e; console.error(e); return null; });
  }
  #bitmap(u) { return fetch(this.base + u, { signal: this.abort.signal }).then(r => { if (!r.ok) throw new Error(`${r.status} ${u}`); return r.blob(); }).then(b => createImageBitmap(b, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' })); }

  z(f, u, v) {
    if (u < 0 || v < 0 || u >= this.W || v >= this.H) return 0;
    const q = this.depth[f * this.size + v * this.W + u], { invMin: a, invMax: b } = this.cam;
    return q ? 1 / (a + (q - 1) / 4094 * (b - a)) : 0;
  }
  pxToGrid(x, y) { return [x / this.width * this.W - .5, y / this.height * this.H - .5]; }
  gridToPx(u, v) { return [(u + .5) / this.W * this.width, (v + .5) / this.H * this.height]; }
  labelAt(f, x, y) {
    const u = Math.round(x / this.width * this.W - .5), v = Math.round(y / this.height * this.H - .5);
    return u < 0 || v < 0 || u >= this.W || v >= this.H ? 0 : this.label[f * this.size + v * this.W + u];
  }
  /** grid pixel + depth -> world */
  unproject(f, u, v, z, out = [0, 0, 0]) {
    const c = this.cam, m = c.c2w[f], x = (u - c.cx) / c.fx * z, y = -(v - c.cy) / c.fy * z, w = -z;
    for (let i = 0; i < 3; i++) out[i] = m[i] * x + m[4 + i] * y + m[8 + i] * w + m[12 + i];
    return out;
  }
  lift(f, x, y, out = [0, 0, 0], { label = null, r = 2 } = {}) {
    const [u, v] = this.pxToGrid(x, y), cu = Math.round(u), cv = Math.round(v), zs = [];
    for (let j = cv - r; j <= cv + r; j++) for (let i = cu - r; i <= cu + r; i++) {
      const z = this.z(f, i, j);
      if (z && (label === null || this.label[f * this.size + j * this.W + i] === label)) zs.push(z);
    }
    if (!zs.length) return null;
    zs.sort((a, b) => a - b);
    return this.unproject(f, u, v, zs[zs.length >> 1], out);
  }

  /** false only when case.json says the metric is absent, or its file turned out to be missing */
  has(id) { return !(this.meta.metrics && this.meta.metrics[id] === null) && this[id] !== null; }
  loadMetric(id) {
    return this.pending[id] ||= (this.meta.metrics?.[id] === null ? Promise.resolve(null) : this['_' + id]()).catch(e => {
      if (e.name === 'AbortError') throw e;
      if (e.status !== 404) console.error(`${this.id}/${id}:`, e); return null;
    }).then(d => (this[id] = d));
  }
  async _robot() {
    const s = this.abort.signal, j = await J(this.base + 'robot.json', s), N = this.N;
    const links = await Promise.all(j.links.map(async L => {
      const [b, vis] = await Promise.all([bytes(`${this.base}robot_${L.name}.bin.gz`, s), bytes(`${this.base}robot_${L.name}.vis.bin.gz`, s)]);
      const { n, m } = L, nf = n * 3, F = f32(b.subarray(0, 4 * (nf + N * nf + m * 3)));
      const refPts = flip(F.slice(0, nf)), tracks = flip(F.slice(nf, nf + N * nf)), ghost = flip(F.slice(nf + N * nf, nf + N * nf + m * 3));
      const T = L.T.map(t => t && flipPose(t)), residual = new Float32Array(N * n).fill(NaN);
      for (let f = 0; f < N; f++) {
        const t = T[f]; if (!t) continue;
        for (let i = 0; i < n; i++) {
          const x = refPts[i * 3], y = refPts[i * 3 + 1], z = refPts[i * 3 + 2], o = (f * n + i) * 3;
          residual[f * n + i] = Math.hypot(t[0] * x + t[4] * y + t[8] * z + t[12] - tracks[o], t[1] * x + t[5] * y + t[9] * z + t[13] - tracks[o + 1],
            t[2] * x + t[6] * y + t[10] * z + t[14] - tracks[o + 2]) / L.length;
        }
      }
      return { ...L, poses: T, has: f => !!T[f], T: (f, M = new Matrix4()) => T[f] ? M.fromArray(T[f]) : null, refPts, tracks, vis, ghost,
        ghostRGB: b.slice(4 * (nf + N * nf + m * 3), 4 * (nf + N * nf + m * 3) + m * 3), residual };
    }));
    return { ...j, links };
  }
  async _object() {
    const s = this.abort.signal, j = await J(this.base + 'object.json', s);
    const [p, m] = await Promise.all([bytes(this.base + 'object_patches.bin.gz', s), bytes(this.base + 'object_match.bin.gz', s)]);
    return { ...j, patches: f32(p), match: new Int16Array(m.buffer), refURL: this.base + 'object_ref.webp',
      cropURL: f => `${this.base}object_crops/${String(f).padStart(4, '0')}.webp` };
  }
  async _contact() {
    const s = this.abort.signal, j = await J(this.base + 'contact.json', s);
    const [t, v] = await Promise.all([bytes(this.base + 'contact_tracks.bin.gz', s), bytes(this.base + 'contact_vis.bin.gz', s)]);
    const fl = a => a && a.map(p => p && p.every(Number.isFinite) ? [p[0], -p[1], -p[2]] : null);
    return { ...j, a3: fl(j.a3), b3: fl(j.b3), tracks: f32(t), vis: v };
  }
  async _solidity() {
    const s = this.abort.signal, j = await J(this.base + 'solidity.json', s);
    const opt = u => bytes(this.base + u, s).then(f32).catch(e => { if (e.status === 404) return new Float32Array(0); throw e; });
    const [pen, solid] = await Promise.all([opt('solidity_pen.bin.gz'), j.mesh?.length && !j.shell?.length ? new Float32Array(0) : opt('solidity_solid.bin.gz')]);
    flip(pen, 5, 1); flip(solid);
    const from = new Int32Array(this.N + 1); let r = 0; const rows = pen.length / 5;     // rows are sorted by frame
    for (let f = 0; f <= this.N; f++) { while (r < rows && pen[r * 5] < f) r++; from[f] = r; }
    const shells = (j.shell || []).map(h => ({ frame: h.frame, points: solid.subarray(h.start * 3, (h.start + h.count) * 3) }));
    return { ...j, pen, solid, shells, penAt: f => pen.subarray(from[f] * 5, from[f + 1] * 5),
      shellAt: f => shells.reduce((a, b) => !a || Math.abs(b.frame - f) < Math.abs(a.frame - f) ? b : a, null) };
  }
  _persistence() { return J(this.base + 'persistence.json', this.abort.signal); }

  dispose() { this.abort.abort(); this.frames?.dispose(); for (const g of this.plate?.segs || []) if (g.data) { g.data.front.close(); g.data.deep.close(); g.data = null; } }
}

export async function loadIndex() {
  try { const j = await J(new URL(`../cases/index${new URLSearchParams(location.search).has('archive') ? '_archive' : ''}.json`, import.meta.url).href); return Array.isArray(j) ? j : j.cases || []; }
  catch { return []; }
}
