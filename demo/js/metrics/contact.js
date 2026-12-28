// Contact fidelity: does the object start to move before anything touches it?
//   ruler         closest robot point <-> closest object point in 3D, in every frame; its length is counted in object lengths, shown as "0.6 x <the object's own silhouette>"
//   contact line  where they touch, the outline of the object that lies against the robot glows teal
//   points        CoTracker points on the object (dots, comet trails, each piece coloured by what was true when it was travelled) and on the table (pins that stay put)
//   strobe        the object moves while the ruler is still open: the real object, frozen at the frames ahead, fans out along its way; "no contact"
//   inset         close-up of the video, and the clip as gap (up) against motion (down)
// Everything on the stage is projected from world positions, so the flat video, the orbit and every view between share one code path.
import { ICONS, C, font, ramp, rgba, ease } from '../theme.js';

const sheet = document.head.appendChild(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: new URL('../../css/contact.css', import.meta.url).href })), styled = new Promise(r => { sheet.onload = sheet.onerror = r; });

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const median = a => { if (!a.length) return NaN; a.sort((x, y) => x - y); return a[a.length >> 1]; };
const fin = v => v != null && Number.isFinite(v), dist3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const TAIL = 16, AHEAD = 14, HOT = .1;       // frames of trail behind a point; frames shown ahead while the beat rests; violation that counts as red

/** per-frame signals of a case, computed once from the tracks: table drift, object speed (relative to the table), violation */
function signals(kase) {
  const d = kase.contact; if (d.sig) return d.sig;
  const { N } = kase, { no, nt, tracks: P, vis: V } = d, M = no + nt, diag = Math.hypot(kase.width, kase.height), thr = d.thr || .02;
  const drift = new Float32Array(N * 2), raw = new Float32Array(N), X = [], Y = [], noise = new Float32Array(N);
  // median step of a set of points between two frames
  const step = (f0, f1, i0, i1) => {
    X.length = Y.length = 0; for (let i = i0; i < i1; i++) if (V[f0 * M + i] && V[f1 * M + i]) { const a = (f0 * M + i) * 2, b = (f1 * M + i) * 2, x = P[b] - P[a], y = P[b + 1] - P[a + 1]; if (x === x && y === y) { X.push(x); Y.push(y); } }
    return X.length < 4 ? null : [median(X), median(Y)];
  };
  for (let f = 1; f < N; f++) {
    const t = (nt && step(f - 1, f, no, M)) || [0, 0]; drift[f * 2] = drift[f * 2 - 2] + t[0]; drift[f * 2 + 1] = drift[f * 2 - 1] + t[1];
    X.length = 0; for (let i = 0; i < no; i++) if (V[(f - 1) * M + i] && V[f * M + i]) { const a = ((f - 1) * M + i) * 2, b = (f * M + i) * 2, l = Math.hypot(P[b] - P[a] - t[0], P[b + 1] - P[a + 1] - t[1]); if (l === l) X.push(l); }
    raw[f] = X.length < 4 ? NaN : median(X) / diag;
    X.length = 0; for (let i = no; i < M; i++) if (V[(f - 1) * M + i] && V[f * M + i]) { const a = ((f - 1) * M + i) * 2, b = (f * M + i) * 2, l = Math.hypot(P[b] - P[a] - t[0], P[b + 1] - P[a + 1] - t[1]); if (l === l) X.push(l); } noise[f] = X.length < 4 ? 0 : median(X) / diag;
  }
  const speed = Array.from({ length: N }, (_, f) => { let s = 0, w = 0; for (let k = -1; k <= 1; k++) { const v = raw[f + k]; if (v === v && v !== undefined) { const q = k ? 1 : 2; s += v * q; w += q; } } return w ? Math.max(0, s / w - .0006 - 2.5 * Math.max(noise[f - 1] || 0, noise[f], noise[f + 1] || 0)) : null; });
  const top = Math.max(.004, ...speed.filter(fin)), open = f => !fin(d.dist?.[f]) ? null : d.touch?.[f] ? 0 : d.far?.[f] ? 1 : smooth(thr * .9, thr * 2.2, d.dist[f]);
  const viol = speed.map((v, f) => { const o = open(f); return v == null || o == null ? null : clamp(v / top * 1.15) ** .7 * o; });
  const ev = fin(d.event) ? d.event : null, bad = ev != null && fin(d.dist?.[ev]) && !d.touch?.[ev];
  let first = -1; if (d.touch) for (let f = 1; f < N; f++) if (d.touch[f] && !d.touch[f - 1]) { first = f; break; }
  // the red stretch that starts at the event: ends at a touch, when the object is lost, or when it has been still for a while
  let last = ev; if (bad) for (let f = ev, calm = 0; f < N && !d.touch?.[f] && fin(d.dist[f]) && d.who?.[f] === d.who?.[ev]; f++) { calm = viol[f] > .06 ? 0 : calm + 1; if (calm > 5) break; if (!calm) last = f; }
  const gap = d.gap || d.dist.map(v => fin(v) ? v / .1 : null);
  const tone = viol;
  return d.sig = { drift, speed, top, viol, tone, open, ev, bad, last, first, diag, thr, M, gap, far: clamp(Math.max(...gap.filter(fin)), .6, 3) };
}

/** world point -> source px of frame f */
function toPx(kase, f, p) {
  if (!p) return null; const m = kase.cam.c2w[f], { fx, fy, cx, cy } = kase.cam, x = p[0] - m[12], y = p[1] - m[13], z = p[2] - m[14], Z = -(m[8] * x + m[9] * y + m[10] * z); if (!(Z > 0)) return null;
  return kase.gridToPx(cx + (m[0] * x + m[1] * y + m[2] * z) / Z * fx, cy - (m[4] * x + m[5] * y + m[6] * z) / Z * fy);
}

/** which label of the video the followed thing has in each frame, and its silhouettes */
function things(kase, d) {
  const n = d.names?.length || 1, tags = Array.from({ length: n }, () => ({ 2: 0, 4: 0 })), M = d.no + d.nt;
  for (let f = 0; f < kase.N; f += 3) { const w = d.who ? d.who[f] : 0; if (w == null) continue; for (let i = 0; i < d.no; i += 3) if (d.vis[f * M + i]) { const L = kase.labelAt(f, d.tracks[(f * M + i) * 2], d.tracks[(f * M + i) * 2 + 1]); if (L === 2 || L === 4) tags[w][L]++; } }
  return tags.map(t => t[4] > t[2] ? 4 : 2);
}

