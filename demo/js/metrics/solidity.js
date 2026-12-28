// Solidity: two solids in one place. In every frame both bodies are closed volumes that wear the video's own pixels. Where they meet, the outer
// one turns to glass and the part of the other that sits inside it glows by its depth, bounded by the exact line where the two surfaces cut each
// other. The needle runs from the deepest point to the nearest way out; drag its handle to pull the body out, the shared volume stays behind.
// On the right: the key frames as small 3D views (click = go there), the same frames are ticks on the timeline.
//
// Everything is computed: solidity.json `mesh` [{f, a, b, o, s, ref, at, n, vol, deep, spike}], solidity_mesh.bin.gz (closed
// meshes A = outer, B = inner, C = A n B, with signed distance to the other body), solidity_roi.bin.gz (pixels these solids replace: 1 = A, 2 = B).
import * as THREE from 'three';
import { ICONS, C, font, ramp, rgba, rgb, RAMP_GLSL, ease } from '../theme.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t, smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const V3 = (...a) => new THREE.Vector3(...a), css = new URL('../../css/solidity.css', import.meta.url).href;

/* ------------------------------------------------------------------ curve */
function curve(kase) {
  const d = kase.solidity, at = kase.meta.metrics?.solidity?.event, ok = Number.isFinite(at), tick = f => ({ frame: f, kind: 'key', label: '', beat: false, calm: true, color: C.ink });
  return { values: d.risk || null, events: ok ? [{ frame: at, kind: 'inside', label: 'inside' }, ...(d.key || []).filter(f => f !== at).map(tick)] : [] };
}

/* ------------------------------------------------------------------ data */
async function gz(url, signal) {
  const r = await fetch(url, { signal }); if (!r.ok) throw Object.assign(new Error(`${r.status} ${url}`), { status: r.status }); const b = new Uint8Array(await r.arrayBuffer());
  return b[0] === 0x1f && b[1] === 0x8b ? new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()) : b;
}
/** meshes of one frame: {f, A, B, C: {pos F32, sd, rgb, vis, fade, idx}} in three.js world coordinates */
function decode(d, i) {
  const m = d.mesh[i], buf = d.blob; let at = m.at; const out = { f: m.f, meta: m };
  const u16 = (rows, n) => { const a = new Uint16Array(buf.slice(at, at + rows * n * 2).buffer); at += rows * n * 2; for (let r = 0; r < rows; r++) for (let j = 1, o = r * n + 1; j < n; j++, o++) a[o] += a[o - 1]; return a; }, u8 = n => { const a = buf.subarray(at, at + n); at += n; return a; };
  for (const k of 'ABC') {
    const [v, t] = m.n[k]; if (!v) { out[k] = null; continue; } const q = u16(3, v), pos = new Float32Array(v * 3), s = m.s / 65535, sd = new Int8Array(buf.slice(at, at + v).buffer); at += v;
    for (let j = 0; j < v; j++) { pos[j * 3] = m.o[0] + q[j] * s; pos[j * 3 + 1] = -(m.o[1] + q[v + j] * s); pos[j * 3 + 2] = -(m.o[2] + q[2 * v + j] * s); }
    const g = { v, pos, sd }; if (k !== 'C') { const c = u8(v * 3); g.rgb = new Uint8Array(v * 3); for (let j = 0; j < v; j++) for (let e = 0; e < 3; e++) g.rgb[j * 3 + e] = c[e * v + j]; g.vis = u8(v); g.fade = u8(v); }
    const w = u16(3, t); g.idx = new Uint16Array(t * 3); for (let j = 0; j < t; j++) for (let e = 0; e < 3; e++) g.idx[j * 3 + e] = w[e * t + j]; out[k] = g;
  }
  return out;
}
function geometry(p) {
  const g = new THREE.BufferGeometry(), A = (n, a, k, norm) => g.setAttribute(n, new THREE.BufferAttribute(a, k, norm)); A('position', p.pos, 3); A('sd', p.sd, 1, true); g.setIndex(new THREE.BufferAttribute(p.idx, 1)); g.computeVertexNormals(); g.boundingSphere = new THREE.Sphere(V3(), 1e6);
  if (p.rgb) { A('rgb', p.rgb, 3, true); A('vis', p.vis.slice(), 1, true); A('fade', p.fade.slice(), 1, true); } return g;
}

/* ------------------------------------------------------------------ look */
const HEAD = `precision highp float; precision highp int; precision highp sampler2D;`;
const VERT = `${HEAD}
uniform mat4 viewMatrix, projectionMatrix; uniform vec3 uPull, uEye; uniform float uLift; in vec3 position, normal, rgb; in float sd, vis, fade; out vec3 vP, vW, vN, vC; out float vSd, vVis, vFade;
void main(){ vP = position; vW = position + uPull; vN = normal; vC = rgb; vSd = sd; vVis = vis; vFade = fade; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.);
  if (uLift > 0.) { vec4 q = projectionMatrix * viewMatrix * vec4(vW + normalize(uEye - vW) * uLift, 1.); gl_Position.z = q.z / q.w * gl_Position.w; } }`;     // a table that cuts through the closed body does not hide its foot
