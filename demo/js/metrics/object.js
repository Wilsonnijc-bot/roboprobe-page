// Object deformation: every patch of the live object looks for its best match on the reference object.
//
// The reference is a second real 3D object: the reference frame's own pixels, lifted and carried into the top right card, so it turns with
// the scene. A thread runs from each live patch to the reference patch the method matched it to (object_match) and takes that patch's
// anomaly (object_patches). Below: reference | now, with a wipe. Hover a patch on either object to follow its own match.
// Easing here is only for the eye: every displayed value runs to the frame's own data and stops there.
import * as THREE from 'three';
import { ICONS, C, font, ramp, rampRGB, rgb, rgba, ease } from '../theme.js';
import { quadToUnit } from '../stage.js';

const STRONG = 34, ROBOT = .3, SPLIT = .5, WORD = { warp: 'warps', grow: 'grows', shrink: 'shrinks', melt: 'melts', break: 'breaks' };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
const VIOLET = rgb(C.source);
/** thread colour: violet while the patch finds its place on the reference, then the error ramp */
const thread = (v, a) => { const r = rampRGB(v), k = clamp((v - .22) / .24, 0, 1); return `rgba(${[0, 1, 2].map(i => Math.round(255 * mix(VIOLET[i], r[i], k))).join()},${a.toFixed(3)})`; };
document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: new URL('../../css/object.css', import.meta.url).href }));

const peak = d => d.frames.reduce((b, x, i) => x && Number.isFinite(x.max) && (b < 0 || x.max > d.frames[b].max) ? i : b, -1);
function eventOf(kase) {
  const d = kase.object, m = kase.meta.metrics?.object, e = d.event ?? m?.event;
  if (e == null) return null; if (d.frames[e]) return e;
  let b = null; d.frames.forEach((x, i) => { if (x && (b === null || Math.abs(i - e) < Math.abs(b - e))) b = i; }); return b;
}

/** centres of all patches of a quad, lifted to the world. label = only pixels of that object. ok[i] = 1 where depth was found, others share the median depth */
function lift(kase, f, quad, gw, gh, label, want, out) {
  const n = gw * gh, P = out?.P || new Float32Array(n * 3), ok = out?.ok || new Uint8Array(n), e = quadToUnit(quad).invert().elements, t = [0, 0, 0], xy = new Float32Array(n * 2), miss = [], zs = [];
  ok.fill(0);
  for (let i = 0; i < n; i++) {
    const u = (i % gw + .5) / gw, v = ((i / gw | 0) + .5) / gh, w = e[2] * u + e[5] * v + e[8], x = (e[0] * u + e[3] * v + e[6]) / w, y = (e[1] * u + e[4] * v + e[7]) / w; xy[i * 2] = x; xy[i * 2 + 1] = y;
    if (want && !want(i)) continue;
    if (kase.lift(f, x, y, t, { label, r: 2 })) { P.set(t, i * 3); ok[i] = 1; const c = kase.cam.c2w[f]; zs.push(-((t[0] - c[12]) * c[8] + (t[1] - c[13]) * c[9] + (t[2] - c[14]) * c[10])); } else miss.push(i);
  }
  if (zs.length) { zs.sort((a, b) => a - b); const z = Math.abs(zs[zs.length >> 1]); for (const i of miss) { const [u, v] = kase.pxToGrid(xy[i * 2], xy[i * 2 + 1]); kase.unproject(f, u, v, z, t); P.set(t, i * 3); ok[i] = 2; } }
  return { P, ok, xy, n: zs.length };
}
/** which label the object carries on this frame (2, or 4 when it is the one from nowhere, or 3) */
function labelOf(kase, f, xy, has) {
  const c = [0, 0, 0, 0, 0]; for (let i = 0; i * 2 < xy.length; i++) if (has(i)) c[kase.labelAt(f, xy[i * 2], xy[i * 2 + 1])]++;
  const L = [2, 4, 3].reduce((a, b) => c[b] > c[a] ? b : a, 2); return c[L] ? L : null;
}
const centres = (quad, gw, gh) => { const e = quadToUnit(quad).invert().elements, o = new Float32Array(gw * gh * 2); for (let i = 0; i < gw * gh; i++) { const u = (i % gw + .5) / gw, v = ((i / gw | 0) + .5) / gh, w = e[2] * u + e[5] * v + e[8]; o[i * 2] = (e[0] * u + e[3] * v + e[6]) / w; o[i * 2 + 1] = (e[1] * u + e[4] * v + e[7]) / w; } return o; };
/** css corners of patch i, drawn in the plane of its own depth */
function cell(stage, kase, f, quad, gw, gh, p, i, place) {
  const e = quadToUnit(quad).invert().elements, c = kase.cam.c2w[f], z = Math.abs((p[0] - c[12]) * c[8] + (p[1] - c[13]) * c[9] + (p[2] - c[14]) * c[10]), out = [], cx = i % gw, cy = i / gw | 0;
  for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { const u = (cx + a) / gw, v = (cy + b) / gh, w = e[2] * u + e[5] * v + e[8], g = kase.pxToGrid((e[0] * u + e[3] * v + e[6]) / w, (e[1] * u + e[4] * v + e[7]) / w), q = kase.unproject(f, g[0], g[1], z); const s = stage.project(place ? place(q) : q); out.push([s.x, s.y]); }
  return out;
}