/** silhouette of the thing, for the unit of the ruler: the frame where most of it is seen, cut out as an alpha mask */
function silhouette(kase, d, w, tag) {
  const { W, H, size } = kase; let bf = -1, ba = 0; const area = [];
  for (let f = 0; f < kase.N; f += 2) { if ((d.who ? d.who[f] : 0) !== w) continue; let a = 0; for (let i = f * size; i < (f + 1) * size; i++) if (kase.label[i] === tag) a++; area.push([a, f]); }
  if (!area.length) return null; area.sort((a, b) => a[0] - b[0]); [ba, bf] = area[Math.floor((area.length - 1) * .8)]; if (ba < 6) return null;
  let x0 = W, y0 = H, x1 = -1, y1 = -1; const at = (u, v) => kase.label[bf * size + v * W + u] === tag;
  for (let v = 0; v < H; v++) for (let u = 0; u < W; u++) if (at(u, v)) { x0 = Math.min(x0, u); x1 = Math.max(x1, u); y0 = Math.min(y0, v); y1 = Math.max(y1, v); }
  const w1 = x1 - x0 + 3, h1 = y1 - y0 + 3, small = new OffscreenCanvas(w1, h1), g = small.getContext('2d'), im = g.createImageData(w1, h1); for (let v = 0; v < h1; v++) for (let u = 0; u < w1; u++) { const a = u + x0 - 1, b = v + y0 - 1; im.data[(v * w1 + u) * 4 + 3] = a >= 0 && b >= 0 && a < W && b < H && at(a, b) ? 255 : 0; } g.putImageData(im, 0, 0);
  const k = 96 / Math.max(w1, h1), tall = h1 > w1 * 1.25, big = new OffscreenCanvas(Math.ceil((tall ? h1 : w1) * k), Math.ceil((tall ? w1 : h1) * k)), q = big.getContext('2d'); q.imageSmoothingQuality = 'high'; if (tall) { q.translate(big.width, 0); q.rotate(Math.PI / 2); } q.drawImage(small, 0, 0, Math.ceil(w1 * k), Math.ceil(h1 * k)); return { mask: big, w: big.width / 96, h: big.height / 96, css: {} };
}
const inked = (s, css) => { if (s.css[css]) return s.css[css]; const c = new OffscreenCanvas(s.mask.width, s.mask.height), g = c.getContext('2d'); g.drawImage(s.mask, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = css; g.fillRect(0, 0, c.width, c.height); if (Object.keys(s.css).length > 24) s.css = {}; return s.css[css] = c; };

/** world positions of every track (NaN = unknown), depth steadied in time */
function lift(kase, d) {
  const { N } = kase, { no, nt, tracks: P, vis: V } = d, M = no + nt, W = new Float32Array(N * M * 3).fill(NaN), z = new Float32Array(N), zs = [], out = [0, 0, 0], still = kase.cam.static !== false;
  for (let i = 0; i < M; i++) {
    const obj = i < no; let any = false;
    for (let f = 0; f < N; f++) {
      z[f] = NaN; const k = f * M + i; if (!V[k]) continue; const [u, v] = kase.pxToGrid(P[k * 2], P[k * 2 + 1]), cu = Math.round(u), cv = Math.round(v); zs.length = 0;
      for (let b = cv - 2; b <= cv + 2; b++) for (let a = cu - 2; a <= cu + 2; a++) { const q = kase.z(f, a, b); if (!q) continue; const L = kase.label[f * kase.size + b * kase.W + a]; if (obj ? L === 2 || L === 4 : L === 0 || L === 3) zs.push(q); }
      if (zs.length) { z[f] = median(zs); any = true; }
    }
    if (!any) continue; let all = NaN; if (!obj && still) all = median(Array.from(z).filter(fin));
    for (let f = 0; f < N; f++) {
      const k = f * M + i; if (!V[k] && obj) continue; let q = all;
      if (q !== q) { zs.length = 0; for (let r = 0; r < 14 && zs.length < 5; r++) for (const g of r ? [f - r, f + r] : [f]) if (g >= 0 && g < N && z[g] === z[g]) zs.push(z[g]); q = median(zs); }
      if (q !== q) continue; const [u, v] = kase.pxToGrid(P[k * 2], P[k * 2 + 1]); kase.unproject(f, u, v, q, out); W.set(out, k * 3);
    }
  }
  return W;
}

/** is a world point behind the robot or an object of frame f, seen from the current view? Walks from the point towards the eye through the frame's own depth */
function hidden(kase, f, p, eye, unit) {
  const m = kase.cam.c2w[f], { fx, fy, cx, cy } = kase.cam, dx = eye.x - p[0], dy = eye.y - p[1], dz = eye.z - p[2], l = Math.hypot(dx, dy, dz) || 1, step = unit * .035;
  for (let i = 0; i < 34; i++) {
    const s = step * (i + .5) / l; if (s > .9) return false; const x = p[0] + dx * s - m[12], y = p[1] + dy * s - m[13], z = p[2] + dz * s - m[14];
    const X = m[0] * x + m[1] * y + m[2] * z, Y = m[4] * x + m[5] * y + m[6] * z, Z = -(m[8] * x + m[9] * y + m[10] * z); if (Z <= 0) return false; const u = Math.round(cx + X / Z * fx), v = Math.round(cy - Y / Z * fy); if (u < 0 || v < 0 || u >= kase.W || v >= kase.H) return false;
    const L = kase.label[f * kase.size + v * kase.W + u]; if (L !== 1 && L !== 2 && L !== 4) continue; const q = kase.z(f, u, v); if (q && Z > q - unit * .01 && Z < q + unit * .16) return true;
  }
  return false;
}

const farthest = (pool, xy, n) => {
  if (!pool.length) return []; const out = [pool[0]], D = pool.map(() => 1e9);
  while (out.length < Math.min(n, pool.length)) { const l = xy(out[out.length - 1]); let b = 0; pool.forEach((i, k) => { const q = xy(i); D[k] = Math.min(D[k], Math.hypot(...q.map((v, j) => v - l[j]))); if (D[k] > D[b]) b = k; }); if (!(D[b] > 0)) break; out.push(pool[b]); } return out;
};
/** n points of every followed thing, spread evenly over it: enough to see it move, few enough to still see it */
function spread(d, N, n) {
  const M = d.no + d.nt, P = d.tracks, all = new Set(), ents = d.names?.length || 1;
  for (let w = 0; w < ents; w++) {
    const F = []; for (let f = 0; f < N; f++) if ((d.who ? d.who[f] : 0) === w) F.push(f); if (!F.length) continue;
    const seen = Array.from({ length: d.no }, (_, i) => [F.reduce((c, f) => c + d.vis[f * M + i], 0), i]).filter(x => x[0]).sort((a, b) => b[0] - a[0]); if (!seen.length) continue;
    const pool = seen.filter(x => x[0] >= seen[0][0] * .6).map(x => x[1]); let f0 = F[0]; for (const f of F) if (pool.filter(i => d.vis[f * M + i]).length > pool.length * .6) { f0 = f; break; }
    for (const i of farthest(pool, i => [P[(f0 * M + i) * 2], P[(f0 * M + i) * 2 + 1]], n)) all.add(i);
    for (const f of F) { let c = 0; for (const i of all) c += d.vis[f * M + i]; if (c < 8) for (let i = 0; i < d.no && c < 12; i++) if (d.vis[f * M + i] && !all.has(i)) { all.add(i); c++; } }      // frames the long tracks do not reach
  }
  return [...all];
}

/** outline of a label's mask in one frame, as source-px segments */
function outline(kase, f, tag) {
  const { W, H, size } = kase, o = f * size, on = (u, v) => u >= 0 && v >= 0 && u < W && v < H && kase.label[o + v * W + u] === tag, S = [], sx = kase.width / W, sy = kase.height / H; let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
  for (let v = 0; v < H; v++) for (let u = 0; u < W; u++) if (on(u, v)) {
    if (u < x0) x0 = u; if (u > x1) x1 = u; if (v < y0) y0 = v; if (v > y1) y1 = v;
    if (!on(u - 1, v)) S.push(u * sx, v * sy, u * sx, (v + 1) * sy); if (!on(u + 1, v)) S.push((u + 1) * sx, v * sy, (u + 1) * sx, (v + 1) * sy);
    if (!on(u, v - 1)) S.push(u * sx, v * sy, (u + 1) * sx, v * sy); if (!on(u, v + 1)) S.push(u * sx, (v + 1) * sy, (u + 1) * sx, (v + 1) * sy);
  }
  return x1 < 0 ? null : { S, box: [x0 * sx, y0 * sy, (x1 + 1) * sx, (y1 + 1) * sy] };
}

const fit = (c, w, h) => { const r = Math.min(2, devicePixelRatio || 1), W = Math.round(w * r), H = Math.round(h * r); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } const g = c.getContext('2d'); g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h); return g; };