const FRAG = `${HEAD}
${RAMP_GLSL}
uniform vec3 uEye, uInk, uPaper; uniform sampler2D uFrame; uniform mat4 uToCam; uniform vec4 uK; uniform vec2 uGrid; uniform float uOpen, uIn, uPulse, uOut, uLine; uniform int uKind; in vec3 vP, vW, vN, vC; in float vSd, vVis, vFade; out vec4 o;
vec3 video(){ vec3 c = (uToCam * vec4(vP, 1.)).xyz; vec2 uv = (vec2(uK.x * c.x / -c.z + uK.z, uK.y * -c.y / -c.z + uK.w) + .5) / uGrid; return mix(vC, textureLod(uFrame, uv, 0.).rgb, smoothstep(.45, .9, vVis)); }
void main(){
  vec3 e = normalize(uEye - vW), n = normalize(vN); float f = 1. - abs(dot(n, e)), px = max(fwidth(vSd), 1e-5), q = abs(vSd) / px, cut = (1. - smoothstep(uLine * 2.2, uLine * 2.2 + 1., q)) * uIn, core = (1. - smoothstep(uLine * .8, uLine * .8 + 1., q)) * uIn; vec3 seam = mix(uInk, vec3(1.), core);
  float key = dot(n, normalize(vec3(-.45, .8, .5))), l = .82 + .24 * key; vec3 hot = ramp(.76 + .24 * clamp(vSd * 1.4, 0., 1.)); hot = hot * (.86 + .2 * key) + .16 * uPulse + .20 * pow(max(0., dot(n, normalize(e + vec3(-.3, .7, .4)))), 30.);
  if (uKind == 0) {                                          // inner body
    vec3 c = video() * mix(1., l, .7); float in_ = smoothstep(-.5, .5, vSd / px) * uIn; c = mix(c, hot, in_ * mix(1., .28, uOut)); c = mix(c, seam, cut); o = vec4(c, 1.); return; }
  if (uKind == 1) {                                          // outer body: video when closed, glass when open
    if (vFade < .02) discard; vec3 c = video() * mix(1., l, .7); float g = mix(1., .30 + .66 * pow(f, 2.), uOpen); vec3 t = mix(c, mix(vC * .45, uInk, .3), uOpen * smoothstep(.35, 1., f) * .9); o = vec4(mix(t, seam, cut * uOpen), max(g, cut * uOpen) * smoothstep(0., .8, vFade)); return; }
  if (uKind == 2) { if (vFade < .02) discard; o = vec4(mix(vC, uPaper, .2), uOpen * (.10 + .10 * f) * smoothstep(0., .8, vFade)); return; }      // far side of the glass
  if (uKind == 3) { if (vFade < .5) discard; o = vec4(0.); return; }                                                                          // depth only
  if (uKind == 4) { o = vec4(hot, uOut); return; }           // the shared volume on its own
  o = vec4(mix(hot, vec3(1.), .25 * pow(f, 3.)), (.50 + .35 * f + .1 * uPulse) * uIn);           // the shared volume, also where something stands in front of it
}`;
/** the three meshes of one frame with all their passes; used on the stage and in every key-frame picture */
function body() {
  const u = { uEye: { value: V3() }, uInk: { value: V3(...rgb(C.ink)) }, uPaper: { value: V3(...rgb(C.paper)) }, uFrame: { value: null }, uToCam: { value: new THREE.Matrix4() }, uK: { value: new THREE.Vector4() }, uGrid: { value: new THREE.Vector2(1, 1) }, uOpen: { value: 0 }, uIn: { value: 0 }, uPulse: { value: 0 }, uOut: { value: 0 }, uLine: { value: 1.3 } }, lift = { value: 0 }, flat = { value: 0 };
  const none = { value: V3() }, pull = { value: V3() }, group = new THREE.Group(), empty = new THREE.BufferGeometry(), mk = (kind, order, moves, p) => { const m = new THREE.Mesh(empty, new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VERT, fragmentShader: FRAG, uniforms: { ...u, uPull: moves ? pull : none, uLift: kind === 1 || kind === 2 || kind === 3 ? lift : flat, uKind: { value: kind } }, ...p })); m.frustumCulled = false; m.renderOrder = order; m.visible = false; group.add(m); return m; };
  const B = mk(0, 5, 1, {}), sum = mk(4, 6, 0, { transparent: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }), back = mk(2, 11, 0, { transparent: true, side: THREE.BackSide, depthWrite: false }), pre = mk(3, 12, 0, { colorWrite: false }), A = mk(1, 13, 0, { transparent: true, depthFunc: THREE.LessEqualDepth }), ray = mk(5, 20, 0, { transparent: true, depthWrite: false, depthFunc: THREE.GreaterDepth });
  return { u, lift, pull: pull.value, group, set(g) { for (const [m, k] of [[A, 'A'], [pre, 'A'], [back, 'A'], [B, 'B'], [ray, 'C'], [sum, 'C']]) { m.visible = !!g?.[k]; if (g?.[k]) m.geometry = g[k]; } u.uIn.value = g?.C ? 1 : 0; ray.visible = !!g?.C; this.sum = sum; } };
}