export default {
  id: 'object', label: 'Object', icon: ICONS.object,
  view: { lens: 1, yaw: -.36, pitch: .16 },
  legend: [
    { mark: `<svg viewBox="0 0 34 18"><path d="M2 3C14 3 20 15 32 15" fill="none" stroke="${C.source}" stroke-width="2"/></svg>`, label: 'match' },
    { mark: `<svg viewBox="0 0 34 18"><path d="M2 3C14 3 20 15 32 15" fill="none" stroke="${C.red}" stroke-width="2.6"/></svg>`, label: 'no match' },
    { mark: `<svg viewBox="0 0 34 18"><path d="M8 5V1h4M22 1h4v4M26 13v4h-4M12 17H8v-4" fill="none" stroke="${C.source}" stroke-width="2"/></svg>`, label: 'reference' },
    { mark: 'ramp', label: 'anomaly' },
  ],

  curve(kase) {
    const d = kase.object, e = eventOf(kase);
    return { values: d.frames.map(x => x && Number.isFinite(x.max) ? clamp(x.max, 0, 1) : null), events: e == null ? [] : [{ frame: e, kind: 'warp', label: WORD[d.kind] || 'warps' }] };
  },

  mount(ctx) {
    const { stage, group, panel, data, case: kase } = ctx, [gw, gh] = data.grid, n = gw * gh;
    const s = ctx.s = { gw, gh, n, v: new Float32Array(n), a: new Float32Array(n), w: new Float32Array(n), e: new Float32Array(n * 3), tv: new Float32Array(n), ta: new Float32Array(n), tw: new Float32Array(n), m: new Int16Array(n).fill(-1),
      heat: new Float32Array(n).fill(NaN), live: null, ref: null, split: ctx.reducedMotion ? SPLIT : 1, user: SPLIT, crops: new Map(), order: [], pxs: new Float32Array(n * 2), pxe: new Float32Array(n * 2), top: -1, hover: null, moving: true };
    stage.style.set(0, { dim: .42 }, 500); stage.style.set(3, { dim: .3 }, 500); stage.style.set(1, { dim: .12 }, 500);

    /* cards */
    panel.className = 'ob'; s.box = Object.assign(document.createElement('div'), { className: 'ob-ref' }); s.cmp = Object.assign(document.createElement('div'), { className: 'ob-cmp', tabIndex: 0 }); s.cv = document.createElement('canvas'); s.cmp.append(s.cv); panel.append(s.box, s.cmp);
    s.cmp.setAttribute('role', 'slider'); s.cmp.setAttribute('aria-label', 'Reference | now');
    const at = e => { const r = s.cmp.getBoundingClientRect(); return clamp((e.clientX - r.left) / r.width, 0, 1); };
    s.cmp.addEventListener('pointerdown', e => { s.cmp.setPointerCapture(e.pointerId); s.drag = true; s.user = at(e); s.touched = true; stage.invalidate(); });
    s.cmp.addEventListener('pointermove', e => { if (s.drag) s.user = at(e); const r = s.cmp.getBoundingClientRect(); s.hover = s.drag ? null : { crop: [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height] }; stage.invalidate(); });
    const end = () => { s.drag = false; stage.invalidate(); }; s.cmp.addEventListener('pointerup', end); s.cmp.addEventListener('pointercancel', end);
    s.cmp.addEventListener('pointerleave', () => { s.hover = null; stage.invalidate(); });
    s.cmp.addEventListener('keydown', e => { const d = { ArrowLeft: -.1, ArrowRight: .1 }[e.key]; if (d) { s.user = clamp(s.user + d, 0, 1); e.preventDefault(); e.stopPropagation(); stage.invalidate(); } });
    s.layout = () => {
      const small = matchMedia('(max-width: 760px) and (min-height: 421px)').matches, asp = gw * 1 / gh, hd = innerHeight, W = panel.clientWidth || 300, H = small ? hd * .2 : Math.max(160, document.querySelector('#deck').getBoundingClientRect().top - panel.getBoundingClientRect().top - 24), gap = small ? 8 : 18;
      const A = Math.min(W, (H - gap) / 2 * asp), B = Math.min((W - gap) / 2, H * asp), side = small || B > A * 1.02, w = Math.floor(side ? B : A); panel.classList.toggle('side', side);
      for (const e of [s.box, s.cmp]) { e.style.width = w + 'px'; e.style.height = Math.round(w / asp) + 'px'; } s.key = '';
    };
    s.layout(); addEventListener('resize', s.layout);

    /* pictures: the reference crop, and the live crops as they are needed */
    const pic = u => fetch(u, { signal: kase.abort.signal }).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => createImageBitmap(b));
    s.pic = f => { if (s.crops.has(f)) return s.crops.get(f); s.crops.set(f, null); pic(data.cropURL(f)).then(b => { if (!ctx.alive) return b.close(); s.crops.set(f, b); s.key = ''; stage.invalidate(); }, () => {}); return null; };
    pic(data.refURL).then(b => { if (!ctx.alive) return b.close(); s.refPic = b; s.outline = outline(b); s.key = ''; if (!s.ref && stage.fitted && s.seen) makeRef(ctx); stage.invalidate(); }, () => {});
    let next = 0; const ahead = async () => { while (ctx.alive && next < kase.N) { const f = next++; if (!data.frames[f] || s.crops.has(f)) continue; s.crops.set(f, null); await pic(data.cropURL(f)).then(b => { if (ctx.alive) { s.crops.set(f, b); if (f === ctx.frame) { s.key = ''; stage.invalidate(); } } else b.close(); }, () => {}); } }; for (let i = 0; i < (kase.compact ? 0 : 4); i++) ahead();      // a phone keeps only the crops around the playhead (update)

    /* paper behind the floating reference and the wipe */
    const pg = new THREE.PlaneGeometry(1, 1, 2, 1).translate(.5, 0, 0), P = pg.attributes.position, al = new Float32Array(P.count * 4).fill(1); for (let i = 0; i < P.count; i++) { if (P.getX(i) < .01) al[i * 4 + 3] = 0; if (Math.abs(P.getX(i) - .5) < .01) P.setX(i, .1); } pg.setAttribute('color', new THREE.BufferAttribute(al, 4));
    s.card = new THREE.Mesh(pg, new THREE.MeshBasicMaterial({ color: C.paper, vertexColors: true, transparent: true, depthWrite: false, depthTest: false })); s.card.onBeforeRender = r => r.clearDepth();     // the reference lies on top of everything the scene throws at the right edge
    s.card.renderOrder = 20; s.card.frustumCulled = false; s.card.visible = false; group.add(s.card);
    s.holder = new THREE.Group(); s.holder.matrixAutoUpdate = false; group.add(s.holder); s.V = [new THREE.Vector3(), new THREE.Vector3()]; s.M = Array.from({ length: 4 }, () => new THREE.Matrix4()); s.Q = new THREE.Quaternion();
    stage.onRender(() => { place(ctx); });
    stage.onPointer(e => { if (e.type === 'move' || e.type === 'tap') { s.hover = { css: [e.x, e.y] }; stage.invalidate(); } else if (e.type === 'leave') { s.hover = null; stage.invalidate(); } });
  },

  update(f, ctx) {
    const { s, data, stage, case: kase } = ctx, { gw, gh, n } = s, fr = data.frames[f], o = f * n; s.seen = true; if (stage.fitted) { if (!s.ref && kase.geomReady(data.ref)) makeRef(ctx); frameView(ctx, f); }
    s.live = null; s.top = -1; s.moving = true; s.key = ''; s.tw.fill(0); s.ta.fill(0);
    if (kase.compact) { const N = kase.N; for (let d = 1; d < 12; d++) { const g = (f + d) % N; if (data.frames[g]) s.pic(g); } for (const [g, b] of s.crops) if (b && (g - f + N) % N > 16 && (f - g + N) % N > 4) { b.close(); s.crops.delete(g); } }
    if (!fr) { stage.style.patches(null); return; }
    const A = data.patches, has = i => A[o + i] === A[o + i] && data.match[o + i] >= 0; s.quad = fr.quad;
    s.label = kase.geomReady(f) ? labelOf(kase, f, centres(fr.quad, gw, gh), has) : 2; const L = kase.geomReady(f) ? lift(kase, f, fr.quad, gw, gh, s.label, has, s.buf) : null; if (L) { s.buf = L; if (L.n) s.live = L; }
    const idx = []; for (let i = 0; i < n; i++) if (has(i)) { idx.push(i); s.tv[i] = clamp(A[o + i], 0, 1); s.ta[i] = 1; const m = data.match[o + i]; if (s.w[i] < .01 && s.a[i] < .01) { s.m[i] = -1; } s.m[i] = m; }
    const rank = i => s.tv[i] + .14 * ((i * .618034) % 1); s.top = idx.reduce((b, i) => b < 0 || s.tv[i] > s.tv[b] ? i : b, -1); idx.sort((a, b) => rank(b) - rank(a)); s.order = idx;      // near ties are spread over the object
    idx.slice(0, STRONG).forEach(i => { s.tw[i] = 1; }); s.pic(f);
    if (ctx.reducedMotion || s.snap !== false) { s.snap = false; settle(s, 1); }
  },

  draw(g, ctx, now, dt) {
    const { s, stage, timeline, data } = ctx, { n, gw, gh } = s, still = ctx.reducedMotion || stage.still, lw = ctx.compact ? .7 : clamp(innerWidth / 1500, .9, 2);
    if (s.moving) { s.moving = settle(s, ctx.reducedMotion ? 1 : 1 - Math.exp(-dt / 85)); if (s.quad && data.frames[ctx.frame]) stage.style.patches({ data: s.heat, gw, gh, quad: s.quad, label: s.label || 2 }); s.key = ''; }
    const beat = ctx.beat, box = s.box.getBoundingClientRect(); let busy = s.moving;

    /* wipe: rests where the viewer left it; sweeps once from reference to now while playback rests on the event */
    const want = beat && !s.drag ? 1 - ease.inOut(clamp(beat.phase / .7, 0, 1)) : s.user, dsp = want - s.split; if (Math.abs(dsp) > .002) { s.split += dsp * (s.drag || beat ? .5 : 1 - Math.exp(-dt / 160)); s.key = ''; busy = true; } else s.split = want;

    /* a robot that stands between the viewer and the object turns to glass, and stays so through short gaps */
    const seen = `${ctx.frame}|${stage.VP.elements.map(x => x.toFixed(3))}`; if (s.live && seen !== s.glassKey) { if (now - s.glassAt < 90) busy = true; else { s.glassAt = now; s.glassKey = seen; s.hid = hidden(ctx); if (s.hid > (s.glass ? .08 : .2)) s.hidAt = now; } }
    const glass = ctx.beat ? !!s.glass : now - s.hidAt < 700 || s.hid > .2 || (!!s.glass && s.hid > .08); if (glass !== !!s.glass) { s.glass = glass; stage.style.set(1, { alpha: glass ? .32 : 1 }, 320); } if (glass && !(s.hid > .08)) busy = true;

    /* where every thread starts and ends now */
    const E = s.pxe, S = s.pxs, p = {}; for (let i = 0; i < n; i++) if (s.a[i] > .01 && s.live) {
      stage.project([s.live.P[i * 3], s.live.P[i * 3 + 1], s.live.P[i * 3 + 2]], p); S[i * 2] = p.x; S[i * 2 + 1] = p.y;
      const q = refCss(ctx, s.e[i * 3], s.e[i * 3 + 1], s.e[i * 3 + 2], box); E[i * 2] = q[0]; E[i * 2 + 1] = q[1];
    }
    if (!s.ref3 && s.refPic) g.drawImage(s.refPic, box.left, box.top, box.width, box.height);
    bracket(g, box, C.source, ctx.compact ? 1.5 : 2 * lw);
    const word = ctx.compact ? 12 : clamp(innerWidth / 100, 14, 22); g.font = font(word, 'italic'); g.textBaseline = 'alphabetic'; g.textAlign = 'left'; s.word = () => { const x = box.left + 10, y = box.bottom - 9; g.lineJoin = 'round'; g.textAlign = 'left'; g.font = font(word, 'italic'); g.strokeStyle = rgba(C.paper, .85); g.lineWidth = 5; g.strokeText('reference', x, y); g.fillStyle = C.source; g.fillText('reference', x, y); };

    const focus = pickPatch(ctx, box), on = focus?.set, rest = on ? .16 : 1;
    if (s.live) {
      const path = i => { const x = S[i * 2], y = S[i * 2 + 1], X = E[i * 2], Y = E[i * 2 + 1], d = (X - x) * .46; g.moveTo(x, y); g.bezierCurveTo(x + d, y, X - d, Y, X, Y); };
      /* the many: hairlines */
      g.lineCap = 'round'; g.lineWidth = .8 * lw; for (let b = 0; b < 4; b++) { g.strokeStyle = thread((b + .5) / 4, (b ? .22 : .15) * (on ? .4 : 1)); g.beginPath(); for (let i = 0; i < n; i++) if (s.a[i] > .5 && s.w[i] < .5 && Math.min(3, s.v[i] * 4 | 0) === b) path(i); g.stroke(); }
      /* the strongest few dozen */
      const list = s.order.filter(i => s.w[i] > .02).reverse();
      for (const i of list) { const v = s.v[i], w = s.w[i]; g.strokeStyle = thread(v, w * rest * (.28 + .62 * v)); g.lineWidth = (.8 + 1.9 * v) * lw; g.beginPath(); path(i); g.stroke(); }
      /* a pulse runs from the live patch to its match */
      if (!still) { for (const i of list) { const d = Math.hypot(E[i * 2] - S[i * 2], E[i * 2 + 1] - S[i * 2 + 1]) * 1.06, t = (now / 1500 + (i * .618) % 1) % 1; g.setLineDash([10 * lw, d * 2]); g.lineDashOffset = -t * d; g.strokeStyle = thread(s.v[i], s.w[i] * rest * Math.sin(Math.PI * t)); g.lineWidth = (2.2 + 1.6 * s.v[i]) * lw; g.beginPath(); path(i); g.stroke(); } g.setLineDash([]); busy = true; }
      for (const i of list) { const v = s.v[i], r = (1.3 + 1.7 * v) * lw; g.fillStyle = thread(v, s.w[i] * rest); g.beginPath(); g.arc(E[i * 2], E[i * 2 + 1], r, 0, 7); g.fill(); }
      if (on) for (const i of on) { g.lineWidth = 6 * lw; g.strokeStyle = rgba(C.paper, .9); g.beginPath(); path(i); g.stroke(); g.lineWidth = 3 * lw; g.strokeStyle = thread(s.v[i], 1); g.beginPath(); path(i); g.stroke(); }
      /* one patch, face to face with its match: the hovered one, or the worst one while time stands still */
      const i = focus ? focus.i : (!timeline.playing || beat) && s.top >= 0 && s.v[s.top] > .5 && !timeline.drag ? s.top : -1;
      if (i >= 0) pair(g, ctx, i, box, beat, focus);
      if (beat) { g.lineWidth = 2; for (const j of s.order.slice(0, 8)) { const t = (beat.phase * 2 + (j % 5) * .06) % 1; g.strokeStyle = rgba(C.red, 1 - t); g.beginPath(); g.arc(S[j * 2], S[j * 2 + 1], 4 + 26 * t, 0, 7); g.stroke(); } }
    }
    s.word(); compare(ctx, focus);
    return busy;
  },

  unmount(ctx) {
    const { s, stage, case: kase } = ctx; if (!s) return; removeEventListener('resize', s.layout); if (stage.limit) stage.limit = { ...stage.limit, zoom: [.35, 2.2] }; for (const b of s.crops.values()) b?.close(); s.refPic?.close(); s.refTex?.dispose();
    if (s.base) { stage.baseTarget = s.base; queueMicrotask(() => { if (stage.kase !== kase) { stage.baseTarget = null; stage.targetAnim = null; } }); }   // a new case has its own centre
  },
};