export default {
  id: 'contact', label: 'Contact', icon: ICONS.contact,
  view: { lens: 1, yaw: -.26, pitch: .2, zoom: .95 },
  legend: [
    { mark: `<svg viewBox="0 0 34 18"><path d="M5 9h24M11 6v6M17 6v6M23 6v6" stroke="${C.ink}" stroke-width="2"/><circle cx="5" cy="9" r="4" fill="${C.robot}"/><circle cx="29" cy="9" r="4" fill="${C.object}"/></svg>`, label: 'gap' },
    { mark: `<svg viewBox="0 0 34 18"><path d="M5 13Q17 2 29 13" fill="none" stroke="${C.object}" stroke-width="7" opacity=".35" stroke-linecap="round"/><path d="M5 13Q17 2 29 13" fill="none" stroke="${C.object}" stroke-width="3" stroke-linecap="round"/></svg>`, label: 'touch' },
    { mark: `<svg viewBox="0 0 34 18"><path d="M3 13 27 6l1 5z" fill="${C.red}" opacity=".5"/><circle cx="28" cy="8" r="4" fill="${C.red}"/></svg>`, label: 'moves untouched' },
    { mark: `<svg viewBox="0 0 34 18"><ellipse cx="17" cy="14" rx="6" ry="2.500" fill="none" stroke="${C.ink}" stroke-width="1.500"/><path d="M17 14V6" stroke="${C.ink}" stroke-width="1.500"/><circle cx="17" cy="5" r="2.600" fill="${C.ink}"/></svg>`, label: 'table' },
    { mark: `<svg viewBox="0 0 34 18"><rect x="8" y="3" width="18" height="12" rx="4" fill="${C.source}" fill-opacity=".2" stroke="${C.source}" stroke-width="1.5"/></svg>`, label: 'start' },
  ],

  curve(kase) {
    const s = signals(kase);
    if (s.bad) return { values: s.viol, events: [{ frame: s.ev, kind: 'ghost', label: 'no contact' }] };
    const hit = s.first >= 0, f = hit ? s.first : s.ev; return { values: s.viol, events: f == null ? [] : [{ frame: f, kind: hit ? 'touch' : 'move', label: hit ? 'touch' : 'moves', color: C.object }] };
  },

  async mount(ctx) {
    await styled; if (!ctx.alive) return;
    const { stage, panel, data, case: kase, timeline } = ctx, s = ctx.s = { sig: signals(kase), dots: spread(data, kase.N, 22), W: null, a: null, b: null, park: {}, strobe: [] };
    stage.style.set([0, 3], { dim: .3 }, 500);
    s.start = s.sig.ev != null ? Math.max(0, s.sig.ev - 2) : 0; if (data.who) while (s.start < kase.N - 1 && data.who[s.start] !== data.who[s.sig.ev ?? s.start]) s.start++;
    panel.classList.add('contact'); panel.innerHTML = '<canvas class="loupe"></canvas><canvas class="gap"></canvas>'; [s.loupe, s.gap] = panel.children;
    const scrub = e => { const r = s.gap.getBoundingClientRect(); timeline.seek(Math.round(clamp((e.clientX - r.left - 6) / (r.width - 12)) * (kase.N - 1))); };
    let at = null; s.gap.onpointerdown = e => { s.gap.setPointerCapture(e.pointerId); at = [timeline.t, timeline.playing]; timeline.pause(); scrub(e); }; s.gap.onpointercancel = () => { if (at) { timeline.seek(at[0]); if (at[1]) timeline.play(); } at = null; }; s.gap.onpointermove = e => { if (e.buttons) scrub(e); };
    stage.onPointer(e => { if (e.type === 'move') s.mouse = [e.x, e.y]; else if (e.type === 'leave' || e.type === 'down') s.mouse = null; else return; stage.invalidate(); });
  },
  unmount(ctx) { if (ctx.data.shift && ctx.stage.cloud) { ctx.stage.cloud.geomOk = false; ctx.stage.cloud.setFrame(ctx.frame, null); } },

  /** once, when the whole clip's geometry is here */
  prepare(ctx) {
    const { s, case: kase, data, stage } = ctx, q = s.sig, { M } = q, N = kase.N;
    s.W = lift(kase, data); s.c3 = data.c3?.map(p => p && p.every(Number.isFinite) ? [p[0], -p[1], -p[2]] : null) || data.b3;
    s.tags = things(kase, data); s.icon = s.tags.map((t, w) => silhouette(kase, data, w, t)); const tag = s.tags[data.who?.[q.ev ?? 0] ?? 0] || 2; s.tag = tag;
    stage.style.set(tag === 4 ? [] : 4, { dim: .3 }, 500); s.was = outline(kase, s.start, tag) || outline(kase, 0, tag);
    // pins: table points close to what happens, on the support surface
    const mid = s.c3[q.ev ?? Math.max(0, q.first)] || s.c3.find(Boolean), pl = stage.plateau, at = i => { for (let f = 0; f < N; f++) { const k = (f * M + i) * 3; if (s.W[k] === s.W[k]) return [s.W[k], s.W[k + 1], s.W[k + 2]]; } return null; };
    const pool = []; for (let i = data.no; i < M; i++) { const p = at(i); if (!p || (mid && dist3(p, mid) > stage.unit * 1.1)) continue; if (pl && Math.abs(pl.normal.x * p[0] + pl.normal.y * p[1] + pl.normal.z * p[2] - pl.d) > stage.unit * .07) continue; pool.push(i); }
    s.pins = farthest(pool.length > 7 ? pool : Array.from({ length: data.nt }, (_, i) => i + data.no).filter(at), at, 30);
    // strobe: the object itself, frozen each time it has gone another part of its own length
    if (q.bad) {
      const L = data.L?.[data.who?.[q.ev] ?? 0] || stage.unit * .1, F = []; let p = s.c3[q.ev]; for (let f = q.ev + 1; f <= Math.min(N - 1, q.last + 1) && f < q.ev + 44; f++) { const c = s.c3[f]; if (!c || !p) continue; if (dist3(c, p) >= L * .42) { F.push(f); p = c; } }
      if (!F.length && q.last > q.ev + 1) F.push(Math.min(N - 1, q.last)); const n = 5, pick = F.length <= n ? F : Array.from({ length: n }, (_, i) => F[Math.round(i * (F.length - 1) / (n - 1))]);
      const add = (f, tint, k) => { const c = stage.freeze(f, { labels: [tag], opacity: 0 }); if (c.uniforms.uPush) c.uniforms.uPush.value = -.02; c.solid.renderOrder = 4 + k; c.style.set(tag, { tint, tintAmount: tint === C.red ? .28 : .5 }); c.visible = false; return { f, c, o: 0, k }; };
      s.ghost = add(s.start, C.source, 0); s.strobe = [...new Set(pick)].map((f, i) => add(f, C.red, 1 + i));
    }
    // the close-up holds the object and the nearest part of the robot; centre and size are fixed functions of the frame
    const box = Array.from({ length: N }, (_, g) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, n = 0; for (let i = 0; i < data.no; i++) if (data.vis[g * M + i]) { const x = data.tracks[(g * M + i) * 2], y = data.tracks[(g * M + i) * 2 + 1]; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); n++; } return n > 3 ? [(x0 + x1) / 2, (y0 + y1) / 2, Math.max(x1 - x0, (y1 - y0) * 1.5)] : null; });
    const c = box.map((b, g) => b || toPx(kase, g, s.c3?.[g])); for (let g = 1; g < N; g++) c[g] ||= c[g - 1]; for (let g = N - 2; g >= 0; g--) c[g] ||= c[g + 1];
    s.eye = c.map((_, g) => { let x = 0, y = 0, w = 0; for (let k = -18; k <= 18; k++) { const p = c[clamp(g + k, 0, N - 1)]; if (!p) return null; const e = Math.exp(-k * k / 24); x += p[0] * e; y += p[1] * e; w += e; } return [x / w, y / w]; });
    const sizes = box.filter(Boolean).map(b => b[2]).sort((a, b) => a - b), size = sizes[Math.floor(sizes.length * .9)] || kase.width * .1; s.span = clamp(size * 2.6, kase.width * .22, kase.width * .85);
    s.spans = q.ev != null && box[q.ev] ? clamp(box[q.ev][2] * 3.4, kase.width * .2, s.span) : s.span;
    if (q.bad && s.eye[q.ev]) for (const P of [data.a3, data.b3]) { const p = toPx(kase, q.ev, P?.[q.ev]); if (p) s.spans = clamp(2.1 * Math.max(Math.abs(p[0] - s.eye[q.ev][0]), 1.5 * Math.abs(p[1] - s.eye[q.ev][1])), s.spans, kase.width * .62); }      // both ends of the ruler are in the picture
    const near = q.bad ? s.spans : s.span; s.eye = s.eye.map((e, g) => e && c[g] ? [0, 1].map(k => clamp(e[k], c[g][k] - near * (k ? .16 : .26), c[g][k] + near * (k ? .16 : .26))) : e);
  },

  /** look at the place where it happens: gap, object and its way, seen from the side that shows the gap longest */
  look(ctx) {
    const { s, case: kase, data, stage } = ctx, q = s.sig; if (s.viewed || !stage.fitted) return; s.viewed = true; if (stage.touched) return;
    const t = q.bad ? q.ev : Math.max(0, q.first >= 0 ? q.first : q.ev ?? 0), o = data.b3?.[t], a = data.a3?.[t], c = stage.target; if (!o || !a) return; const P = [o, a]; if (s.c3[t]) P.push(s.c3[t], s.c3[t]);
    if (q.bad) for (const g of s.strobe) if (s.c3[g.f]) P.push(s.c3[g.f]);
    const lo = [0, 1, 2].map(k => Math.min(...P.map(p => p[k]))), hi = [0, 1, 2].map(k => Math.max(...P.map(p => p[k]))), m = lo.map((v, k) => (v + hi[k]) / 2), L = data.L?.[data.who?.[t] ?? 0] || stage.unit * .15, U = stage.unit;
    const need = Math.max(L * (q.bad ? 3.4 : 4.4), (Math.max(hi[0] - lo[0], hi[1] - lo[1]) + L * 1.4) * 1.9), zoom = clamp(need / U * 1.02, q.bad ? .36 : .66, .95), pull = mix(.12, .4, smooth(.36, .95, zoom)), v = m.map((x, i) => mix(x, [c.x, c.y, c.z][i], pull)); if (Math.hypot(v[0] - c.x, v[1] - c.y, v[2] - c.z) > U) return;
    // yaw: seen length of the gap, against turning away from the camera's own side
    const g = [a[0] - o[0], a[1] - o[1], a[2] - o[2]], len = Math.hypot(...g) || 1, home = stage.cv.yaw, n = stage.up, sp = Math.sin(stage.goal.pitch), cp = Math.cos(stage.goal.pitch); let yaw = home, best = -1;
    if (q.bad) for (let y = -.75; y <= .751; y += .05) {
      const co = Math.cos(y), si = Math.sin(y), k = (n.x * g[0] + n.y * g[1] + n.z * g[2]) * (1 - co), r = [g[0] * co + (n.y * g[2] - n.z * g[1]) * si + n.x * k, g[1] * co + (n.z * g[0] - n.x * g[2]) * si + n.y * k, g[2] * co + (n.x * g[1] - n.y * g[0]) * si + n.z * k];
      const l = Math.hypot(r[0], r[1] * cp - r[2] * sp) / len - .4 * Math.max(0, Math.abs(y) - Math.abs(home)) - (Math.abs(y) < .14 ? .3 : 0) + (y * home > 0 ? .06 : 0); if (l > best) { best = l; yaw = y; } }
    s.shot = { target: v, zoom, yaw, raw: true }; s.at = 'event'; stage.setView(s.shot, 900);
  },
  /** the pair stays in the picture: when object or gap leave the free part of the stage the view glides after them, and back for the event. Never once the viewer has taken the camera */
  follow(ctx, f, P) {
    const { s, stage, timeline } = ctx, q = s.sig; if (!s.shot || stage.touched || stage.targetAnim || stage.lens < .98 || !stage.fitted) return;
    const near = f >= (q.ev ?? q.first) - 6 && f <= (q.bad ? q.last + 6 : q.first + 6); if (near) { if (s.at !== 'event') { s.at = 'event'; stage.setView(s.shot, 800); } return; }
    const r = stage.area, pad = 26, out = p => { const o = stage.project(p, PA); return !o.ok || o.x < r.x + pad || o.y < r.y + pad || o.x > r.x + r.w - pad || o.y > r.y + r.h - pad; }; if (s.at === f || !P.some(out)) return; s.at = f;
    const lo = [0, 1, 2].map(k => Math.min(...P.map(p => p[k]))), hi = [0, 1, 2].map(k => Math.max(...P.map(p => p[k]))), span = Math.max(hi[0] - lo[0], hi[1] - lo[1]) * 2.2 / stage.unit;
    const base = stage.baseTarget || stage.target, b = [base.x, base.y, base.z]; stage.setView({ ...s.shot, target: lo.map((v, k) => mix((v + hi[k]) / 2, b[k], .18)), zoom: clamp(Math.max(s.shot.zoom, span), .36, 1.1) }, timeline.playing ? 1400 : 700);
  },

  update(f, ctx) {
    const { s, case: kase, data, stage } = ctx, q = s.sig;
    if (!s.W && kase.geomReady(kase.N - 1)) this.prepare(ctx);
    if (s.W) this.look(ctx);
    // one constant depth correction of the robot per clip, measured in the frames where it holds the object (contact.json `shift`)
    if (data.shift && stage.cloud?.geomOk && s.shifted !== f) { const c = stage.cloud, Z = c.depthTex.image.data, L = c.labelTex.image.data, G = c.fgTex?.image.data, D = data.shift / (kase.cam.invMax - kase.cam.invMin) * 4094, k = kase.depth.subarray(f * kase.size, (f + 1) * kase.size); for (let i = 0; i < Z.length; i++) if ((L[i] === 1 || (G && G[i * 2] === 1)) && k[i]) Z[i] = clamp(Math.round(k[i] + D), 1, 65000); c.depthTex.needsUpdate = true; }
    const v = q.tone[f] || 0; stage.style.set(s.tag || 2, { tint: C.red, tintAmount: v * .22 });
    s.arc = null; if (s.W && data.arc?.[f]) { const tag = s.tags[data.who?.[f] ?? 0]; s.arc = data.arc[f].map(p => { const o = kase.lift(f, p[0], p[1], [0, 0, 0], { label: tag, r: 3 }); return o && { p: o, x: p[0], y: p[1] }; }).filter(Boolean); }
    this.inset(f, ctx);
  },

  /** the start silhouette (violet) and the strobe; ph = how far the fan has opened, null = not at the event */
  ghosts(ctx, f, ph) {
    const { s } = ctx, q = s.sig, put = (g, o) => { o = Math.round(o * 40) / 40; if (g.o === o) return; g.o = o; g.c.visible = o > 0; g.c.setOpacity(o); };
    const moved = q.bad && f > q.ev && f <= q.last + 10 ? smooth(0, 3, f - q.ev) * (1 - smooth(q.last, q.last + 10, f)) : 0; if (s.ghost) put(s.ghost, .55 * moved);
    const n = s.strobe.length; s.strobe.forEach((g, i) => { let o = 0; if (ph != null) o = smooth(i / (n + 1), (i + 1.2) / (n + 1), ph) * mix(.8, .5, i / Math.max(1, n - 1)); else if (q.bad && f > g.f && f <= q.last + 10) o = .42 * (1 - smooth(10, 30, f - g.f)); put(g, o); });
  },

  inset(f, ctx) {
    const { s, case: kase, data: d } = ctx, q = s.sig, w = s.gap.clientWidth, h = s.gap.clientHeight; if (!w) return;
    { // gap above the line, motion below it
      const g = fit(s.gap, w, h), N = kase.N, x = t => 6 + t / (N - 1) * (w - 12), base = Math.round(h * .62), up = base - 12, dn = h - base - 6, y = v => base - Math.min(1, v / q.far) * up, bw = Math.max(1, (w - 12) / N) + .4;
      for (let t = 0; t < N; t++) {
        const D = d.touch?.[t] ? 0 : q.gap[t]; g.globalAlpha = t <= f ? 1 : .34; if (fin(D)) { g.fillStyle = d.touch?.[t] ? C.object : (q.tone[t] || 0) < HOT ? '#a9b4bd' : ramp(.35 + q.tone[t]); const Y = Math.min(y(D), base - 2.5); g.fillRect(x(t) - bw / 2, Y, bw, base - Y); }
        const m = clamp((q.speed[t] || 0) / q.top) ** .7 * dn; if (m > .6) { g.fillStyle = q.tone[t] > HOT ? C.red : C.object; g.fillRect(x(t) - bw / 2, base + 2, bw, m); }
      }
      g.globalAlpha = 1; g.fillStyle = C.ink; g.fillRect(6, base, w - 12, 1.5);
      const X = x(f), D = d.touch?.[f] ? 0 : q.gap[f]; if (fin(D)) { g.strokeStyle = C.ink; g.lineWidth = 1.5; g.beginPath(); g.moveTo(X, y(D)); g.lineTo(X, base); g.stroke(); dot(g, X, y(D), 4.5, C.robot); }
      dot(g, X, base + 1, 4.5, q.tone[f] > HOT ? C.red : C.object);
    }
    const L = s.loupe, lw = L.clientWidth, lh = L.clientHeight, bmp = kase.frames.get(f); if (!lw || !bmp || !s.eye?.[f]) return;
    const g = fit(L, lw, lh), sw = Math.min(q.bad ? s.spans : s.span, kase.height * lw / lh), sh = sw * lh / lw, k = lw / sw, A2 = toPx(kase, f, d.a3?.[f]) || d.a?.[f], B2 = toPx(kase, f, d.b3?.[f]) || d.b?.[f], B = d.touch?.[f] ? null : A2, near = B && Math.hypot(B[0] - s.eye[f][0], B[1] - s.eye[f][1]) < sw * .7, x0 = clamp(mix(s.eye[f][0], near ? B[0] : s.eye[f][0], .22) - sw / 2, 0, kase.width - sw), y0 = clamp(mix(s.eye[f][1], near ? B[1] : s.eye[f][1], .22) - sh / 2, 0, Math.max(0, kase.height - sh)), r = bmp.width / kase.width, P = d.tracks, { drift: T, M } = q;
    g.imageSmoothingQuality = 'high'; g.drawImage(bmp, x0 * r, y0 * r, sw * r, sh * r, 0, 0, lw, lh); g.lineCap = g.lineJoin = 'round';
    const at = (t, i) => { const o = (t * M + i) * 2; return [(P[o] + T[f * 2] - T[t * 2] - x0) * k, (P[o + 1] + T[f * 2 + 1] - T[t * 2 + 1] - y0) * k]; };
    for (const i of s.pins || []) if (d.vis[f * M + i]) { const [x, y] = at(f, i); dot(g, x, y, 2.6, C.ink, 1.2); }
    if (s.was && q.bad && f >= s.start && d.who?.[f] === d.who?.[s.start]) { const dx = T[f * 2] - T[s.start * 2] - x0, dy = T[f * 2 + 1] - T[s.start * 2 + 1] - y0, S = s.was.S; g.beginPath(); for (let i = 0; i < S.length; i += 4) { g.moveTo((S[i] + dx) * k, (S[i + 1] + dy) * k); g.lineTo((S[i + 2] + dx) * k, (S[i + 3] + dy) * k); } g.strokeStyle = C.paper; g.lineWidth = 3.6; g.stroke(); g.strokeStyle = C.source; g.lineWidth = 2; g.stroke(); }
    for (let a = Math.min(TAIL, f); a > 0; a--) { const t = f - a; g.beginPath(); for (const i of s.dots) if (d.vis[t * M + i] && d.vis[(t + 1) * M + i]) { g.moveTo(...at(t, i)); g.lineTo(...at(t + 1, i)); } g.strokeStyle = rgba(q.tone[t + 1] > HOT ? C.red : C.object, .85 * (1 - a / (TAIL + 1))); g.lineWidth = 2.4 * (1 - a / (TAIL + 2)); g.stroke(); }
    const hot = (q.tone[f] || 0) > HOT || (q.bad && f === q.ev); for (const i of s.dots) if (d.vis[f * M + i]) { const [x, y] = at(f, i); dot(g, x, y, 2.4, hot ? C.red : C.object, .9); }
    if (d.touch?.[f] && d.arc?.[f]) { const R = chains(d.arc[f].map(p => ({ x: (p[0] - x0) * k, y: (p[1] - y0) * k }))); for (const [css, wd] of [[rgba(C.object, .4), 9], [C.paper, 5], [C.object, 3]]) { g.strokeStyle = css; g.lineWidth = wd; g.beginPath(); trace(g, R); g.stroke(); } }
    else if (A2 && B2 && fin(d.dist[f])) { const p = [(A2[0] - x0) * k, (A2[1] - y0) * k], e = [(B2[0] - x0) * k, (B2[1] - y0) * k], css = hot || (q.bad && f === q.ev) ? C.red : C.ink; g.beginPath(); g.moveTo(...p); g.lineTo(...e); g.strokeStyle = C.paper; g.lineWidth = 5; g.stroke(); g.strokeStyle = css; g.lineWidth = 2.4; g.stroke(); dot(g, ...p, 4, C.robot); dot(g, ...e, 4, css === C.red ? C.red : C.object); }
  },

  draw(g, ctx, now, dt) {
    const { s, case: kase, data: d, stage, frame: f, beat, timeline, reducedMotion } = ctx, q = s.sig, { M } = q, W = s.W, u = clamp(Math.min(stage.w, stage.h * 1.6) / 1440, .8, 1.7), big = stage.unit;
    const touch = !!d.touch?.[f], v = q.tone[f] || 0, live = beat && beat.kind === 'ghost', atEvent = q.bad && f === q.ev && !timeline.playing, on = live || atEvent, ph = live ? beat.phase : 0;
    const alarm = on ? 1 : touch ? 0 : v > HOT ? clamp(v * 3) : 0, col = touch ? C.object : alarm > .12 ? C.red : C.object, L = d.L?.[d.who?.[f] ?? 0] || big * .15;
    let busy = !!beat; const pt = (t, i, o) => { const k = (t * M + i) * 3; if (!W || W[k] !== W[k]) return null; WP[0] = W[k]; WP[1] = W[k + 1]; WP[2] = W[k + 2]; return stage.project(WP, o); };
    g.lineCap = 'round'; g.lineJoin = 'round'; const avoid = [], n = stage.up, k0 = Math.abs(n.x) < .9 ? [1, 0, 0] : [0, 0, 1], e1 = unit(cross([n.x, n.y, n.z], k0)), e2 = cross([n.x, n.y, n.z], e1);
    const ring = (c, r) => { g.beginPath(); for (let i = 0; i <= 28; i++) { const a = i / 28 * 6.28319, x = Math.cos(a) * r, y = Math.sin(a) * r, o = stage.project([c[0] + e1[0] * x + e2[0] * y, c[1] + e1[1] * x + e2[1] * y, c[2] + e1[2] * x + e2[2] * y], PA); i ? g.lineTo(o.x, o.y) : g.moveTo(o.x, o.y); } };
    if (W) {
      this.ghosts(ctx, f, on ? (live && !reducedMotion ? ease.out(clamp(ph * 1.5)) : 1) : null);
      // table: pins that stay put
      const r = 3.2 * u; for (const i of s.pins) if (d.vis[f * M + i]) { const k = (f * M + i) * 3, b = pt(f, i, PA); if (!b?.ok) continue; const c = [W[k], W[k + 1], W[k + 2]]; if (hidden(kase, f, c, stage.camera.position, big)) continue; const bx = b.x, by = b.y, hgt = 13 * u / Math.max(1e-6, stage.pxPerUnit(c)), t = stage.project([c[0] + n.x * hgt, c[1] + n.y * hgt, c[2] + n.z * hgt], PB); ring(c, hgt * .42); g.strokeStyle = rgba(C.paper, .85); g.lineWidth = 3.4 * u; g.stroke(); g.strokeStyle = C.ink; g.lineWidth = 1.3 * u; g.stroke(); g.beginPath(); g.moveTo(bx, by); g.lineTo(t.x, t.y); g.strokeStyle = C.paper; g.lineWidth = 4 * u; g.stroke(); g.strokeStyle = C.ink; g.lineWidth = 1.6 * u; g.stroke(); dot(g, t.x, t.y, r, C.ink, 1.1 * u); }
      // object: comets, every piece in the colour of its own moment. While the beat rests the tracks run ahead along where the points really go
      const seg = (t0, t1, a, wd, css) => { g.beginPath(); for (const i of s.dots) if (d.vis[t0 * M + i] && d.vis[t1 * M + i]) { const p = pt(t0, i, PA), p1 = pt(t1, i, PB); if (p?.ok && p1?.ok) { g.moveTo(p.x, p.y); g.lineTo(p1.x, p1.y); } } g.strokeStyle = rgba(css, a); g.lineWidth = wd * u; g.stroke(); };
      for (let a = Math.min(TAIL, f); a > 0; a--) seg(f - a, f - a + 1, .9 * (1 - a / (TAIL + 1)), 4 * (1 - a / (TAIL + 2)), q.tone[f - a + 1] > HOT ? C.red : C.object);
      if (on) { const n = Math.min(AHEAD, kase.N - 1 - f), m = live ? ease.out(clamp(ph * 1.5)) * n : n; for (let a = 0; a < m; a++) seg(f + a, f + a + 1, .85 * (1 - a / (n + 2)), 3.4 * (1 - a / (n + 4)), C.red); }
      for (const i of s.dots) if (d.vis[f * M + i]) { const p = pt(f, i, PA); if (p?.ok) { dot(g, p.x, p.y, 3.3 * u, col, 1.2 * u); avoid.push([p.x, p.y]); } }
      if (on) for (const G of s.strobe) for (const i of s.dots) if (d.vis[G.f * M + i]) { const p = pt(G.f, i, PA); if (p?.ok) avoid.push([p.x, p.y]); }
      // point under the cursor: its whole path
      if (s.mouse) { let best = -1, bd = 18 * u; for (const i of s.dots) if (d.vis[f * M + i]) { const p = pt(f, i, PA), e = p?.ok ? Math.hypot(p.x - s.mouse[0], p.y - s.mouse[1]) : 1e9; if (e < bd) { bd = e; best = i; } } if (best >= 0) { g.beginPath(); let on = false; for (let t = 0; t < kase.N; t++) { const p = d.vis[t * M + best] ? pt(t, best, PA) : null; if (p?.ok) { on ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y); on = true; } else on = false; } g.strokeStyle = C.paper; g.lineWidth = 5 * u; g.stroke(); g.strokeStyle = C.ink; g.lineWidth = 2 * u; g.stroke(); const p = pt(f, best, PA); dot(g, p.x, p.y, 5.5 * u, C.ink, 2 * u); } }
    }
    const c = s.c3?.[f]; if (c) { const o = { ...stage.project(c, PA) }, R = L * .42 * stage.pxPerUnit(c); for (let i = 0; i < 12; i++) avoid.push([o.x + Math.cos(i * .5236) * R, o.y + Math.sin(i * .5236) * R]); }

    // the ruler. Its ends glide between the closest points of consecutive frames
    const A = d.a3?.[f], B = d.b3?.[f]; if (!fin(d.dist?.[f]) || !A || !B) { s.a = null; return busy; }
    const glide = s.a && timeline.playing && !reducedMotion ? 1 - Math.exp(-dt / 55) : 1; s.a = s.a ? s.a.map((x, i) => mix(x, A[i], glide)) : A.slice(); s.b = s.b && s.a ? s.b.map((x, i) => mix(x, B[i], glide)) : B.slice();
    this.follow(ctx, f, s.c3?.[f] ? [B, A, s.c3[f]] : [B, A]); const p = { ...stage.project(s.a) }, e = { ...stage.project(s.b) }; if (!p.ok || !e.ok) return busy; const icon = s.icon?.[d.who?.[f] ?? 0]; let X = (p.x + e.x) / 2, Y = (p.y + e.y) / 2, line = C.object, reach = 18 * u;
    if (touch) {
      const pulse = beat?.kind === 'touch' ? beat.phase : reducedMotion || !timeline.playing ? .3 : now / 1100 % 1; if (timeline.playing) busy = true;
      const Q = (s.arc || []).map(a => { const o = stage.project(a.p, {}); return { x: o.x, y: o.y, ok: o.ok }; }).filter(o => o.ok);
      if (Q.length > 2) { const R = chains(Q), k = ease.out(pulse); for (const [css, wd] of [[rgba(C.object, .5 * (1 - k)), 10 + 26 * k], [rgba(C.object, .4), 13], [C.paper, 7.5], [C.object, 4.4]]) { g.strokeStyle = css; g.lineWidth = wd * u; g.beginPath(); trace(g, R); g.stroke(); } X = Q.reduce((a, o) => a + o.x, 0) / Q.length; Y = Q.reduce((a, o) => a + o.y, 0) / Q.length; for (const o of Q) avoid.push([o.x, o.y]); }
      else { X = e.x; Y = e.y; dot(g, X, Y, (8 + 14 * ease.out(pulse)) * u, rgba(C.object, .4 * (1 - pulse)), 0); dot(g, X, Y, 6 * u, C.object, 2.4 * u); }
    } else {
      const D = q.gap[f], near = 1 - smooth(.1, .5, D), flash = live && !reducedMotion ? .5 + .5 * Math.cos(ph * 6.28319 * 3) : 0, wd = 3 + 2.4 * clamp(alarm) + 3.5 * flash; line = alarm > .12 ? blend(C.ink, C.red, clamp(alarm * 3)) : near > 0 ? blend(C.ink, C.object, near) : C.ink;
      const len = Math.hypot(e.x - p.x, e.y - p.y) || 1, nx = -(e.y - p.y) / len, ny = (e.x - p.x) / len;
      if (on) { g.strokeStyle = rgba(C.red, .22 + .25 * flash); g.lineWidth = (wd + 13) * u; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(e.x, e.y); g.stroke(); }
      // ticks: four per object length, placed in 3D
      const T = []; if (d.gap) for (let i = 1; i * .25 < D - .04 && i < 40; i++) { const k = i * .25 / D, o = stage.project(s.b.map((x, j) => mix(x, s.a[j], k)), PA), l = (i % 4 ? 5 : 10) * u; if (o.ok) T.push([o.x - nx * l, o.y - ny * l, o.x + nx * l, o.y + ny * l]); }
      for (const [css, w0, w1] of [[C.paper, wd + 4, 5], [line, wd, 2]]) { g.strokeStyle = css; g.lineWidth = w0 * u; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(e.x, e.y); g.stroke(); g.lineWidth = w1 * u; g.beginPath(); for (const t of T) { g.moveTo(t[0], t[1]); g.lineTo(t[2], t[3]); } g.stroke(); }
      if (live && !reducedMotion) for (const o of [0, .5]) { const k = (ph * 1.6 + o) % 1; ring(s.b, Math.min(L, big * .16) * (.12 + .7 * k)); g.strokeStyle = rgba(C.red, 1 - k); g.lineWidth = 3 * u; g.stroke(); }
      dot(g, p.x, p.y, 7 * u, C.robot, 2.4 * u); dot(g, e.x, e.y, 7 * u, alarm > .12 ? C.red : C.object, 2.4 * u); avoid.push([p.x, p.y], [e.x, e.y]); for (let i = 1; i < 8; i++) avoid.push([mix(p.x, e.x, i / 8), mix(p.y, e.y, i / 8)]);
    }

    // a tag parks beside its anchor where it covers nothing that matters, and stays there while it can
    const park = (key, w, h, extra = []) => {
      const r = stage.area, all = avoid.concat(extra), score = (dx, dy) => { const x = X + dx - w / 2, y = Y + dy - h / 2; let hit = 0; for (const [ax, ay] of all) if (ax > x - 9 * u && ax < x + w + 9 * u && ay > y - 9 * u && ay < y + h + 9 * u) hit++; return hit * 3 + Math.max(0, Math.hypot(dx / (w / 2 + reach), dy / (h / 2 + reach)) - 1) * 4 + (x < r.x || y < r.y || x + w > r.x + r.w || y + h > r.y + r.h ? 60 : 0); };
      let best = null, bs = 1e9; const prev = s.park[key]; for (let q = 0; q < 6; q++) for (let i = 0; i < 16; i++) { const a = i * .3927, dx = Math.cos(a) * (w / 2 + reach + q * 34 * u), dy = Math.sin(a) * (h / 2 + reach + q * 34 * u), v = score(dx, dy) - (prev && prev.i === i && prev.q === q ? 2.5 : 0); if (v < bs - 1e-6) { bs = v; best = { i, q, dx, dy }; } }
      if (prev && !reducedMotion && !stage.still && prev.x != null) { const k = 1 - Math.exp(-dt / 90); best.x = mix(prev.x, best.dx, k); best.y = mix(prev.y, best.dy, k); if (Math.hypot(best.x - best.dx, best.y - best.dy) > .5) busy = true; else { best.x = best.dx; best.y = best.dy; } } else { best.x = best.dx; best.y = best.dy; } s.park[key] = best; return [X + best.x - w / 2, Y + best.y - h / 2];
    };
    const show = q.bad && (on || (f >= q.ev && f < q.ev + 16)), num = touch ? '0' : q.gap[f].toFixed(q.gap[f] < .095 ? 2 : 1), fs = 24 * u, ih = 26 * u, iw = icon ? ih * icon.w / Math.max(icon.w, icon.h) : 0, iH = icon ? ih * icon.h / Math.max(icon.w, icon.h) : 0; g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = font(fs); const nw = g.measureText(num).width, xw = icon ? 17 * u : 0, tw = nw + xw + iw + 20 * u, th = 36 * u;
    const [tx, ty] = park('num', tw, th); g.fillStyle = rgba(C.paper, .95); g.beginPath(); g.roundRect(tx, ty, tw, th, 3 * u); g.fill(); g.fillStyle = line; g.font = font(fs); g.fillText(num, tx + 10 * u, ty + th / 2 + u); if (icon) { g.font = font(fs * .74); g.fillText('×', tx + 13 * u + nw, ty + th / 2 + u); g.drawImage(inked(icon, line), tx + 10 * u + nw + xw, ty + (th - iH) / 2, iw, iH); }
    if (show) {                                                                     // the stamp
      const word = 'no contact', k = live ? clamp(ph / .14) : 1, z = reducedMotion ? 1 : mix(1.5, 1, ease.out(k)), al = on ? k : 1 - smooth(9, 16, f - q.ev); g.font = font(32 * u, 'italic'); const sw = g.measureText(word).width + 28 * u, sh = 48 * u, box = []; for (let i = 0; i <= 4; i++) for (let j = 0; j <= 2; j++) box.push([tx + tw * i / 4, ty + th * j / 2]);
      const [x, y] = park('stamp', sw, sh, box); g.save(); g.translate(x + sw / 2, y + sh / 2); g.rotate(-.035); g.scale(z, z); g.globalAlpha = al; g.fillStyle = C.red; g.beginPath(); g.roundRect(-sw / 2, -sh / 2, sw, sh, 3 * u); g.fill(); g.fillStyle = C.paper; g.fillText(word, 14 * u - sw / 2, 1 * u); g.restore();
    }
    g.textBaseline = 'alphabetic'; return busy || glide < 1;
  },
};