/* ------------------------------------------------------------------ module */
export default {
  id: 'solidity', label: 'Solidity', icon: ICONS.solidity, curve,
  view: { lens: 1, yaw: -.24, pitch: .2, zoom: 1 },
  legend: [
    { mark: 'ramp', label: 'depth inside' },
    { mark: `<svg viewBox="0 0 34 18"><rect x="3" y="2" width="19" height="14" rx="2" fill="${C.calm}" fill-opacity=".45" stroke="${C.soft}" stroke-width="1.4"/><path d="M14 5h8v8h-8z" fill="${C.red}"/><path d="M22 5h9v8h-9z" fill="${C.object}"/></svg>`, label: 'inside' },
    { mark: `<svg viewBox="0 0 34 18"><circle cx="17" cy="9" r="7" fill="${C.paper}" stroke="${C.ink}" stroke-width="1.6"/><path d="M14 9h6M15.500 7l-2 2 2 2M18.500 7l2 2-2 2" fill="none" stroke="${C.ink}" stroke-width="1.2"/></svg>`, label: 'pull out' },
  ],

  async mount(ctx) {
    const { stage, case: kase, data: d, group } = ctx, s = { ready: false, geo: new Map(), fg: null, out: 0, user: null };
    if (!document.querySelector(`link[href="${css}"]`)) document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: css }));
    stage.style.set([0, 3], { dim: .3 }, 400);
    if (d.mesh?.length && !d.blob) [d.blob, d.roi] = await Promise.all([gz(kase.base + 'solidity_mesh.bin.gz', kase.abort.signal), gz(kase.base + 'solidity_roi.bin.gz', kase.abort.signal)]);
    await kase.geometry; while (ctx.alive && !stage.fitted) await new Promise(r => setTimeout(r, 20)); if (!ctx.alive) return;
    if (!Number.isFinite(kase.meta.metrics?.solidity?.event)) { await kase.loadMetric('contact').catch(() => null); if (!ctx.alive) return; }
    s.at = new Array(kase.N).fill(-1); (d.mesh || []).forEach((m, i) => { s.at[m.f] = i; });
    const ev = kase.meta.metrics?.solidity?.event, calm = s.calm = !Number.isFinite(ev), risk = d.risk || [], have = f => s.at[f] >= 0, N = kase.N;
    s.focus = calm ? d.key?.[d.key.length >> 1] : ev;
    // how far the outer body is open, how close the camera is: from the curve, or from the frames that have solids when nothing goes in
    const spread = (v, r0, r1) => Array.from({ length: N }, (_, f) => { let m = 0; for (let g = Math.max(0, f - r1); g <= Math.min(N - 1, f + r1); g++) m = Math.max(m, v(g) * (1 - smooth(r0, r1, Math.abs(g - f)))); return m; });
    s.open = spread(f => calm ? (have(f) ? .82 : 0) : smooth(.02, .12, risk[f] || 0), 2, 9); s.near = spread(f => calm ? (have(f) ? 1 : 0) : smooth(.02, .1, risk[f] || 0), 6, 26);
    s.labelA = f => { const n = s.at[f] >= 0 ? d.mesh[s.at[f]].a : null; for (const [k, v] of Object.entries(kase.meta.labels || {})) if (v === n) return +k; return 0; };
    s.body = body(); group.add(s.body.group); ctx.s = s; s.now = {};
    if (s.at[s.focus] >= 0) { s.shot = framing(ctx, s.focus, calm); s.body.lift.value = s.shot.r * .14; await follow(ctx); if (!ctx.alive) return; }
    stage.onRender((now, dt) => animate(ctx, now, dt)); stage.onPointer(e => pointer(e, ctx));
    s.ready = true; if (d.mesh?.length && d.key?.length) strip(ctx);
  },

  update(f, ctx) {
    const { s, data: d, case: kase, stage } = ctx; if (!s?.ready) return; const i = s.at[f], b = s.body, un = stage.cloud.uniforms, n = s.now;
    n.g = i >= 0 ? geo(ctx, i) : null; n.m = i >= 0 ? d.mesh[i] : null; n.open = i >= 0 ? s.open[f] : 0; b.set(n.g); b.u.uOpen.value = n.open; b.u.uFrame.value = un.uFrame.value; b.u.uK.value.copy(un.uK.value); b.u.uGrid.value.set(kase.W, kase.H); b.u.uToCam.value.fromArray(kase.cam.c2w[f]).invert();
    hide(ctx, f, i); near(ctx, f); n.shelf = i >= 0 && s.labelA(f) === 3; stage.style.set([0, 3], { dim: .3 + .3 * s.near[f] });
    // needle: deepest point -> nearest way out
    n.spike = n.ball = null; const sp = n.m?.spike; if (sp && n.g.C) { const w = p => V3(p[0], -p[1], -p[2]), a = w(sp[0]), q = w(sp[1]), e = q.clone().sub(a); if (e.length() > 1e-6) { e.normalize(); const P = n.g.C.attributes.position.array; let lo = 1e9, hi = -1e9; for (let j = 0; j < P.length; j += 3) { const t = P[j] * e.x + P[j + 1] * e.y + P[j + 2] * e.z; if (t < lo) lo = t; if (t > hi) hi = t; } n.spike = { a, q, e, way: (hi - lo) * 1.25, v: clamp(n.m.deep / (2 * n.m.ref), 0, 1) }; } }
    look(ctx, f); mark(ctx, f); stage.invalidate();
  },

  draw(g, ctx) {
    const { s, stage, beat } = ctx; if (!s?.ready) return; const n = s.now, k = n.spike; s.knob = null; if (!k || n.open < .15) return !!beat;
    const al = smooth(.15, .6, n.open), sz = ctx.compact ? 20 : clamp(innerWidth * .023, 26, 48), p = stage.project(k.a, {}), w = k.e.clone().multiplyScalar(s.out * k.way), q = stage.project(k.q.clone(), {}); let dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy); if (l < 6) { dx = .5; dy = -.86; l = 1; } const ux = dx / l, uy = dy / l;
    if (beat) { const t = beat.phase * 2 % 1; g.strokeStyle = rgba(C.red, .9 * (1 - t)); g.lineWidth = 2.5; g.beginPath(); g.arc(p.x, p.y, 8 + 52 * ease.out(t), 0, 7); g.stroke(); }
    if (n.g.C) { const c = n.ball ||= ball(n.g.C), o = stage.project(c.c, {}), r = clamp(c.r * stage.pxPerUnit(c.c), 26, stage.area.h * .11) * (1.5 + (beat ? .5 * Math.sin(beat.phase * Math.PI * 5) ** 2 : 0)), h = g.createRadialGradient(o.x, o.y, r * .25, o.x, o.y, r); h.addColorStop(0, rgba(C.red, .22 * al)); h.addColorStop(1, rgba(C.red, 0)); g.fillStyle = h; g.beginPath(); g.arc(o.x, o.y, r, 0, 7); g.fill(); }
    // the needle, wide where it goes in
    const L = Math.max(l, 16), ex = p.x + ux * L, ey = p.y + uy * L, W = 4; g.globalAlpha = al; g.lineJoin = 'round'; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(ex - uy * W, ey + ux * W); g.lineTo(ex + uy * W, ey - ux * W); g.closePath(); g.strokeStyle = C.paper; g.lineWidth = 4; g.stroke(); g.fillStyle = C.ink; g.fill();
    // handle: on the same line, outside the body
    const m = stage.project(k.q.clone().add(w), {}), R = s.grab || s.hot ? 17 : 14, reach = Math.max(ctx.compact ? 46 : 84, 72 + (Math.hypot(m.x - p.x, m.y - p.y) - l)), kx = clamp(ex + ux * reach, stage.area.x + 22, stage.area.x + stage.area.w - 22), ky = ey + uy * reach, far = stage.project(k.a.clone().addScaledVector(k.e, k.way), {}); s.knob = { x: kx, y: ky, ux, uy, px: Math.max(60, Math.hypot(far.x - p.x, far.y - p.y)) };
    g.strokeStyle = C.ink; g.lineWidth = 1.4; g.setLineDash([3, 4]); g.beginPath(); g.moveTo(ex, ey); g.lineTo(kx - ux * R, ky - uy * R); g.stroke(); g.setLineDash([]);
    const on = s.grab || s.hot; g.fillStyle = on ? C.ink : C.paper; g.lineWidth = 1.75; g.beginPath(); g.arc(kx, ky, R, 0, 7); g.fill(); g.stroke(); g.strokeStyle = on ? C.paper : C.ink; g.lineCap = 'round';
    for (const v of [1, -1]) { const x = kx + ux * v * 8, y = ky + uy * v * 8; g.beginPath(); g.moveTo(kx + ux * v * 2, ky + uy * v * 2); g.lineTo(x, y); g.moveTo(x - ux * v * 4 - uy * 4, y - uy * v * 4 + ux * 4); g.lineTo(x, y); g.lineTo(x - ux * v * 4 + uy * 4, y - uy * v * 4 - ux * 4); g.stroke(); }
    const t = `${Math.round(k.v * 100)}%`, side = ux > .15 ? 1 : ux < -.15 ? -1 : 1; g.font = font(sz, '500'); const tw = g.measureText(t).width + 14, fits = side > 0 ? kx + R + tw < stage.area.x + stage.area.w : kx - R - tw > stage.area.x; g.textAlign = !fits ? 'center' : side > 0 ? 'left' : 'right'; g.textBaseline = 'middle'; const tx = fits ? kx + side * (R + 10) : clamp(kx, stage.area.x + tw / 2, stage.area.x + stage.area.w - tw / 2), ty = clamp(fits ? ky : ky + R + sz * .75, stage.area.y + sz * .6, stage.area.y + stage.area.h - sz * .6); g.lineWidth = 7; g.strokeStyle = C.paper; g.strokeText(t, tx, ty); g.fillStyle = C.red; g.fillText(t, tx, ty); g.textBaseline = 'alphabetic'; g.globalAlpha = 1;
    return !!beat;
  },
  unmount(ctx) {
    const s = ctx.s; ctx.stage.canvas.style.cursor = ''; if (!s) return; restore(ctx); if (s.deep && ctx.stage.cloud) { ctx.stage.cloud.geomOk = false; ctx.stage.cloud.setFrame(ctx.stage.frame, ctx.case.frames.get(ctx.stage.frame)); } for (const g of s.geo.values()) for (const k of 'ABC') g[k]?.dispose();
    for (const t of s.thumbs || []) { t.tex?.dispose(); t.tex?.image?.close?.(); t.body.group.traverse(o => o.material?.dispose()); } s.rt?.dispose();
  },
};