/* ------------------------------------------------------------------ state */
/** run every displayed value towards the data; true while something still moves */
function settle(s, k) {
  let d = 0; const { n } = s, R = s.ref?.P;
  for (let i = 0; i < n; i++) {
    if (s.ta[i] && s.a[i] < .01) { s.v[i] = s.tv[i]; if (R) for (let c = 0; c < 3; c++) s.e[i * 3 + c] = R[s.m[i] * 3 + c]; }
    for (const [a, b] of [[s.v, s.tv], [s.a, s.ta], [s.w, s.tw]]) { const x = b[i] - a[i]; if (Math.abs(x) > .004) { a[i] += x * k; d = 1; } else a[i] = b[i]; }
    if (R && s.ta[i]) for (let c = 0; c < 3; c++) { const j = i * 3 + c, x = R[s.m[i] * 3 + c] - s.e[j]; if (Math.abs(x) > s.eps) { s.e[j] += x * k; d = 1; } else s.e[j] += x; }
    s.heat[i] = s.ta[i] ? s.v[i] : NaN;
  }
  return d > 0;
}

/** depth of one object in one frame as a smooth height field over its own pixels, continued a little past its outline (no torn edges) */
function relief(kase, f, quad, L) {
  const g = quad.map(p => kase.pxToGrid(...p)), u0 = Math.max(0, Math.floor(Math.min(...g.map(p => p[0]))) - 2), v0 = Math.max(0, Math.floor(Math.min(...g.map(p => p[1]))) - 2), w = Math.min(kase.W, Math.ceil(Math.max(...g.map(p => p[0]))) + 3) - u0, h = Math.min(kase.H, Math.ceil(Math.max(...g.map(p => p[1]))) + 3) - v0;
  if (w < 4 || h < 4) return null; const at = (u, v) => u >= 0 && v >= 0 && u < kase.W && v < kase.H && kase.label[f * kase.size + v * kase.W + u] === L, Z = [], inner = [];
  let D = new Float64Array(w * h), M = new Float64Array(w * h);
  for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) { const z = at(u + u0, v + v0) ? kase.z(f, u + u0, v + v0) : 0; if (!z) continue; D[v * w + u] = z; M[v * w + u] = 1; Z.push(z); if (at(u + u0 - 1, v + v0) && at(u + u0 + 1, v + v0) && at(u + u0, v + v0 - 1) && at(u + u0, v + v0 + 1)) inner.push(v * w + u); }
  if (Z.length < 12) return null;
  if (inner.length > .45 * Z.length) { const keep = new Uint8Array(w * h); for (const i of inner) keep[i] = 1; for (let i = 0; i < w * h; i++) if (!keep[i]) M[i] = 0; }                              // the rim of a depth map leaks into what is behind
  const zs = Z.sort((a, b) => a - b), lo = zs[zs.length * .04 | 0], hi = zs[zs.length * .9 | 0], mid = zs[zs.length >> 1]; for (let i = 0; i < w * h; i++) { if (M[i] && (D[i] < lo * .97 || D[i] > hi * 1.03)) M[i] = 0; D[i] *= M[i]; }
  const blur = (A, r) => { const k = []; let t = 0; for (let i = -2 * r; i <= 2 * r; i++) k.push(Math.exp(-i * i / (2 * r * r))); for (const x of k) t += x; const B = new Float64Array(w * h), C2 = new Float64Array(w * h);
    for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) { let q = 0; for (let i = -2 * r; i <= 2 * r; i++) if (u + i >= 0 && u + i < w) q += A[v * w + u + i] * k[i + 2 * r]; B[v * w + u] = q / t; }
    for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) { let q = 0; for (let i = -2 * r; i <= 2 * r; i++) if (v + i >= 0 && v + i < h) q += B[(v + i) * w + u] * k[i + 2 * r]; C2[v * w + u] = q / t; } return C2; };
  const out = new Float64Array(w * h), have = new Float64Array(w * h); for (const r of [Math.max(1, Math.min(w, h) / 40 | 0), 3, 7, 15]) { const a = blur(D, r), m = blur(M, r); for (let i = 0; i < w * h; i++) if (have[i] < 1 && m[i] > (r < 3 ? .3 : .02)) { const z = a[i] / m[i]; out[i] += (1 - have[i]) * z; have[i] = 1; } }
  const pad = blur(have.map((x, i) => x ? out[i] : mid), 1);
  return (x, y) => { const [U, V] = kase.pxToGrid(x, y), a = clamp(U - u0, 0, w - 1.001), b = clamp(V - v0, 0, h - 1.001), i = a | 0, j = b | 0, p = a - i, q = b - j; return (pad[j * w + i] * (1 - p) + pad[j * w + i + 1] * p) * (1 - q) + (pad[(j + 1) * w + i] * (1 - p) + pad[(j + 1) * w + i + 1] * p) * q; };
}