/** points in order along an outline -> runs of neighbours (a hand touches in several places) */
function chains(P) { if (P.length < 2) return [P]; const D = P.slice(1).map((p, i) => Math.hypot(p.x - P[i].x, p.y - P[i].y)), m = Math.max(5, median(D.slice()) * 3.2), out = [[P[0]]]; for (let i = 1; i < P.length; i++) D[i - 1] > m ? out.push([P[i]]) : out[out.length - 1].push(P[i]); return out; }
const trace = (g, R) => { for (const r of R) { g.moveTo(r[0].x, r[0].y); if (r.length < 2) g.lineTo(r[0].x + .1, r[0].y); for (let i = 1; i < r.length - 1; i++) g.quadraticCurveTo(r[i].x, r[i].y, (r[i].x + r[i + 1].x) / 2, (r[i].y + r[i + 1].y) / 2); if (r.length > 1) g.lineTo(r[r.length - 1].x, r[r.length - 1].y); } };
const WP = [0, 0, 0], PA = {}, PB = {};
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), blend = (a, b, t) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(mix(v, q[i], t)).toString(16).padStart(2, '0')).join(''); };
function dot(g, x, y, r, css, rim = 1.6, rimCss = C.paper) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = css; g.fill(); if (rim) { g.lineWidth = rim; g.strokeStyle = rimCss; g.stroke(); } }