/* ------------------------------------------------------------------ helpers */
function geo(ctx, i) {
  const { s, data: d } = ctx; let g = s.geo.get(i); if (g) { s.geo.delete(i); s.geo.set(i, g); return g; } const r = decode(d, i); g = { A: r.A && geometry(r.A), B: r.B && geometry(r.B), C: r.C && geometry(r.C) }; s.geo.set(i, g);
  if (s.geo.size > 40) for (const [k, o] of s.geo) if (!d.key.includes(d.mesh[k].f) && k !== i) { for (const e of 'ABC') o[e]?.dispose(); s.geo.delete(k); break; } return g;
}
/** the pixels a solid stands for leave the lifted video (class 6 = drawn by nobody, the clean plate shows behind it) */
function hide(ctx, f, i) {
  const { s, data: d, stage, case: kase } = ctx, c = stage.cloud, fg = c.fgTex.image.data, n = kase.size; if (!kase.fg) return; restore(ctx); if (i < 0) return;
  const { W, H } = kase, r = d.roi.slice(i * n, (i + 1) * n), on = cover(ctx, f, i); for (let p = 0; p < n; p++) if (!on[p]) r[p] = 0; s.fg = { c, f };
  for (let v = 0, p = 0; v < H; v++) for (let u = 0; u < W; u++, p++) {
    let k = r[p]; if (!k && fg[p * 2]) k = (u && r[p - 1]) || (u < W - 1 && r[p + 1]) || (v && r[p - W]) || (v < H - 1 && r[p + W]) || (u > 1 && r[p - 2]) || (u < W - 2 && r[p + 2]) || (v > 1 && r[p - 2 * W]) || (v < H - 2 && r[p + 2 * W]);       // and the seam around them
    if (k) fg[p * 2] = 6;
  }
  c.fgTex.needsUpdate = true;
}
/** grid pixels the two solids really cover: a scrap of the body without a solid stays video */
function cover(ctx, f, i) {
  const { case: kase } = ctx, { W, H } = kase, o = new Uint8Array(W * H), g = geo(ctx, i), M = new THREE.Matrix4().fromArray(kase.cam.c2w[f]).invert().elements, c = kase.cam;
  for (const m of [g.A, g.B]) if (m) {
    const p = m.attributes.position.array, I = m.index.array, n = p.length / 3, x = new Float32Array(n), y = new Float32Array(n);
    for (let j = 0; j < n; j++) { const a = p[j * 3], b = p[j * 3 + 1], e = p[j * 3 + 2], z = -(M[2] * a + M[6] * b + M[10] * e + M[14]); x[j] = c.fx * (M[0] * a + M[4] * b + M[8] * e + M[12]) / z + c.cx; y[j] = -c.fy * (M[1] * a + M[5] * b + M[9] * e + M[13]) / z + c.cy; }
    for (let t = 0; t < I.length; t += 3) {
      const a = I[t], b = I[t + 1], e = I[t + 2], x0 = Math.max(0, Math.floor(Math.min(x[a], x[b], x[e]))), x1 = Math.min(W - 1, Math.ceil(Math.max(x[a], x[b], x[e]))), y0 = Math.max(0, Math.floor(Math.min(y[a], y[b], y[e]))), y1 = Math.min(H - 1, Math.ceil(Math.max(y[a], y[b], y[e])));
      if (x1 - x0 < 4 && y1 - y0 < 4) { for (let v = y0; v <= y1; v++) for (let u = x0; u <= x1; u++) o[v * W + u] = 1; continue; }
      const D = (x[b] - x[a]) * (y[e] - y[a]) - (x[e] - x[a]) * (y[b] - y[a]); if (!D) continue; for (let v = y0; v <= y1; v++) for (let u = x0; u <= x1; u++) { const q = ((u - x[a]) * (y[e] - y[a]) - (x[e] - x[a]) * (v - y[a])) / D, w = ((x[b] - x[a]) * (v - y[a]) - (u - x[a]) * (y[b] - y[a])) / D; if (q > -.1 && w > -.1 && q + w < 1.1) o[v * W + u] = 1; }
    }
  }
  return o;
}
function restore(ctx) { const { s, case: kase } = ctx, h = s.fg; if (!h) return; s.fg = null; const n = kase.size * 2, f = h.c.frame; if (f < 0 || !h.c.fgTex?.image) return; h.c.fgTex.image.data.set(kase.fg.subarray(f * n, (f + 1) * n)); h.c.fgTex.needsUpdate = true; }
function ball(g) { const p = g.attributes.position.array, c = V3(), q = V3(); for (let j = 0; j < p.length; j += 3) c.add(q.fromArray(p, j)); c.divideScalar(p.length / 3); const r = []; for (let j = 0; j < p.length; j += 3) r.push(c.distanceTo(q.fromArray(p, j))); r.sort((a, b) => a - b); return { c, r: r[Math.floor(r.length * .8)] }; }
/** centre and size of the two bodies in a frame; the shared volume pulls the centre */
function framing(ctx, f, calm) {
  const { s, stage } = ctx, g = geo(ctx, s.at[f]), P = [], add = (o, all) => { const p = o.attributes.position.array, q = o.attributes.fade?.array; for (let j = 0; j < p.length / 3; j += 5) if (all || q[j] > 120) P.push([p[j * 3], p[j * 3 + 1], p[j * 3 + 2]]); }; add(g.B, true); add(g.A, false);
  const pct = (a, t) => { const x = P.map(p => p[a]).sort((x, y) => x - y); return x[Math.floor(t * (x.length - 1))]; }, c = V3(...[0, 1, 2].map(a => (pct(a, .03) + pct(a, .97)) / 2)); const far = () => P.map(p => c.distanceTo(V3(...p))).sort((a, b) => a - b)[Math.floor(P.length * .95)]; let r = far();
  if (g.C) { const p = g.C.attributes.position.array, m = V3(), q = V3(); for (let j = 0; j < p.length; j += 3) m.add(q.fromArray(p, j)); m.divideScalar(p.length / 3); let rc = 0; for (let j = 0; j < p.length; j += 3) rc = Math.max(rc, m.distanceTo(q.fromArray(p, j))); const t = Math.min(1, rc * 5.5 / r); c.lerp(m, mix(.75, .3, t)); r = Math.min(far(), rc * 5.5); }
  return { c, r, fill: calm ? .3 : .42 };
}
/** the clip's one depth correction of the robot (contact.json `shift`), so that the arm stands where its hand touches */
function near(ctx, f) {
  const k = ctx.case, c = ctx.stage.cloud, d = k.contact?.shift; if (!d || !c?.geomOk || !c.fgTex) return; const Z = c.depthTex.image.data, G = c.fgTex.image.data, L = k.label, o = f * k.size, D = d / (k.cam.invMax - k.cam.invMin) * 4094;
  for (let i = 0; i < k.size; i++) if ((L[o + i] === 1 || G[i * 2] === 1) && k.depth[o + i]) Z[i] = clamp(Math.round(k.depth[o + i] + D), 1, 65000); c.depthTex.needsUpdate = true; ctx.s.deep = true;
}
/** where the pair is and how big, over time, smooth: the camera keeps both bodies in the picture */
async function follow(ctx) {
  const { s, case: kase, data: d } = ctx, N = kase.N, K = []; let t0 = performance.now(); for (let i = 0; i < d.mesh.length; i++) { const f = d.mesh[i].f; if (i % 4 && f !== s.focus && i !== d.mesh.length - 1) continue; K.push([f, f === s.focus ? s.shot : framing(ctx, f, s.calm)]); if (performance.now() - t0 > 12) { await new Promise(r => setTimeout(r)); if (!ctx.alive) return; t0 = performance.now(); } }
  const raw = Array.from({ length: N }, (_, f) => { let a = K[0], b = K[K.length - 1]; for (const k of K) { if (k[0] <= f) a = k; if (k[0] >= f) { b = k; break; } } if (a[0] > f) return b[1]; if (b[0] < f || a === b) return a[1]; const t = (f - a[0]) / (b[0] - a[0]); return { c: a[1].c.clone().lerp(b[1].c, t), r: mix(a[1].r, b[1].r, t) }; });
  s.path = raw.map((_, f) => { const c = V3(); let r = 0, w = 0; for (let g = Math.max(0, f - 7); g <= Math.min(N - 1, f + 7); g++) { const k = Math.exp(-((g - f) ** 2) / 18); c.addScaledVector(raw[g].c, k); r += raw[g].r * k; w += k; } return { c: c.divideScalar(w), r: r / w, fill: s.shot.fill }; });
}
/** the camera leans in while the bodies meet and steps back afterwards; the viewer's own view always wins */
function look(ctx, f) {
  const { s, stage } = ctx, q = s.path?.[f]; if (!q || s.free || !stage.K) return; if (stage.touched && s.seen) { s.free = true; return; }
  const w = smooth(0, 1, s.near[f]), base = s.base ||= (stage.baseTarget || stage.target).clone(), a = stage.area, z = q.r * stage.K.fy / (q.fill * Math.min(a.h, a.w * .9)), zoom = mix(1, clamp(z / stage.home.z, s.calm ? .78 : .44, s.calm ? 1 : 1.7), w), c = base.clone().lerp(q.c, s.calm ? w * .45 : w), o = s.seen;
  if (o && o.c.distanceTo(c) < stage.unit * .004 && Math.abs(o.zoom - zoom) < .006) return; stage.setView({ target: c.toArray(), zoom }, o ? 520 : 700); s.seen = { c, zoom };
}