const REF_VERT = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }';
const REF_FRAG = `uniform sampler2D uMap; uniform vec2 uGrid; uniform vec2 uPx; uniform vec3 uRim; varying vec2 vUv;
void main(){ vec4 c = texture2D(uMap, vUv); float a = 0.; for (int i = -1; i < 2; i++) for (int j = -1; j < 2; j++) a += texture2D(uMap, vUv + vec2(float(i), float(j)) * uPx * .9).a; a /= 9.;
  float e = max(fwidth(a), .02), cover = smoothstep(.42 - e, .42 + e, a); if (cover < .01) discard; vec2 g = vUv * uGrid, w = max(fwidth(g), vec2(1e-4)), l = abs(fract(g - .5) - .5) / w; float line = 1. - smoothstep(.4, 1.3, min(l.x, l.y));
  vec3 col = mix(c.rgb, vec3(1.), .26 * line * step(w.x, .33)); gl_FragColor = vec4(mix(uRim, col, smoothstep(.5, .74, a)), cover); }`;

/** the reference: its own pixels at full resolution on its own depth. Falls back to the flat crop when that frame has no usable depth or mask */
function makeRef(ctx) {
  const { s, data, stage, group, case: kase } = ctx, { gw, gh, n } = s, f = data.ref, q = data.frames[f]?.quad;
  if (q && s.refPic) {
    const o = f * n, has = i => data.patches[o + i] === data.patches[o + i], L = labelOf(kase, f, centres(q, gw, gh), has), depth = L && relief(kase, f, q, L);
    if (depth) {
      const e = quadToUnit(q).invert().elements, t = [0, 0, 0], lift3 = (u, v) => { const w = e[2] * u + e[5] * v + e[8], x = (e[0] * u + e[3] * v + e[6]) / w, y = (e[1] * u + e[4] * v + e[7]) / w; return kase.unproject(f, ...kase.pxToGrid(x, y), depth(x, y), t); };
      const cv = new OffscreenCanvas(s.refPic.width, s.refPic.height), g = cv.getContext('2d', { willReadFrequently: true }); g.drawImage(s.refPic, 0, 0); const px = g.getImageData(0, 0, cv.width, cv.height), solid = (u, v) => { const x = clamp(u * cv.width | 0, 0, cv.width - 1), y = clamp(v * cv.height | 0, 0, cv.height - 1); return px.data[(y * cv.width + x) * 4 + 3] > 110; };
      const st = 3, nu = gw * st, nv = gh * st, pos = new Float32Array((nu + 1) * (nv + 1) * 3), uv = new Float32Array((nu + 1) * (nv + 1) * 2), idx = [], shape = [], on = new Uint8Array(nu * nv);
      for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const k = j * (nu + 1) + i, p = lift3(i / nu, j / nv); pos.set(p, k * 3); uv[k * 2] = i / nu; uv[k * 2 + 1] = j / nv; if (solid(i / nu, j / nv)) shape.push(...p); }
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1], [.5, .5]]) if (solid((i + a) / nu, (j + b) / nv)) { on[j * nu + i] = 1; break; }
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) if (on[j * nu + i] || (i && on[j * nu + i - 1]) || (i < nu - 1 && on[j * nu + i + 1]) || (j && on[(j - 1) * nu + i]) || (j < nv - 1 && on[(j + 1) * nu + i])) { const k = j * (nu + 1) + i; idx.push(k, k + 1, k + nu + 1, k + 1, k + nu + 2, k + nu + 1); }
      if (shape.length > 60) {
        const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setIndex(idx);
        const tex = new THREE.DataTexture(new Uint8Array(bleed(px).buffer), cv.width, cv.height); tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.generateMipmaps = true; tex.anisotropy = 8; tex.needsUpdate = true;
        const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ vertexShader: REF_VERT, fragmentShader: REF_FRAG, side: THREE.DoubleSide, transparent: true, uniforms: { uMap: { value: tex }, uGrid: { value: new THREE.Vector2(gw, gh) }, uPx: { value: new THREE.Vector2(1.2 / cv.width, 1.2 / cv.height) }, uRim: { value: new THREE.Vector3(...VIOLET) } } }));
        m.renderOrder = 21; m.frustumCulled = false; s.holder.add(m); s.refTex = tex;
        const P = new Float32Array(n * 3); for (let i = 0; i < n; i++) P.set(lift3((i % gw + .5) / gw, ((i / gw | 0) + .5) / gh), i * 3);
        const inv = new THREE.Matrix4().fromArray(kase.cam.c2w[f]).invert(), v = new THREE.Vector3(), x = [1e9, -1e9, 1e9, -1e9, 1e9, -1e9]; for (let i = 0; i < shape.length; i += 3) { v.fromArray(shape, i).applyMatrix4(inv); x[0] = Math.min(x[0], v.x); x[1] = Math.max(x[1], v.x); x[2] = Math.min(x[2], v.y); x[3] = Math.max(x[3], v.y); x[4] = Math.min(x[4], v.z); x[5] = Math.max(x[5], v.z); }
        const c = new THREE.Vector3((x[0] + x[1]) / 2, (x[2] + x[3]) / 2, (x[4] + x[5]) / 2), d0 = c.clone().normalize(); c.applyMatrix4(new THREE.Matrix4().fromArray(kase.cam.c2w[f]));
        const thin = []; for (let i = 0; i < shape.length; i += 3 * Math.max(1, shape.length / 3 / 260 | 0)) thin.push(shape[i], shape[i + 1], shape[i + 2]);
        s.ref = { P }; s.ref3 = { d0, shape: thin, c, w: x[1] - x[0], h: x[3] - x[2], label: L, quad: q }; s.eps = (x[1] - x[0]) * .002; for (let i = 0; i < n; i++) if (s.a[i] > .01 && s.m[i] >= 0) for (let k = 0; k < 3; k++) s.e[i * 3 + k] = P[s.m[i] * 3 + k];
      }
    }
  }
  if (!s.ref) { if (q && !s.refPic) return; s.ref = { P: new Float32Array(n * 3).map((_, j) => j % 3 === 0 ? ((j / 3 | 0) % gw + .5) / gw : j % 3 === 1 ? ((j / 3 | 0) / gw | 0) / gh + .5 / gh : 0) }; s.eps = .002; }
  s.moving = true;
}
/** colour carried a few pixels past the cut-out, so that no dark fringe shows at the rim */
function bleed(img) {
  const { width: w, height: h, data: d } = img, o = new Uint8ClampedArray(d), ok = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) ok[i] = d[i * 4 + 3] > 200 ? 1 : 0;
  for (let p = 0; p < 6; p++) { const add = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (ok[i]) continue; let r = 0, g = 0, b = 0, k = 0; for (const [a, c] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) { const X = x + a, Y = y + c; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const j = Y * w + X; if (ok[j]) { r += o[j * 4]; g += o[j * 4 + 1]; b += o[j * 4 + 2]; k++; } } if (k) add.push(i, r / k, g / k, b / k); } for (let q = 0; q < add.length; q += 4) { const i = add[q]; o[i * 4] = add[q + 1]; o[i * 4 + 1] = add[q + 2]; o[i * 4 + 2] = add[q + 3]; ok[i] = 1; } }
  return o;
}

/** keep the floating reference inside its card, seen from the same side as the scene. It is drawn as if the camera looked straight at it: off to the side a plain perspective would stretch it */
function place(ctx) {
  const { s, stage } = ctx, R = s.ref3, b = s.box.getBoundingClientRect(), K = stage.K, cam = stage.camera, d = stage.dist * .3;
  const at = (x, y, z, o) => o.set((x - K.cx) / K.fx * z, -(y - K.cy) / K.fy * z, -z).applyMatrix4(cam.matrixWorld);
  const far = d * 1.6; const pr = ctx.panel.getBoundingClientRect(), x0 = Math.min(pr.right, s.cmp.getBoundingClientRect().left, b.left), wide = innerWidth - x0, L = x0 - wide * .14 - 6, y0 = ctx.compact ? pr.top - 10 : 0, y1 = ctx.compact ? pr.bottom + 6 : innerHeight;
  at(L, (y0 + y1) / 2, far, s.card.position); s.card.quaternion.setFromRotationMatrix(cam.matrixWorld); s.card.scale.set((innerWidth + 4 - L) / K.fx * far, (y1 - y0) / K.fy * far, 1); s.card.visible = true;
  if (!R) return;
  const [from, to] = s.V, from3 = stage.out ? s.M[0].fromArray(ctx.case.cam.c2w[ctx.data.ref]) : cam.matrixWorld, cr = s.M[0].extractRotation(from3), n = R.shape.length / 3, q = {}, W = .86 * b.width, H = .8 * b.height; from.copy(R.d0).transformDirection(cr); to.set(0, 0, -1).transformDirection(cr); s.Q.setFromUnitVectors(from, to);
  const turn = s.M[1].copy(cr).invert().multiply(s.M[2].makeRotationFromQuaternion(s.Q)), front = Math.min(W / R.w, H / R.h) * d / K.fx; let k = front, cx = b.left + b.width / 2, cy = b.top + b.height / 2;
  for (let pass = 0; ; pass++) {
    const X = (cx - K.cx) / K.fx, Y = -(cy - K.cy) / K.fy; s.holder.matrix.copy(cam.matrixWorld).multiply(s.M[3].set(k, 0, -X * k, X * d, 0, k, -Y * k, Y * d, 0, 0, k, -d, 0, 0, 0, 1)).multiply(turn).multiply(s.M[2].makeTranslation(-R.c.x, -R.c.y, -R.c.z)); s.holder.matrixWorldNeedsUpdate = true; s.holder.updateMatrixWorld(true); if (pass === 2) break;
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (let i = 0; i < n; i++) { stage.project(T.fromArray(R.shape, i * 3).applyMatrix4(s.holder.matrixWorld), q); x0 = Math.min(x0, q.x); x1 = Math.max(x1, q.x); y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y); }
    const z = Math.min(front / k, W / (x1 - x0), H / (y1 - y0)); cx += (b.left + b.width / 2 - (x0 + x1) / 2) * z; cy += (b.top + b.height / 2 - (y0 + y1) / 2) * z; k *= z;        // never larger than from the front, never outside the card
  }
}
const T = new THREE.Vector3();
function refCss(ctx, x, y, z, box) {
  const { s, stage } = ctx; if (!s.ref3) return [box.left + x * box.width, box.top + y * box.height];
  const q = stage.project(T.set(x, y, z).applyMatrix4(s.holder.matrixWorld)); return [q.x, q.y];
}