/* ------------------------------------------------------------------ per rendered frame */
function animate(ctx, now, dt) {
  const { s, stage, beat } = ctx, n = s.now, u = s.body.u; u.uEye.value.copy(stage.camera.position); u.uPulse.value = beat ? Math.sin(beat.phase * Math.PI * 5) ** 2 : 0; u.uLine.value = 1.2 * stage.dpr;
  const p = beat?.phase ?? 0, auto = beat && !ctx.reducedMotion ? p < .22 ? 0 : p < .5 ? ease.inOut((p - .22) / .28) : p < .72 ? 1 : 1 - ease.inOut((p - .72) / .28) : 0, to = s.user ?? auto, gap = to - s.out, lazy = !s.grab && !beat && Math.abs(gap) > .002 && !ctx.reducedMotion; s.out = lazy ? s.out + gap * (1 - Math.exp(-dt / 90)) : to;
  if (n.spike) s.body.pull.copy(n.spike.e).multiplyScalar(s.out * n.spike.way); else s.body.pull.set(0, 0, 0); u.uOut.value = smooth(0, .12, s.out); if (s.body.sum) s.body.sum.visible = !!n.g?.C && s.out > .004;
  const a3 = n.shelf && stage.lens > .15 ? 0 : 1; if (s.a3 !== a3) { s.a3 = a3; stage.style.set(3, { alpha: a3 }); }
  thumbs(ctx); return lazy;
}
function pointer(e, ctx) {
  const { s, stage } = ctx, k = s.knob;
  if (e.type === 'drag' && s.grab) { s.user = clamp(s.grab.v + ((e.x - s.grab.x) * s.grab.ux + (e.y - s.grab.y) * s.grab.uy) / s.grab.px, 0, 1.6); stage.invalidate(); return; }
  if (e.type === 'up' && s.grab) { s.grab = null; if (s.user < .06) s.user = null; stage.invalidate(); return; }
  const hot = !!k && e.type !== 'leave' && Math.hypot(e.x - k.x, e.y - k.y) < 26; if (e.type === 'down' && hot) { s.grab = { ...k, x: e.x, y: e.y, v: s.out }; stage.touched = true; stage.invalidate(); return true; }
  if ((e.type === 'move' || e.type === 'leave') && hot !== s.hot) { s.hot = hot; stage.canvas.style.cursor = hot ? 'grab' : ''; stage.invalidate(); }
}