/** share of the live patches that the robot hides from the viewer: it lies clearly nearer on the same spot of the screen */
function hidden(ctx) {
  const { s, stage, case: kase } = ctx, f = ctx.frame, C0 = 14, nw = Math.ceil(innerWidth / C0), nh = Math.ceil(innerHeight / C0), Z = (s.zs?.length === nw * nh ? s.zs : s.zs = new Float32Array(nw * nh)).fill(1e9), p = [0, 0, 0], q = {}; let n = 0, k = 0;
  if (!kase.geomReady(f)) return 0;
  for (let v = 1; v < kase.H; v += 3) for (let u = 1; u < kase.W; u += 3) { if (kase.label[f * kase.size + v * kase.W + u] !== 1) continue; const z = kase.z(f, u, v); if (!z) continue; stage.project(kase.unproject(f, u, v, z, p), q); const x = q.x / C0 | 0, y = q.y / C0 | 0; if (q.z > 0 && x >= 0 && y >= 0 && x < nw && y < nh && q.z < Z[y * nw + x]) Z[y * nw + x] = q.z; }
  for (let i = 0; i < s.n; i++) if (s.ta[i]) { p[0] = s.live.P[i * 3]; p[1] = s.live.P[i * 3 + 1]; p[2] = s.live.P[i * 3 + 2]; stage.project(p, q); const x = q.x / C0 | 0, y = q.y / C0 | 0; n++; if (x >= 0 && y >= 0 && x < nw && y < nh && Z[y * nw + x] < .88 * q.z) k++; }
  return n ? k / n : 0;
}

/** the free view follows the object along its own smoothed path, close enough to see patches */
function frameView(ctx, f) {
  const { s, stage, case: kase, data } = ctx, N = kase.N;
  if (!s.path) {
    const raw = new Array(N).fill(null), big = new Array(N).fill(0), away = new Array(N).fill(0), size = []; for (let i = 0; i < N; i++) { const q = data.frames[i]?.quad; if (!q) continue; const x = q.reduce((a, p) => a + p[0], 0) / 4, y = q.reduce((a, p) => a + p[1], 0) / 4, p = kase.lift(i, x, y, [0, 0, 0], { label: 2, r: 6 }) || kase.lift(i, x, y, [0, 0, 0], { label: 4, r: 6 }) || kase.lift(i, x, y, [0, 0, 0], { r: 6 }); if (!p) continue; raw[i] = p;
      const c = kase.cam.c2w[i], z = Math.abs((p[0] - c[12]) * c[8] + (p[1] - c[13]) * c[9] + (p[2] - c[14]) * c[10]); away[i] = z; size.push(big[i] = Math.max(Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]), Math.hypot(q[3][0] - q[0][0], q[3][1] - q[0][1])) * kase.W / kase.width / kase.cam.fx * z); }
    if (!size.length) { s.path = []; return; } size.sort((a, b) => a - b); s.size = size[size.length * .5 | 0];
    /* smooth in time, but never across a jump (a scene cut, a teleport): each frame averages only neighbours close to its own local median */
    const all = raw.flatMap((p, i) => p ? [i] : []), cut = kase.meta.cut || 0, mid = a => a.sort((x, y) => x - y)[a.length >> 1]; s.big = []; s.away = []; s.path = [];
    for (let i = 0; i < N; i++) {
      const side = all.filter(j => (j < cut) === (i < cut)), at = side.length ? side : all, near = at.slice().sort((a, b) => Math.abs(a - i) - Math.abs(b - i)).slice(0, 5), c = [0, 1, 2].map(k => mid(near.map(j => raw[j][k]))), b = mid(near.map(j => big[j])), o = [0, 0, 0]; let w = 1e-9, v = b * 1e-9, y = mid(near.map(j => away[j])) * 1e-9; for (let k = 0; k < 3; k++) o[k] = c[k] * 1e-9;
      for (const j of at) { const d2 = (raw[j][0] - c[0]) ** 2 + (raw[j][1] - c[1]) ** 2 + (raw[j][2] - c[2]) ** 2, k = Math.exp(-((j - i) ** 2) / 200 - d2 / b ** 2 - (Math.log(big[j] / b) / .5) ** 2); w += k; v += big[j] * k; y += away[j] * k; for (let q = 0; q < 3; q++) o[q] += raw[j][q] * k; }
      s.path.push(new THREE.Vector3(...o.map(x => x / w))); s.away.push(y / w); s.big.push(Math.max(s.size, .95 * v / w));                 // an object that grows may grow on screen, up to a limit
    }
  }
  if (!s.path.length) return;
  if (stage.shot && (f < stage.shot[0] || f >= stage.shot[1])) { if (!s.out) { s.out = true; Object.assign(stage.goal, { yaw: -.12, pitch: .06, px: 0, py: 0 }); Object.assign(stage.pose, stage.goal); } return; }      // past a scene cut: another place, its own plain view
  if (s.out) { s.out = false; const v = stage.defaultView; for (const k of ['yaw', 'pitch', 'zoom', 'px', 'py']) if (v[k] !== undefined) stage.goal[k] = v[k]; Object.assign(stage.pose, stage.goal); s.sized = null; s.viewKey = null; stage.touched = false; }
  const t = s.path[f], key = `${stage.home.z.toFixed(4)}|${stage.area.w | 0}|${stage.area.h | 0}`;
  if (!s.base) s.base = (stage.baseTarget || stage.target).clone();
  const a = stage.area, r = stage.rect, m = kase.cam, K = { fx: m.fx * r.w / kase.W, fy: m.fy * r.h / kase.H, cx: r.x + (m.cx + .5) * r.w / kase.W, cy: r.y + (m.cy + .5) * r.h / kase.H }, h = stage.home;
  if (key !== s.viewKey) [s.close, s.ax, s.ay] = context(ctx, K);
  /* close enough to read the patches, but with the robot still in the picture */
  stage.baseTarget = t.clone(); const size = Math.max(s.big[f] * K.fx / (.32 * Math.min(a.w, a.h * 1.25)), s.close * s.away[f]);
  if (key === s.viewKey && size !== s.sized) { const k = size / s.sized; for (const v of ['zoom', 'px', 'py']) { stage.goal[v] *= k; stage.defaultView[v] *= k; } s.sized = size; if (ctx.reducedMotion) Object.assign(stage.pose, stage.goal); }
  if (key !== s.viewKey) {
    const first = !s.viewKey; s.viewKey = key; s.sized = size; const zoom = size / h.z, top = Math.max(...s.away) * s.close / h.z; stage.limit = { ...stage.limit, zoom: [.3, Math.max(2.2, 1.5 * zoom, 1.5 * top)] };
    const px = clamp(((a.x + a.w * s.ax - K.cx) / K.fx * size - h.x * zoom) / stage.unit, -.9, .9), py = clamp((-(a.y + a.h * s.ay - K.cy) / K.fy * size - h.y * zoom) / stage.unit, -.9, .9);
    stage.defaultView = { ...stage.defaultView, zoom, px, py }; if (first || !stage.touched) stage.setView({ yaw: -.36, pitch: .16, zoom, px, py, target: t.toArray() }, first ? 1100 : 300);
  } else if (stage.targetAnim) stage.targetAnim.to.copy(t); else stage.target.copy(t);
}

/** nearest view (share of the video camera's own distance to the object, and where the object sits on the stage) that keeps ROBOT of the robot's visible surface in the picture at the event */
function context(ctx, K) {
  const { s, stage, case: kase, data } = ctx, e = eventOf(kase), on = data.frames.flatMap((x, i) => x && kase.geomReady(i) ? [i] : []); if (!on.length) return [.7, .43, .54];
  const f = e != null && kase.geomReady(e) ? e : on[on.length >> 1], inv = new THREE.Matrix4().fromArray(kase.cam.c2w[0]).invert(), t0 = s.path[f].clone().applyMatrix4(inv), a = stage.area, P = [], p = [0, 0, 0], hv = stage.cv || { yaw: -.36, pitch: .16 };
  const R = new THREE.Matrix4().makeRotationX(hv.pitch).multiply(new THREE.Matrix4().makeRotationAxis(stage.up.clone().transformDirection(inv), hv.yaw));
  for (let v = 2; v < kase.H; v += 6) for (let u = 2; u < kase.W; u += 6) { if (kase.label[f * kase.size + v * kase.W + u] !== 1) continue; const z = kase.z(f, u, v); if (z) { kase.unproject(f, u, v, z, p); P.push(new THREE.Vector3(...p).applyMatrix4(inv).sub(t0).applyMatrix4(R)); } }
  if (P.length < 30) return [.6, .43, .54]; const right = s.box.getBoundingClientRect().left || a.x + a.w;
  let best = [.75, .43, .54], most = .1;
  for (let c = .45; c < .91; c += .05) for (const [ax, ay] of ctx.compact ? [[.5, .4], [.4, .44], [.6, .44], [.5, .5], [.36, .52], [.5, .3]] : [[.43, .54], [.5, .54], [.56, .56], [.5, .64], [.58, .66], [.36, .54], [.43, .42]]) {
    const z = c * s.away[f], sx = (a.x + a.w * ax - K.cx) / K.fx, sy = -(a.y + a.h * ay - K.cy) / K.fy; let n = 0;
    for (const q of P) { const d = z - q.z; if (d < .12 * z) continue; const x = (q.x + sx * z) / d * K.fx + K.cx, y = -(q.y + sy * z) / d * K.fy + K.cy; if (x > a.x && x < right && y > a.y && y < a.y + a.h) n++; }
    n /= P.length; if (n >= ROBOT) return [c, ax, ay]; if (n > most * 1.15) { most = n; best = [c, ax, ay]; }
  }
  return best;
}