/* ------------------------------------------------------------------ key frames as small 3D views */
function strip(ctx) {
  const { s, case: kase, panel, timeline, data: d } = ctx, dpr = 2, W = ctx.compact ? 84 : 208, H = ctx.compact ? 60 : 132, ev = kase.meta.metrics?.solidity?.event;
  panel.classList.add('sol'); s.rt = new THREE.WebGLRenderTarget(W * dpr, H * dpr, { samples: 4 }); s.buf = new Uint8Array(W * H * dpr * dpr * 4); s.mini = new THREE.PerspectiveCamera(24, W / H, .01, 100); s.mini.matrixAutoUpdate = false;
  s.thumbs = d.key.filter(f => s.at[f] >= 0).map(f => {
    const b = document.createElement('button'), cv = document.createElement('canvas'), tag = document.createElement('span'), r = d.risk?.[f] || 0; cv.width = W * dpr; cv.height = H * dpr; tag.textContent = `${(f / kase.fps).toFixed(1)}s`; tag.style.setProperty('--c', f === ev ? C.red : C.ink); b.append(cv, tag); b.setAttribute('aria-label', `Frame ${f}`); b.onclick = () => { timeline.pause(); timeline.seek(f); }; b.style.setProperty('--r', r > .02 ? ramp(.35 + .65 * r) : C.calm); b.style.setProperty('--w', `${Math.max(3, r * 100)}%`); panel.append(b);
    const o = body(), scene = new THREE.Scene(), shot = framing(ctx, f, false), t = { f, b, cv, body: o, scene, shot, stale: false }; scene.add(o.group); o.set(geo(ctx, s.at[f])); o.u.uOpen.value = s.calm ? .82 : Math.max(.55, s.open[f]); o.u.uK.value.set(kase.cam.fx, kase.cam.fy, kase.cam.cx, kase.cam.cy); o.u.uGrid.value.set(kase.W, kase.H); o.u.uToCam.value.fromArray(kase.cam.c2w[f]).invert(); o.u.uLine.value = 2;
    kase.frames.decode(f).then(im => { if (!ctx.alive) { im.close(); return; } const x = t.tex = new THREE.Texture(im); x.flipY = false; x.generateMipmaps = false; x.minFilter = x.magFilter = THREE.LinearFilter; x.colorSpace = THREE.NoColorSpace; x.needsUpdate = true; o.u.uFrame.value = x; t.stale = true; ctx.stage.invalidate(); }, () => {});
    return t;
  }); s.turn = 0; mark(ctx, ctx.frame);
}
/** one picture per rendered frame at most, seen from the same side as the stage */
function thumbs(ctx) {
  const { s, stage } = ctx; if (!s.thumbs) return; const p = stage.camera.quaternion; if (!s.q || s.q.angleTo(p) > .02) { s.q = p.clone(); for (const t of s.thumbs) t.stale = true; }
  for (let i = 0; i < s.thumbs.length; i++) {
    const t = s.thumbs[(s.turn + i) % s.thumbs.length]; if (!t.stale || !t.tex) continue; s.turn = (s.turn + i + 1) % s.thumbs.length; t.stale = false;
    const r = stage.renderer, c = s.mini, dist = t.shot.r * .92 / Math.tan(12 * Math.PI / 180), eye = t.shot.c.clone().add(V3(0, 0, dist).applyQuaternion(p)); c.near = dist * .1; c.far = dist * 6; c.updateProjectionMatrix(); c.matrix.compose(eye, p, V3(1, 1, 1)); c.matrixWorldNeedsUpdate = true; c.updateMatrixWorld(true); t.body.u.uEye.value.copy(eye);
    const col = r.getClearColor(new THREE.Color()), al = r.getClearAlpha(); r.setRenderTarget(s.rt); r.setClearColor(new THREE.Color().setRGB(...rgb(C.paper), THREE.LinearSRGBColorSpace), 1); r.clear(); r.render(t.scene, c); r.readRenderTargetPixels(s.rt, 0, 0, s.rt.width, s.rt.height, s.buf); r.setRenderTarget(null); r.setClearColor(col, al);
    const w = s.rt.width, h = s.rt.height, im = new ImageData(w, h); for (let y = 0; y < h; y++) im.data.set(s.buf.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4); for (let j = 3; j < im.data.length; j += 4) im.data[j] = 255; t.cv.getContext('2d').putImageData(im, 0, 0);
    stage.invalidate(); break;
  }
}
function mark(ctx, f) { const { s } = ctx; if (!s.thumbs) return; let best = null; for (const t of s.thumbs) if (Math.abs(t.f - f) <= 3 && (!best || Math.abs(t.f - f) < Math.abs(best.f - f))) best = t; for (const t of s.thumbs) { const on = t === best; if (t.on !== on) { t.on = on; t.b.setAttribute('aria-current', on); } } }