/* ------------------------------------------------------------------ marks */
function bracket(g, b, col, w) {
  const k = Math.min(b.width, b.height) * .11; g.strokeStyle = col; g.lineWidth = w; g.lineJoin = 'miter'; g.beginPath();
  for (const [x, y, u, v] of [[b.left, b.top, 1, 1], [b.right, b.top, -1, 1], [b.right, b.bottom, -1, -1], [b.left, b.bottom, 1, -1]]) { g.moveTo(x + u * k, y); g.lineTo(x, y); g.lineTo(x, y + v * k); } g.stroke();
}
/** what the pointer is on: a live patch, a reference patch (all live patches that chose it), or a patch of the wipe */
function pickPatch(ctx, box) {
  const { s, stage } = ctx, h = s.hover; if (!h || !s.live || stage.dragging) return null; const near = (A, x, y, r) => { let b = -1, bd = r * r; for (const i of s.order) { const d = (A[i * 2] - x) ** 2 + (A[i * 2 + 1] - y) ** 2; if (d < bd) { bd = d; b = i; } } return b; };
  if (h.crop) { const i = Math.min(s.gh - 1, h.crop[1] * s.gh | 0) * s.gw + Math.min(s.gw - 1, h.crop[0] * s.gw | 0); return s.ta[i] ? { i, set: [i] } : null; }
  const [x, y] = h.css; if (x > box.left && x < box.right && y > box.top && y < box.bottom) { const i = near(s.pxe, x, y, box.width / s.gw * 1.6); return i < 0 ? null : { i, set: s.order.filter(j => s.m[j] === s.m[i]) }; }
  const i = near(s.pxs, x, y, 16); return i < 0 ? null : { i, set: [i] };
}
function poly(g, q) { g.beginPath(); q.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); }
/** the two patches themselves, enlarged, on their thread */
function pair(g, ctx, i, box, beat, focus) {
  const { s, stage, case: kase, data } = ctx, { gw, gh } = s, now = s.crops.get(ctx.frame), m = s.m[i]; if (!now || !s.refPic) return; const v = s.v[i], col = thread(v, 1);
  const a = cell(stage, kase, ctx.frame, s.quad, gw, gh, s.live.P.subarray(i * 3, i * 3 + 3), i); g.lineJoin = 'round'; for (const [c, w] of [[C.paper, 5], [col, 2.5]]) { poly(g, a); g.strokeStyle = c; g.lineWidth = w; g.stroke(); }
  if (s.ref3) { const b = cell(stage, kase, data.ref, s.ref3.quad, gw, gh, s.ref.P.subarray(m * 3, m * 3 + 3), m, q => T.set(...q).applyMatrix4(s.holder.matrixWorld)); for (const [c, w] of [[C.paper, 5], [C.source, 2.5]]) { poly(g, b); g.strokeStyle = c; g.lineWidth = w; g.stroke(); } }
  const S = s.pxs, E = s.pxe, k = ctx.compact ? 38 : clamp(innerWidth / 15, 60, 150), X0 = S[i * 2], X1 = E[i * 2], right = s.order.reduce((a, j) => Math.max(a, S[j * 2]), 0), edge = ctx.compact ? innerWidth - 8 : box.left - 16, x = clamp(ctx.compact ? (X0 + X1) / 2 + k + 6 : Math.max((right + edge) / 2, right + k + 12), stage.area.x + k + 6, edge - k);
  let t = .5; for (let j = 0, h = .25; j < 7; j++, h /= 2) { const u = 1 - t, X = u * u * u * X0 + 3 * u * u * t * mix(X0, X1, .46) + 3 * u * t * t * mix(X0, X1, .54) + t * t * t * X1; t += X < x ? h : -h; }       // sits on its thread
  if (ctx.compact) t = .5;
  const y = clamp(mix(S[i * 2 + 1], E[i * 2 + 1], t * t * (3 - 2 * t)), stage.area.y + k, stage.area.y + stage.area.h - k), R = 3.4;   // the patch and what is around it
  const tile = (img, j, X, c) => { const pw = img.width / gw, ph = img.height / gh, cx = (j % gw + .5) * pw, cy = ((j / gw | 0) + .5) * ph, r = Math.max(pw, ph) * R; g.fillStyle = C.paper; g.fillRect(X, y - k / 2, k, k); g.save(); g.beginPath(); g.rect(X, y - k / 2, k, k); g.clip(); g.imageSmoothingQuality = 'high'; g.drawImage(img, cx - r, cy - r, 2 * r, 2 * r, X, y - k / 2, k, k); g.restore(); g.strokeStyle = c; g.lineWidth = 2.5; g.strokeRect(X, y - k / 2, k, k); const pk = k / (2 * R), py = pk * ph / Math.max(pw, ph), qx = X + k / 2 - pk / 2, qy = y - py / 2; for (const [b, l] of [[C.paper, 3.5], [c, 1.75]]) { g.strokeStyle = b; g.lineWidth = l; g.strokeRect(qx, qy, pk, py); } };
  g.fillStyle = C.paper; g.fillRect(x - k - 5, y - k / 2 - 5, 2 * k + 10, k + 10); tile(now, i, x - k - 1, col); tile(s.refPic, m, x + 1, C.source);
}
/** outline of the reference in crop units: one edge list from its alpha */
function outline(b) {
  const w = 96, h = Math.max(8, Math.round(96 * b.height / b.width)), c = new OffscreenCanvas(w, h), g = c.getContext('2d'); g.drawImage(b, 0, 0, w, h); const d = g.getImageData(0, 0, w, h).data, on = (x, y) => x >= 0 && y >= 0 && x < w && y < h && d[(y * w + x) * 4 + 3] > 127, val = (x, y) => x >= 0 && y >= 0 && x < w && y < h ? d[(y * w + x) * 4 + 3] / 255 : 0, seg = [];
  if (on(0, 0) && on(w - 1, 0) && on(0, h - 1) && on(w - 1, h - 1) && on(w >> 1, 0)) return null;                // no alpha: no outline
  for (let y = -1; y < h; y++) for (let x = -1; x < w; x++) {
    const v = [val(x, y), val(x + 1, y), val(x + 1, y + 1), val(x, y + 1)], q = [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]], cut = [];
    for (let e = 0; e < 4; e++) { const a = v[e], b2 = v[(e + 1) % 4]; if (a > .5 !== b2 > .5) { const t = (.5 - a) / (b2 - a), A = q[e], B = q[(e + 1) % 4]; cut.push([(mix(A[0], B[0], t) + .5) / w, (mix(A[1], B[1], t) + .5) / h]); } } for (let e = 0; e + 1 < cut.length; e += 2) seg.push([cut[e], cut[e + 1]]);
  } return seg;
}
/** the wipe: reference on the left of the handle, the live crop with its anomaly on the right */
function compare(ctx, focus) {
  const { s, data } = ctx, { gw, gh, cv } = s, w = s.cmp.clientWidth, h = s.cmp.clientHeight, dpr = Math.min(devicePixelRatio || 1, 2), key = `${ctx.frame}|${s.split.toFixed(3)}|${focus?.i ?? ''}|${w}|${!!s.crops.get(ctx.frame)}`; if (s.key === key) return; s.key = key;
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  const g = cv.getContext('2d'), x = s.split * w, now = data.frames[ctx.frame] && s.crops.get(ctx.frame); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h); g.imageSmoothingQuality = 'high';
  if (now) {
    const t = s.tmp ||= new OffscreenCanvas(1, 1); if (t.width !== cv.width || t.height !== cv.height) { t.width = cv.width; t.height = cv.height; } const q = t.getContext('2d'), W = t.width, H = t.height; q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, W, H); q.drawImage(now, 0, 0, W, H); q.globalCompositeOperation = 'source-atop';
    for (let i = 0; i < s.n; i++) if (s.a[i] > .01) { const X = Math.round(i % gw * W / gw), Y = Math.round((i / gw | 0) * H / gh), X1 = Math.round((i % gw + 1) * W / gw), Y1 = Math.round(((i / gw | 0) + 1) * H / gh), v = s.v[i]; q.globalAlpha = clamp((v - .06) * 1.5, 0, .82); q.fillStyle = ramp(v); q.fillRect(X, Y, X1 - X, Y1 - Y); }
    q.globalAlpha = .3; q.fillStyle = '#fff'; for (let i = 1; i < gw; i++) q.fillRect(Math.round(i * W / gw), 0, 1, H); for (let i = 1; i < gh; i++) q.fillRect(0, Math.round(i * H / gh), W, 1); q.globalAlpha = 1;
    g.save(); g.beginPath(); g.rect(x, 0, w - x, h); g.clip(); g.drawImage(t, 0, 0, w, h);
    g.restore();
  }
  if (s.refPic) { g.save(); g.beginPath(); g.rect(0, 0, x, h); g.clip(); g.drawImage(s.refPic, 0, 0, w, h); g.restore(); }
  if (s.outline) { g.strokeStyle = C.source; g.lineWidth = 1.75; g.lineCap = 'round'; g.beginPath(); for (const [a, b] of s.outline) { g.moveTo(a[0] * w, a[1] * h); g.lineTo(b[0] * w, b[1] * h); } g.stroke(); }
  g.font = font(ctx.compact ? 12 : clamp(innerWidth / 100, 14, 22), 'italic'); g.textAlign = 'right'; g.fillStyle = C.ink; if (now && s.split < .86) { g.strokeStyle = rgba(C.paper, .85); g.lineWidth = 5; g.lineJoin = 'round'; g.strokeText('now', w - 9, h - 9); g.fillText('now', w - 9, h - 9); }
  if (focus && now) { const i = focus.i; g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(i % gw * w / gw, (i / gw | 0) * h / gh, w / gw, h / gh); }
  g.fillStyle = C.source; g.fillRect(x - 1, 0, 2, h); const y = h / 2, r = ctx.compact ? 9 : 13; g.beginPath(); g.arc(clamp(x, r, w - r), y, r, 0, 7); g.fillStyle = C.paper; g.fill(); g.strokeStyle = C.source; g.lineWidth = 2; g.stroke();
  const X = clamp(x, r, w - r); g.beginPath(); for (const d of [-1, 1]) { g.moveTo(X + d * r * .28, y - r * .32); g.lineTo(X + d * r * .62, y); g.lineTo(X + d * r * .28, y + r * .32); } g.stroke();
  s.cmp.setAttribute('aria-valuenow', Math.round(s.split * 100));
}
