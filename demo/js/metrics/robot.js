// Robot deformation. Every scored link gets ONE rigid motion T_t in SE(3) (fitted from the video, robot.json).
//   blue body    the link's reference points carried by T_t: where a rigid link would be now
//   blue axes    T_t itself; the ribbon behind it is the path of the same axes over the last frames
//   dots         the tracked points, where the video shows them; ring = the same point under T_t; the thread between them is the error
//   video        the link's own pixels take the error colour
//   inset        the same link with T_t removed: a rigid link stands still inside its blue outline, a deforming one squirms
//   cards        every link of the robot as its own small point cloud, live. The view stays on ONE link: the one that deforms, until the viewer
//                clicks another card (or the link itself on the stage). Nothing else ever changes it; a second click on the card steps back out
// The blue body can be pulled off the arm (drag it, or the button) and springs back; on the beat it does so by itself.
// Everything is derived from (frame, case); the only state is the chosen link and how far the blue body is pulled.
import * as THREE from 'three';
import { ICONS, C, ramp, rampRGB, rgb, rgba, RAMP_GLSL } from '../theme.js';

if (!document.querySelector('link[href$="css/robot.css"]')) document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: new URL('../../css/robot.css', import.meta.url).href }));

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
/** colour of one point: its error, but never more than twice the link's P90, so the worst tenth that the score leaves out does not paint a rigid link red */
const tint = (L, f, r) => heat(Math.min(r, 2 * (L.p90[f] ?? 1)), L.prep.k);
/** residual / link length -> 0..1, the same scale for every case: tracking noise stays calm, .08 (the bar of robot.py) turns amber, .15 is red. A jointed finger has a higher bar */
const heat = (r, k = 1) => { const t = Math.max(0, r * k - .04); return t * t / (t * t + .003); };
const base = L => L.name.replace(/_\d+$/, '');
const soft = L => /finger|thumb/.test(L.name) ? .08 / .18 : 1;
/** dense points that belong to the body at frame f: later views add theirs */
const dense = (L, f) => { let m = L.grow ? L.grow[0][1] : L.m; for (const [t, k] of L.grow || []) if (t <= f) m = k; return m; };
const MAXL = 12, ECHO = 3, TRAIL = 26, INK_BLUE = '#1747b8';

/* ------------------------------------------------------------------ per link, once per case */
/** the fit takes a link's distance from its size on screen; the page draws it at the video's own depth. L.along[f] (robot_depth.py) moves pose and points of frame f along the viewing rays to that depth: a scaling about the camera, so neither the picture nor any relative error changes */
function onDepth(L, kase) {
  if (!L.along) return; const n = L.n;
  for (let f = 0; f < kase.N; f++) {
    const T = L.poses[f], k = L.along[f]; if (!T || !k) continue; const c = kase.cam.c2w[f];
    for (let i = 0; i < 12; i++) if (i % 4 < 3) T[i] *= k; for (let a = 0; a < 3; a++) T[12 + a] = c[12 + a] + (T[12 + a] - c[12 + a]) * k;
    for (let q = f * n * 3, e = q + n * 3; q < e; q++) L.tracks[q] = c[12 + q % 3] + (L.tracks[q] - c[12 + q % 3]) * k;
  }
}
function prepare(L, kase) {
  if (L.prep) return L.prep; onDepth(L, kase); const { n, m, ghost: G, refPts: P } = L, c = [0, 0, 0], q = i => [G[i * 3], G[i * 3 + 1], G[i * 3 + 2]];
  for (let k = 0; k < 3; k++) { const a = Array.from({ length: m }, (_, i) => G[i * 3 + k]).sort((x, y) => x - y); c[k] = a[m >> 1]; }
  // principal axis by power iteration, then a frame that faces the camera of the reference frame
  const S = [0, 0, 0, 0, 0, 0]; for (let i = 0; i < m; i++) { const [x, y, z] = q(i).map((v, k) => v - c[k]); S[0] += x * x; S[1] += x * y; S[2] += x * z; S[3] += y * y; S[4] += y * z; S[5] += z * z; }
  const ax = new THREE.Vector3(1, .7, .2); for (let i = 0; i < 40; i++) ax.set(S[0] * ax.x + S[1] * ax.y + S[2] * ax.z, S[1] * ax.x + S[3] * ax.y + S[4] * ax.z, S[2] * ax.x + S[4] * ax.y + S[5] * ax.z).normalize();
  const cm = kase.cam.c2w[L.ref] || kase.cam.c2w[0], w = new THREE.Vector3(cm[12] - c[0], cm[13] - c[1], cm[14] - c[2]).normalize();
  const up = new THREE.Vector3(cm[4], cm[5], cm[6]); if (Math.abs(ax.dot(w)) > .8) ax.set(cm[0], cm[1], cm[2]);      // a link seen end-on has no long axis on screen
  const e1 = ax.clone().addScaledVector(w, -ax.dot(w)).normalize(); if (e1.x < 0) e1.negate(); const e2 = w.clone().cross(e1).normalize(); if (e2.dot(up) < 0) { e2.negate(); e1.negate(); }
  // spacing of the dense points and normals from neighbours (hash grid)
  let ext = 0; const d2 = []; for (let i = 0; i < m; i++) { const p = q(i); d2.push(Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2])); } d2.sort((a, b) => a - b); ext = d2[m * .97 | 0];
  const cell = ext * 2 / Math.sqrt(m) * 1.6, H = new Map(), key = (a, b, d) => (a + 512) * 1048576 + (b + 512) * 1024 + d + 512, ix = v => Math.floor(v / cell);
  for (let i = 0; i < m; i++) { const p = q(i), k = key(ix(p[0] - c[0]), ix(p[1] - c[1]), ix(p[2] - c[2])); (H.get(k) || H.set(k, []).get(k)).push(i); }
  const near = new Float32Array(m), nor = new Float32Array(m * 3), v = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3();
  for (let i = 0; i < m; i++) {
    const p = q(i), I = [0, 1, 2].map(k => ix(p[k] - c[k])), ns = [];
    for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) for (const j of H.get(key(I[0] + x, I[1] + y, I[2] + z)) || []) if (j !== i) ns.push([j, Math.hypot(G[j * 3] - p[0], G[j * 3 + 1] - p[1], G[j * 3 + 2] - p[2])]);
    ns.sort((s, t) => s[1] - t[1]); near[i] = ns[2]?.[1] ?? cell; v.set(0, 0, 0);
    for (let k = 0; k + 1 < Math.min(ns.length, 10); k++) { a.set(...q(ns[k][0])).sub(b.set(...p)); b.set(...q(ns[k + 1][0])).sub(new THREE.Vector3(...p)); a.cross(b); if (a.dot(w) < 0) a.negate(); if (a.lengthSq() > 1e-16) v.add(a.normalize()); }
    if (v.lengthSq() < 1e-6) v.copy(w); v.normalize().toArray(nor, i * 3);
  }
  const step = near.slice().sort()[m * .8 | 0];
  // tracked points spread evenly (farthest first), and the links dense point -> nearest tracks for the inset
  const order = [], dist = new Float32Array(n).fill(Infinity); let at = 0;
  for (let k = 0; k < Math.min(n, 170); k++) { order.push(at); let far = -1, fi = 0; for (let i = 0; i < n; i++) { const d = Math.hypot(P[i * 3] - P[at * 3], P[i * 3 + 1] - P[at * 3 + 1], P[i * 3 + 2] - P[at * 3 + 2]); if (d < dist[i]) dist[i] = d; if (dist[i] > far) { far = dist[i]; fi = i; } } at = fi; }
  const K = 8, knn = new Uint16Array(m * K), kw = new Float32Array(m * K), s2 = (ext * .09) ** 2;
  for (let i = 0; i < m; i++) {
    const p = q(i), best = []; for (let j = 0; j < n; j++) { const d = (P[j * 3] - p[0]) ** 2 + (P[j * 3 + 1] - p[1]) ** 2 + (P[j * 3 + 2] - p[2]) ** 2; if (best.length < K || d < best[best.length - 1][1]) { let k = best.length; while (k && best[k - 1][1] > d) k--; best.splice(k, 0, [j, d]); if (best.length > K) best.pop(); } }
    best.forEach(([j, d], k) => { knn[i * K + k] = j; kw[i * K + k] = 1 / (d + s2); });
  }
  const lum = new Float32Array(m); for (let i = 0; i < m; i++) lum[i] = (L.ghostRGB[i * 3] * .3 + L.ghostRGB[i * 3 + 1] * .59 + L.ghostRGB[i * 3 + 2] * .11) / 255;
  let tall = []; for (let i = 0; i < m; i++) { const p = q(i); tall.push(Math.abs((p[0] - c[0]) * e2.x + (p[1] - c[1]) * e2.y + (p[2] - c[2]) * e2.z)); } tall = tall.sort((a, b) => a - b)[m * .98 | 0];
  return L.prep = { tall, c: new THREE.Vector3(...c), e1, e2, e3: w, ext, step, nor, lum, order, K, knn, kw, k: soft(L), hot: L.p90.map(r => r == null ? null : heat(r, soft(L))), box: null };
}
/** the hottest link at f: [heat, index] */
function worst(d, f) { let v = -1, k = -1; d.links.forEach((L, i) => { const r = L.p90[f]; if (r == null) return; const h = heat(r, soft(L)); if (h > v) { v = h; k = i; } }); return [v < 0 ? null : v, k]; }
/** the stop frame of robot.py and the link that breaks there. null = no break: show the link the curve speaks about if one stays warm, else the one that travels the most */
function eventOf(kase) {
  const d = kase.robot, e = kase.meta.metrics?.robot?.event; if (Number.isFinite(e)) { const i = d.links.findIndex(L => L.name === d.link); return { frame: e, link: i < 0 ? Math.max(0, worst(d, e)[1]) : i }; }
  let best = 0, top = 5; d.links.forEach((L, i) => { const c = L.p90.filter(r => r != null && heat(r, soft(L)) >= .35).length; if (c > top) { top = c; best = i; } }); if (top > 5) return { frame: -1, link: best };
  top = -1; d.links.forEach((L, i) => { if (/finger|thumb/.test(L.name)) return; let len = 0, last = null; for (let f = 0; f < kase.N; f++) if (L.T(f, M0)) { V.set(L.ghost[0], L.ghost[1], L.ghost[2]).applyMatrix4(M0); if (last) len += Math.min(last.distanceTo(V), L.length * .2); last = (last || new THREE.Vector3()).copy(V); } if (len > top) { top = len; best = i; } });
  return { frame: -1, link: best };
}

/* ------------------------------------------------------------------ blue bodies: ids into a buffer, then outline + fill on screen */
const BODY_VERT = /* glsl */`
precision highp float; uniform mat4 viewMatrix, projectionMatrix, uT; uniform float uStep, uPx; in vec3 position, normal; in float lum; out float vS; out float vL;
void main(){ vec4 w = uT * vec4(position, 1.), e = viewMatrix * w; vec3 n = normalize(mat3(viewMatrix) * mat3(uT) * normal);
  vS = .5 + .5 * dot(n, normalize(vec3(-.45, .7, .62))); vL = lum; gl_Position = projectionMatrix * e; gl_PointSize = clamp(uStep * uPx / max(1e-6, -e.z), 2., 90.); }`;
const BODY_FRAG = /* glsl */`
precision highp float; uniform float uId; in float vS; in float vL; out vec4 o;
void main(){ vec2 d = gl_PointCoord - .5; if (dot(d,d) > .25) discard; o = vec4(uId / 255., vS, vL, 1.); }`;
const VEIL_FRAG = /* glsl */`
precision highp float; uniform sampler2D uTex; uniform vec2 uRes; uniform float uW; uniform float uFill[${MAXL + ECHO + 1}]; uniform float uLine[${MAXL + ECHO + 1}]; uniform vec3 uBlue, uDeep; out vec4 o;
int idAt(vec2 p){ return int(texture(uTex, p / uRes).r * 255. + .5); }
void main(){
  vec2 p = gl_FragCoord.xy; vec4 t = texture(uTex, p / uRes); int c = int(t.r * 255. + .5), k = c; float hit = 0.;
  for (int i = 0; i < 16; i++) { float a = float(i) * .3927; for (int r = 1; r <= 2; r++) { int q = idAt(p + vec2(cos(a), sin(a)) * uW * float(r) * .5); if (q != c) { hit += 1.; if (c == 0) k = q; } } }
  float edge = smoothstep(1., 9., hit) * uLine[k], fill = c > 0 ? uFill[c] : 0.;
  vec3 body = mix(uDeep, mix(uBlue, vec3(1.), .55), clamp((t.g - .45) * 1.7 + (t.b - .45) * .55, 0., 1.));
  if (c > ${MAXL}) body = uBlue;
  float a = max(edge, fill); if (a < .004) discard; o = vec4(mix(body, uBlue, edge), a);
}`;
const SKIN_VERT = /* glsl */`
precision highp float; uniform mat4 viewMatrix, projectionMatrix; uniform float uStep, uPx; in vec3 position; in float heat; out float vH;
void main(){ vec4 e = viewMatrix * vec4(position, 1.); vH = heat; gl_Position = heat < .1 ? vec4(9.) : projectionMatrix * e; gl_PointSize = clamp(uStep * uPx / max(1e-6, -e.z), 2., 60.); }`;
const SKIN_FRAG = /* glsl */`
precision highp float; uniform float uPulse; in float vH; out vec4 o; ${RAMP_GLSL}
void main(){ vec2 d = gl_PointCoord - .5; float r = dot(d, d) * 4.; if (r > 1.) discard; o = vec4(ramp(vH), smoothstep(.1, .6, vH) * (.22 + .2 * uPulse) * (1. - r * r)); }`;
const FULL_VERT = `precision highp float; in vec3 position; void main(){ gl_Position = vec4(position.xy, 0., 1.); }`;
const RIB_VERT = `precision highp float; uniform mat4 viewMatrix, projectionMatrix; in vec3 position; in float age; out float vA; void main(){ vA = age; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`;
const RIB_FRAG = `precision highp float; uniform vec3 uBlue; uniform float uO; in float vA; out vec4 o; void main(){ o = vec4(uBlue, vA * vA * uO); }`;
const raw = (vertexShader, fragmentShader, uniforms, o = {}) => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader, fragmentShader, uniforms, ...o });

/* ------------------------------------------------------------------ module */
/** the viewer's own link, kept while they look at the other metrics of the same case */
let kept = null;
const M0 = new THREE.Matrix4(), V = new THREE.Vector3(), W = new THREE.Vector3();
const PULL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="11" width="10" height="10" rx="1.500" stroke-dasharray="2 2.600"/><rect x="11" y="3" width="10" height="10" rx="1.500" fill="currentColor" fill-opacity=".28"/></svg>';

export default {
  id: 'robot', label: 'Robot', icon: ICONS.robot,
  view: { lens: 1, yaw: -.3, pitch: .14 },
  legend: [
    { mark: `<svg viewBox="0 0 34 18"><rect x="3" y="2" width="28" height="14" rx="4" fill="${C.rigid}" fill-opacity=".25" stroke="${C.rigid}" stroke-width="2"/></svg>`, label: 'rigid' },
    { mark: `<svg viewBox="0 0 34 18"><g stroke="${C.rigid}" stroke-width="2.400" stroke-linecap="round" fill="none"><path d="M13 12V2M13 12h13M13 12l-8 5"/></g></svg>`, label: 'motion' },
    { mark: `<svg viewBox="0 0 34 18"><path d="M6 9 27 6v6z" fill="${C.red}"/><circle cx="6" cy="9" r="3.500" fill="none" stroke="${C.rigid}" stroke-width="1.800"/><circle cx="28" cy="9" r="4.500" fill="${C.red}"/></svg>`, label: 'gap' },
    { mark: 'ramp', label: 'error' }],

  curve(kase) {
    const d = kase.robot, ev = eventOf(kase);
    return { values: Array.from({ length: kase.N }, (_, f) => worst(d, f)[0]), events: ev.frame < 0 ? [] : [{ frame: ev.frame, kind: 'bend', label: 'bends' }] };
  },

  mount(ctx) {
    const { stage, group, data, case: kase, panel } = ctx, links = data.links.slice(0, MAXL); for (const L of links) prepare(L, kase);
    const ev = eventOf(kase), s = ctx.s = { links, sel: Math.min(ev.link, links.length - 1), ev, pull: 0, vel: 0, hold: false, off: new THREE.Vector3(), hover: -1, spin: [0, 0], M: links.map(() => new THREE.Matrix4()), on: links.map(() => false) };
    stage.style.set(0, { dim: .3 }, 500);

    // one entry per link; a link lost and found again has several bodies (name, name_2, ...): follow[u][f] = the body that stands for link u at frame f
    s.groups = [...new Set(links.map(base))].map(name => links.map((L, i) => i).filter(i => base(links[i]) === name)); s.follow = s.groups.map(G => follow(links, G, ev.link, kase.N));
    s.home = Math.max(0, s.groups.findIndex(G => G.includes(s.sel))); s.group = kept?.id === kase.id && s.groups[kept.group] ? kept.group : s.home; if (links.length) s.sel = s.follow[s.group][ctx.frame];
    // buffer of link ids
    s.bodies = new THREE.Scene(); s.rt = new THREE.WebGLRenderTarget(4, 4, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
    s.pts = links.map((L, i) => {
      const p = L.prep, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(L.ghost, 3)); g.setAttribute('normal', new THREE.BufferAttribute(p.nor, 3)); g.setAttribute('lum', new THREE.BufferAttribute(p.lum, 1));
      const o = new THREE.Points(g, raw(BODY_VERT, BODY_FRAG, { uT: { value: new THREE.Matrix4() }, uStep: { value: p.step * 2.6 }, uPx: { value: 1 }, uId: { value: i + 1 } })); o.frustumCulled = false; s.bodies.add(o); return o;
    });
    // the same body a moment ago: up to ECHO copies along the path, under everything else
    s.echo = Array.from({ length: ECHO }, (_, e) => { const o = new THREE.Points(s.pts[0]?.geometry, raw(BODY_VERT, BODY_FRAG, { uT: { value: new THREE.Matrix4() }, uStep: { value: .01 }, uPx: { value: 1 }, uId: { value: MAXL + 1 + e } }, { depthTest: false, depthWrite: false })); o.frustumCulled = false; o.renderOrder = -ECHO + e; o.visible = false; if (s.pts.length) s.bodies.add(o); return o; });
    const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    s.veil = new THREE.Mesh(tri, raw(FULL_VERT, VEIL_FRAG, { uTex: { value: s.rt.texture }, uRes: { value: new THREE.Vector2(1, 1) }, uW: { value: 3 }, uFill: { value: Array(MAXL + ECHO + 1).fill(0) }, uLine: { value: Array(MAXL + ECHO + 1).fill(0) }, uBlue: { value: new THREE.Vector3(...rgb(C.rigid)) }, uDeep: { value: new THREE.Vector3(...rgb(INK_BLUE)) } }, { transparent: true, depthTest: false, depthWrite: false }));
    s.veil.frustumCulled = false; s.veil.renderOrder = 50;
    // the link as the video has it: its dense points moved by their tracks, lit in the error colour (a black robot shows no tint of its own)
    s.skin = new THREE.Points(new THREE.BufferGeometry(), raw(SKIN_VERT, SKIN_FRAG, { uStep: { value: .01 }, uPx: { value: 1 }, uPulse: { value: 0 } }, { transparent: true, depthTest: false, depthWrite: false }));
    const sk = Math.max(1, ...links.map(L => L.m)); s.skin.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(sk * 3), 3)); s.skin.geometry.setAttribute('heat', new THREE.BufferAttribute(new Float32Array(sk), 1)); s.skin.frustumCulled = false; s.skin.renderOrder = 42; group.add(s.skin);
    // ribbon swept by the link's long axis under T
    const rg = new THREE.BufferGeometry(), idx = []; for (let i = 0; i < TRAIL; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3);
    rg.setAttribute('position', new THREE.BufferAttribute(new Float32Array((TRAIL + 1) * 6), 3)); rg.setAttribute('age', new THREE.BufferAttribute(new Float32Array((TRAIL + 1) * 2), 1)); rg.setIndex(idx);
    s.ribbon = new THREE.Mesh(rg, raw(RIB_VERT, RIB_FRAG, { uBlue: { value: new THREE.Vector3(...rgb(C.rigid)) }, uO: { value: .3 } }, { transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide })); s.ribbon.frustumCulled = false; s.ribbon.renderOrder = 45;
    group.add(s.ribbon, s.veil);
    stage.onRender((now, dt) => physics(ctx, dt) || undefined); stage.onRender(() => bodies(ctx));

    // inset
    panel.classList.add('robp'); if (ctx.compact) stage.setView({ py: .16 }, 0);
    panel.innerHTML = `<div class="rob"><div class="cell"><canvas class="pin"></canvas></div><div class="row"><button class="pull" aria-label="Pull apart" aria-pressed="false">${PULL}</button><div class="num"></div></div><div class="links"></div></div>`;
    s.pin = panel.querySelector('.pin'); s.num = panel.querySelector('.num'); s.btn = panel.querySelector('.pull'); s.btn.onclick = () => hold(ctx, !s.hold);
    let d0 = null; s.pin.onpointerdown = e => { s.pin.setPointerCapture(e.pointerId); d0 = [e.clientX, e.clientY, ...s.spin]; }; s.pin.onpointermove = e => { if (d0) { s.spin = [clamp(d0[2] + (e.clientX - d0[0]) * .009, -1.2, 1.2), clamp(d0[3] + (e.clientY - d0[1]) * .009, -1.2, 1.2)]; pinned(ctx); } }; s.pin.onpointerup = () => { d0 = null; }; s.pin.onpointercancel = () => { if (d0) { s.spin = [d0[2], d0[3]]; pinned(ctx); } d0 = null; };
    s.pin.ondblclick = () => { s.spin = [0, 0]; pinned(ctx); };
    s.keys = s.groups.map((G, u) => { const b = document.createElement('button'), at = () => s.follow[u][ctx.frame]; b.title = base(links[G[0]]).replaceAll('_', ' '); b.setAttribute('aria-label', b.title); b.innerHTML = '<canvas class="sil"></canvas><canvas class="bar"></canvas>'; b.onclick = () => choose(ctx, u); b.onpointerenter = () => { s.hover = at(); stage.invalidate(); }; b.onpointerleave = () => { s.hover = -1; stage.invalidate(); }; panel.querySelector('.links').append(b);
      const c = b.lastChild; c.width = kase.N; c.height = 1; const g = c.getContext('2d'); for (let f = 0; f < kase.N; f++) { const v = Math.max(-1, ...G.map(i => links[i].prep.hot[f] ?? -1)); g.fillStyle = v < 0 ? C.line : ramp(v); g.fillRect(f, 0, 1, 1); } return b; });
    if (!links.length) { panel.replaceChildren(); return; }
    const U = s.groups.length; panel.querySelector('.links').style.setProperty('--cols', U > 4 ? 3 : 2); if (U < 2) panel.querySelector('.links').style.display = 'none';
    s.ro = new ResizeObserver(() => { pinned(ctx); keys(ctx); }); s.ro.observe(s.pin); mark(ctx); lines(ctx);

    // pick a link on the stage; pull the selected blue body with the mouse
    stage.onPointer(e => {
      if (e.type === 'leave') { s.hover = -1; stage.canvas.style.cursor = ''; stage.invalidate(); return; }
      if (e.type === 'move') { const h = pick(ctx, e.x, e.y); if (h !== s.hover) { s.hover = h; stage.canvas.style.cursor = h < 0 ? '' : h === s.sel ? 'move' : 'pointer'; stage.invalidate(); } return; }
      if (e.type === 'tap') { const h = pick(ctx, e.x, e.y); if (h >= 0) choose(ctx, s.groups.findIndex(G => G.includes(h)), true); return; }
      if (e.type === 'down') { if (e.event.button || e.event.shiftKey || pick(ctx, e.x, e.y) !== s.sel || e.event.pointerType === 'touch') return; s.grab = { x: e.x, y: e.y, base: s.off.clone().multiplyScalar(s.pull), moved: false }; return true; }
      if (e.type === 'drag' && s.grab) {
        const dx = e.x - s.grab.x, dy = e.y - s.grab.y; if (Math.abs(dx) + Math.abs(dy) > 3) s.grab.moved = true; const L = links[s.sel], k = 1 / stage.pxPerUnit(V.copy(L.prep.c).applyMatrix4(s.M[s.sel])), m = stage.camera.matrixWorld.elements;
        s.off.set(m[0] * dx - m[4] * dy, m[1] * dx - m[5] * dy, m[2] * dx - m[6] * dy).multiplyScalar(k).add(s.grab.base); s.pull = 1; s.vel = 0; stage.invalidate(); return;
      }
      if (e.type === 'up' && s.grab) { const was = s.grab; s.grab = null; if (!was.moved && s.hold) hold(ctx, false); else if (was.moved) { s.hold = false; s.btn.setAttribute('aria-pressed', false); } stage.invalidate(); }
    });
  },

  update(f, ctx) {
    const { s, stage } = ctx; if (!s) return; if (s.links.length) s.sel = s.follow[s.group][f]; if (stage.fitted && !s.framed) { s.framed = true; frame(ctx, 900); } else if (s.framed && s.links[s.sel]) { const t = aim(ctx, f); if (stage.targetAnim) stage.targetAnim.to = t; else stage.target.copy(t); }
    s.links.forEach((L, i) => { s.on[i] = !!L.T(f, s.M[i]); });
    // heat on the video's own pixels, from locally averaged residuals
    const live = s.links.map((L, i) => i).filter(i => s.on[i]), A = [], per = Math.floor(64 / Math.max(1, live.length)); let R = 0;
    for (const i of live) { const L = s.links[i], o = L.prep.order, n = L.n; for (let k = 0, got = 0; k < o.length && got < per; k++) { const j = o[k], q = f * n + j; if (!L.vis[q]) continue; if (L.vis[q] === 2) continue; got++; A.push(L.tracks[q * 3], L.tracks[q * 3 + 1], L.tracks[q * 3 + 2], tint(L, f, local(L, f, j))); } R += L.prep.ext; }
    stage.style.heat(A.length ? A : null, live.length ? R / live.length * .85 / Math.sqrt(per / 4) : 1, { labels: [1] });
    shifted(ctx, f); warp(ctx, f); ribbon(ctx, f); pinned(ctx); keys(ctx);
  },

  draw(g, ctx) {
    const { s, stage, frame: f, beat } = ctx; if (!s) return; const a = {}, b = {}, big = ctx.compact ? .8 : stage.h > 1200 ? 1.5 : 1, pulse = beat && !ctx.reducedMotion ? Math.sin(clamp((beat.phase - .5) * 2, 0, 1) * Math.PI * 2 * 1.5) ** 2 : 0;
    s.skin.material.uniforms.uPulse.value = pulse;
    s.links.forEach((L, i) => {
      if (!s.on[i]) return; const main = i === s.sel; if (!main) return; const p = L.prep, n = L.n, M = s.M[i], O = p.order, count = Math.min(O.length, ctx.compact ? 45 : 90), away = s.pull, items = [];
      for (let k = 0; k < n; k++) {
        const j = k < O.length ? O[k] : k, q = f * n + j, kind = L.vis[q]; if (!kind || (k >= O.length && kind < 2) || (k >= count && kind < 2)) continue; if (k >= O.length && p.order.includes(j)) continue; const r = L.residual[q], h = tint(L, f, r); if (r !== r) continue;
        V.set(L.refPts[j * 3], L.refPts[j * 3 + 1], L.refPts[j * 3 + 2]).applyMatrix4(M); if (away) V.addScaledVector(s.off, away); stage.project(V, a); stage.project(W.set(L.tracks[q * 3], L.tracks[q * 3 + 1], L.tracks[q * 3 + 2]), b); if (a.ok && b.ok) items.push([h, a.x, a.y, b.x, b.y, kind]);
      }
      items.sort((x, y) => x[0] - y[0]); const w = (main ? 1 : .6) * big, blue = rgba(C.rigid, main ? .85 : .5);
      for (const [h, x0, y0, x1, y1] of items) {
        const l = Math.hypot(x1 - x0, y1 - y0) || 1, r = (1 + 2.6 * h + 1.6 * pulse * h) * w, nx = -(y1 - y0) / l * r, ny = (x1 - x0) / l * r;
        g.fillStyle = Math.abs(away) > .03 && h < .35 ? rgba(C.rigid, .28) : ramp(h); g.globalAlpha = main ? .5 + .45 * h : .35 + .5 * h;
        g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 + nx, y1 + ny); g.lineTo(x1 - nx, y1 - ny); g.fill();
      }
      g.globalAlpha = 1; if (main) { g.strokeStyle = blue; g.lineWidth = 1.3 * big; for (const [h, x, y] of items) { if (h < .15) continue; g.beginPath(); g.arc(x, y, 2.4 * w, 0, 7); g.stroke(); } }
      for (const [h, , , x, y, kind] of items) { if (kind === 2) continue; const r = (1.3 + 2.4 * h + 1.6 * pulse * h) * w; g.beginPath(); g.arc(x, y, r + (.7 + .5 * h) * w, 0, 7); g.fillStyle = 'rgba(255,255,255,.9)'; g.fill(); g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = h < .12 ? C.robot : ramp(h); g.fill(); }
      axes(g, ctx, i, main ? 1 : .55, big);
    });
    return !!beat;
  },

  unmount(ctx) { const s = ctx.s; if (!s) return; if (s.shifted !== undefined) { ctx.stage.cloud.geomOk = false; ctx.stage.cloud.setFrame(ctx.frame, null); } for (const o of [s.skin, ...s.echo]) o.material.dispose(); s.skin.geometry.dispose(); s.ro?.disconnect(); s.rt.dispose(); for (const p of s.pts) { p.geometry.dispose(); p.material.dispose(); } ctx.stage.canvas.style.cursor = ''; },
};

/* ------------------------------------------------------------------ parts */
/** residual of a tracked point averaged with its visible neighbours on the link */
function local(L, f, j) {
  const p = L.prep, P = L.refPts; p.near ||= new Map(); let nb = p.near.get(j);
  if (!nb) { nb = Array.from({ length: L.n }, (_, i) => [i, (P[i * 3] - P[j * 3]) ** 2 + (P[i * 3 + 1] - P[j * 3 + 1]) ** 2 + (P[i * 3 + 2] - P[j * 3 + 2]) ** 2]).sort((a, b) => a[1] - b[1]).slice(0, 6).map(a => a[0]); p.near.set(j, nb); }
  let s = 0, c = 0; for (const i of nb) { const r = L.residual[f * L.n + i]; if (r === r && L.vis[f * L.n + i]) { s += r; c++; } } return c ? s / c : 0;
}

/** the body that stands for one link (G = its bodies) at every frame: the event's own body whenever it is tracked, else the one already shown, else the nearest in time */
function follow(Ls, G, lead, N) {
  const out = new Int8Array(N); let last = -1;
  for (let f = 0; f < N; f++) {
    let i = G.includes(lead) && Ls[lead].has(f) ? lead : last >= 0 && Ls[last].has(f) ? last : G.find(i => Ls[i].has(f));
    if (i === undefined) { i = last >= 0 ? last : G[0]; for (let d = 1; d < N; d++) { const j = G.find(j => Ls[j].has(f - d) || Ls[j].has(f + d)); if (j !== undefined) { i = j; break; } } } out[f] = last = i;
  }
  return out;
}
/** where the view looks at frame f: near the shown link's smoothed path. A function of f alone, so scrubbing and playing agree */
function aim(ctx, f) {
  const { s } = ctx, N = ctx.case.N; if (!s.path || s.pathOf !== s.group) {
    s.pathOf = s.group; const P = s.path = new Float32Array(N * 3), at = []; let last = null; for (let t = 0; t < N; t++) { const L = s.links[s.follow[s.group][t]]; if (L.T(t, M0)) last = L.prep.c.clone().applyMatrix4(M0); at.push(last); } const first = at.find(Boolean) || s.base; for (let t = 0; t < N; t++) at[t] ||= first;
    for (let t = 0; t < N; t++) { let w = 0; for (let d = -14; d <= 14; d++) { const k = Math.exp(-d * d / 90), q = at[clamp(t + d, 0, N - 1)]; w += k; P[t * 3] += q.x * k; P[t * 3 + 1] += q.y * k; P[t * 3 + 2] += q.z * k; } for (let k = 0; k < 3; k++) P[t * 3 + k] /= w; }
  }
  const t = new THREE.Vector3().fromArray(s.path, f * 3); if (s.close) return t.lerp(s.base, .08); t.sub(s.base).multiplyScalar(.5).clampLength(0, ctx.stage.unit * .2); return t.add(s.base);
}
function frame(ctx, ms) {
  const { s, stage } = ctx, L = s.links[s.sel]; if (!L) return; s.base ||= (stage.baseTarget || stage.target).clone();
  const zoom = s.close ? clamp(L.prep.ext * 5 / stage.unit, .55, .85) : clamp(L.prep.ext * 6 / stage.unit, .85, .95); stage.defaultView = { ...stage.defaultView, zoom }; stage.setView({ zoom, ...(ctx.compact ? { py: .16 } : {}), target: aim(ctx, ctx.frame).toArray() }, ms);
}
/** the viewer's choice, the only way to another link: come close and stay there. The same card again = step back; `stay` (a click on the link itself) never steps back */
function choose(ctx, u, stay) {
  const { s, stage, timeline } = ctx, N = ctx.case.N, f = ctx.frame; if (!s.groups[u]) return; const same = u === s.group; s.close = !(same && s.close && !stay); s.framed = true;
  if (!same) { s.group = u; kept = { id: ctx.case.id, group: u }; if (s.hold) hold(ctx, false); s.pull = s.vel = 0; s.spin = [0, 0]; s.sel = s.follow[u][f]; mark(ctx); lines(ctx); }
  const has = t => t >= 0 && t < N && s.groups[u].some(i => s.links[i].has(t)); let to = f;                          // not in the picture now: go where it is
  if (!has(f)) { if (timeline.playing) { while (to < N && !has(to)) to++; if (to === N) for (to = 0; to < N && !has(to);) to++; } else { let d = 1; while (d < N && !has(f + d) && !has(f - d)) d++; to = has(f + d) ? f + d : f - d; } if (!has(to)) to = f; }
  frame(ctx, 700); if (to !== f) timeline.seek(to); else { warp(ctx, f); ribbon(ctx, f); pinned(ctx); keys(ctx); } stage.invalidate();
}
function mark(ctx) { const { s } = ctx; s.keys.forEach((b, u) => b.setAttribute('aria-pressed', u === s.group)); }
/** the time bar tells the story of the chosen link: its own error, and the stop only where it is this link that breaks. The line under the word Robot stays the whole robot */
function lines(ctx) {
  const { s, case: kase } = ctx, G = s.groups[s.group], values = Array.from({ length: kase.N }, (_, f) => s.links[s.follow[s.group][f]].prep.hot[f] ?? null);
  ctx.timeline.setCurve({ values, events: s.ev.frame >= 0 && G.includes(s.ev.link) ? [{ frame: s.ev.frame, kind: 'bend', label: 'bends' }] : [] }, kase.meta.metrics?.robot?.human || null);
}
/** where the blue body goes when it is taken off the arm: across its own axis, up on the screen */
function aside(ctx) {
  const { s, stage } = ctx, L = s.links[s.sel], m = stage.camera.matrixWorld.elements, p = L.prep, R = new THREE.Vector3(m[0], m[1], m[2]), U = new THREE.Vector3(m[4], m[5], m[6]);
  V.copy(p.e1).transformDirection(s.M[s.sel]); let x = -V.dot(U), y = V.dot(R); const l = Math.hypot(x, y) || 1; x /= l; y /= l; if (y < -.05 || (Math.abs(y) <= .05 && x < 0)) { x = -x; y = -y; }
  return s.off.copy(R).multiplyScalar(x).addScaledVector(U, y + .15).setLength(p.ext * 1.15);
}
function hold(ctx, on) { const { s, stage } = ctx; if (!s.links[s.sel]) return; s.hold = on; s.btn.setAttribute('aria-pressed', on); if (on) aside(ctx); stage.invalidate(); }
/** spring of the blue body; on the beat it lifts off and drops back into place */
function physics(ctx, dt) {
  const { s, beat } = ctx; if (s.grab) return true;
  if (beat && !s.hold && !ctx.reducedMotion) { if (s.beat !== beat.frame) { s.beat = beat.frame; s.auto = s.ev.link === s.sel; if (s.auto) aside(ctx); } if (s.auto) { const t = beat.phase; s.pull = t < .3 ? 1 - (1 - t / .3) ** 3 : t < .52 ? 1 - smooth(.3, .52, t) : 0; s.vel = 0; return true; } } else if (!beat) s.beat = null;
  const to = s.hold ? 1 : 0; if (Math.abs(s.pull - to) < .002 && Math.abs(s.vel) < .01) { s.pull = to; s.vel = 0; return false; }
  if (ctx.reducedMotion) { s.pull = to; return true; }
  for (let t = Math.min(dt, 50) / 1000, h; t > 0; t -= h) { h = Math.min(t, .008); s.vel += ((to - s.pull) * 190 - s.vel * 17) * h; s.pull += s.vel * h; } return true;
}
function bodies(ctx) {
  const { s, stage } = ctx, R = stage.renderer, w = stage.overlay.width, h = stage.overlay.height, u = s.veil.material.uniforms, f = ctx.frame; if (s.rt.width !== w || s.rt.height !== h) s.rt.setSize(w, h);
  s.links.forEach((L, i) => {
    const o = s.pts[i], main = i === s.sel, x = o.material.uniforms; o.visible = s.on[i]; if (!s.on[i]) return; x.uT.value.copy(s.M[i]); if (main && s.pull) { const e = x.uT.value.elements; e[12] += s.off.x * s.pull; e[13] += s.off.y * s.pull; e[14] += s.off.z * s.pull; }
    x.uPx.value = s.skin.material.uniforms.uPx.value = stage.K.fy * stage.dpr; const away = main ? clamp(Math.abs(s.pull), 0, 1) : 0;
    o.geometry.setDrawRange(0, dense(L, f)); u.uFill.value[i + 1] = main ? .3 + .6 * away : i === s.hover ? .16 : 0; u.uLine.value[i + 1] = i === s.hover ? .8 : main ? 1 : 0;
  });
  // echoes: evenly spread over the trail, only where the body has clearly moved on
  const L = s.links[s.sel], seen = L && s.on[s.sel] ? echoes(L, f, s.t0 ?? f, s.M[s.sel]) : []; s.echo.forEach((o, e) => { const t = seen[e]; o.visible = t !== undefined; if (!o.visible) return; const x = o.material.uniforms; o.geometry = s.pts[s.sel].geometry; L.T(t, x.uT.value); x.uStep.value = L.prep.step * 2.6; x.uPx.value = stage.K.fy * stage.dpr; const a = (e + 1 + ECHO - seen.length) / ECHO; u.uFill.value[MAXL + 1 + e] = .03 + .07 * a; u.uLine.value[MAXL + 1 + e] = .16 + .3 * a; });
  u.uRes.value.set(w, h); u.uW.value = stage.dpr * (ctx.compact ? 1.5 : 2.2); const old = R.getRenderTarget(), col = R.getClearColor(new THREE.Color()), al = R.getClearAlpha();
  R.setRenderTarget(s.rt); R.setClearColor(0, 0); R.clear(); R.render(s.bodies, stage.camera); R.setRenderTarget(old); R.setClearColor(col, al);
}
/** first frame of the trail: at most TRAIL frames and about three link lengths of path, so a fast arm does not wrap the scene */
function tail(L, f) { const p = L.prep; let t = f, len = 0; W.copy(p.c).applyMatrix4(L.T(f, M0) || M0); const q = new THREE.Vector3(); while (t > 0 && f - t < TRAIL && L.T(t - 1, M0)) { q.copy(p.c).applyMatrix4(M0); len += q.distanceTo(W); W.copy(q); t--; if (len > p.ext * 4) break; } return t; }
/** frames of the echoes, oldest first */
function echoes(L, f, t0, M) {
  const p = L.prep, out = [], q = new THREE.Vector3(), last = p.c.clone().applyMatrix4(M); let len = 0; const at = [];
  for (let t = f - 1; t >= t0; t--) if (L.T(t, M0)) { q.copy(p.c).applyMatrix4(M0); len += q.distanceTo(last); last.copy(q); at.push([t, len]); }
  const gap = Math.max(p.ext * .55, len / (ECHO + .2)); for (const [t, d] of at) if (d >= gap * (out.length + 1) && out.length < ECHO) out.unshift(t); return out;
}
/** the arm of some clips lies too close to the camera for the free view; data.shift is one constant per clip on its 1/z, already part of T and tracks */
function shifted(ctx, f) {
  const { s, stage, data, case: kase } = ctx, c = stage.cloud; if (!data.shift || !c?.geomOk || s.shifted === f) return; s.shifted = f;
  const Z = c.depthTex.image.data, L = c.labelTex.image.data, G = c.fgTex?.image.data, D = data.shift / (kase.cam.invMax - kase.cam.invMin) * 4094, k = kase.depth.subarray(f * kase.size, (f + 1) * kase.size);
  for (let i = 0; i < kase.size; i++) if ((L[i] === 1 || (G && G[i * 2] === 1)) && k[i]) Z[i] = clamp(Math.round(k[i] + D), 1, 65000); c.depthTex.needsUpdate = true;
}
/** how far every tracked point is from where the rigid link (matrix elements e) puts it, in the link's own frame */
function offsets(L, f, e, D) {
  const n = L.n, k2 = 1 / (e[0] * e[0] + e[1] * e[1] + e[2] * e[2]); if (!D || D.length < n * 3) D = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const x = L.refPts[i * 3], y = L.refPts[i * 3 + 1], z = L.refPts[i * 3 + 2], o = (f * n + i) * 3, a = L.tracks[o] - (e[0] * x + e[4] * y + e[8] * z + e[12]), b = L.tracks[o + 1] - (e[1] * x + e[5] * y + e[9] * z + e[13]), d = L.tracks[o + 2] - (e[2] * x + e[6] * y + e[10] * z + e[14]); D[i * 3] = (e[0] * a + e[1] * b + e[2] * d) * k2; D[i * 3 + 1] = (e[4] * a + e[5] * b + e[6] * d) * k2; D[i * 3 + 2] = (e[8] * a + e[9] * b + e[10] * d) * k2; }
  return D;
}
/** dense point i moved by the tracked points around it -> B[o..o+3] = x, y, z, colour; colour -1 = gone in the video, -2 = not seen now (x, y, z = the rigid place) */
function bend(L, f, D, i, B, o) {
  const p = L.prep, n = L.n, G = L.ghost; let sx = 0, sy = 0, sz = 0, sw = 0, gone = 0;
  for (let q = 0; q < p.K; q++) { const j = p.knn[i * p.K + q], v = L.vis[f * n + j], a = p.kw[i * p.K + q]; if (!v) continue; if (v === 2) { gone += a; continue; } sx += D[j * 3] * a; sy += D[j * 3 + 1] * a; sz += D[j * 3 + 2] * a; sw += a; }
  const ok = sw && gone <= sw; if (ok) { sx /= sw; sy /= sw; sz /= sw; } else sx = sy = sz = 0;
  B[o] = G[i * 3] + sx; B[o + 1] = G[i * 3 + 1] + sy; B[o + 2] = G[i * 3 + 2] + sz; B[o + 3] = ok ? tint(L, f, Math.hypot(sx, sy, sz) / L.length) : gone > sw ? -1 : -2;
}
/** the selected link as the video has it, in its own frame: every dense point takes the offset of the tracked points around it. Points that are gone in the video stay out */
function warp(ctx, f) {
  const { s } = ctx, L = s.links[s.sel]; s.skin.visible = !!L && s.on[s.sel]; s.bent = null; if (!s.skin.visible) return;
  const p = L.prep, m = dense(L, f), e = s.M[s.sel].elements, P = s.skin.geometry.attributes.position.array, H = s.skin.geometry.attributes.heat.array, B = s.bent = new Float32Array(m * 4); s.D = offsets(L, f, e, s.D);
  for (let i = 0; i < m; i++) {
    bend(L, f, s.D, i, B, i * 4); const h = B[i * 4 + 3], x = B[i * 4], y = B[i * 4 + 1], z = B[i * 4 + 2]; H[i] = Math.max(0, h); if (h < 0) { P[i * 3] = P[i * 3 + 1] = P[i * 3 + 2] = 0; continue; }
    P[i * 3] = e[0] * x + e[4] * y + e[8] * z + e[12]; P[i * 3 + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; P[i * 3 + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
  }
  const g = s.skin.geometry; g.setDrawRange(0, m); g.attributes.position.needsUpdate = g.attributes.heat.needsUpdate = true; s.skin.material.uniforms.uStep.value = p.step * 3.4;
}
function ribbon(ctx, f) {
  const { s } = ctx, L = s.links[s.sel], P = s.ribbon.geometry.attributes.position.array, A = s.ribbon.geometry.attributes.age.array; s.ribbon.visible = !!L && s.on[s.sel]; if (!s.ribbon.visible) return; const p = L.prep, half = p.ext * .42; s.t0 = tail(L, f); const span = Math.max(1, f - s.t0); let last = null;
  for (let i = 0; i <= TRAIL; i++) { const t = f - i, ok = t >= s.t0 && L.T(t, M0); if (ok) { V.copy(p.c).applyMatrix4(M0); W.copy(p.e1).transformDirection(M0).multiplyScalar(half); last = [V.x - W.x, V.y - W.y, V.z - W.z, V.x + W.x, V.y + W.y, V.z + W.z]; } P.set(last || [0, 0, 0, 0, 0, 0], i * 6); A[i * 2] = A[i * 2 + 1] = Math.max(0, 1 - i / span); }
  s.ribbon.geometry.attributes.position.needsUpdate = s.ribbon.geometry.attributes.age.needsUpdate = true;
}
function arrows(g, o, arms, alpha, lw, casing) {
  g.globalAlpha = alpha; g.lineCap = g.lineJoin = 'round';
  for (const a of arms.sort((a, b) => b.z - a.z)) {
    const l = Math.hypot(a.x - o.x, a.y - o.y); if (l < 2) continue; const ux = (a.x - o.x) / l, uy = (a.y - o.y) / l, hd = casing ? Math.min(l * .45, lw * 3.4) : 0, bx = a.x - ux * hd, by = a.y - uy * hd, col = [INK_BLUE, C.rigid, '#7fa9ff'][a.n];
    const path = () => { g.beginPath(); g.moveTo(o.x, o.y); g.lineTo(bx, by); g.stroke(); if (hd) { g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(bx - uy * hd * .55, by + ux * hd * .55); g.lineTo(bx + uy * hd * .55, by - ux * hd * .55); g.closePath(); } };
    if (casing) { g.strokeStyle = g.fillStyle = '#fff'; g.lineWidth = lw + 2.6; path(); g.lineWidth = 2.6; g.stroke(); } g.strokeStyle = g.fillStyle = col; g.lineWidth = lw; path(); if (hd) g.fill();
  }
  if (casing) { g.beginPath(); g.arc(o.x, o.y, lw * 1.15 + 1.3, 0, 7); g.fillStyle = '#fff'; g.fill(); g.beginPath(); g.arc(o.x, o.y, lw * 1.15, 0, 7); g.fillStyle = INK_BLUE; g.fill(); } g.globalAlpha = 1;
}
/** the frame of T_t, its path, and smaller copies of the frame along the path */
function axes(g, ctx, i, k, big) {
  const { s, stage, frame: f } = ctx, L = s.links[i], p = L.prep, main = i === s.sel, E = [p.e1, p.e2, p.e3], shift = main ? s.pull : 0;
  const triad = (M, size, alpha, lw, casing) => { V.copy(p.c).applyMatrix4(M); if (shift && casing) V.addScaledVector(s.off, shift); const o = { ...stage.project(V) }; arrows(g, o, E.map((e, n) => ({ ...stage.project(W.copy(e).transformDirection(M).multiplyScalar(size).add(V)), n })), alpha, lw, casing); };
  if (main) {
    const t0 = s.t0 ?? f, span = Math.max(1, f - t0); let prev = null;
    for (let t = t0; t <= f; t++) { if (!L.T(t, M0)) { prev = null; continue; } const q = { ...stage.project(V.copy(p.c).applyMatrix4(M0)) }; if (prev) { const a = 1 - (f - t) / span; g.strokeStyle = rgba(C.rigid, .1 + .8 * a); g.lineWidth = (.8 + 1.8 * a) * big; g.beginPath(); g.moveTo(prev.x, prev.y); g.lineTo(q.x, q.y); g.stroke(); } prev = q; }
    const gap = Math.max(3, Math.round(span / 4)); for (let t = f - gap; t > t0; t -= gap) if (L.T(t, M0) && V.copy(p.c).applyMatrix4(M0).distanceTo(W.copy(p.c).applyMatrix4(s.M[i])) > p.ext * .3) triad(M0, p.ext * .3, .25 + .6 * (1 - (f - t) / span), 1.8 * big, false);
  }
  triad(s.M[i], p.ext * (main ? .62 : .5), main ? 1 : .8, (main ? 3 : 1.8) * big, true);
}

/** height left for the inset above the cards */
function room(ctx) { if (ctx.compact) return 1e4; const { panel, s } = ctx, top = parseFloat(getComputedStyle(panel).maxHeight), rest = s.btn.offsetHeight + panel.querySelector('.links').offsetHeight + 47; return top > 0 ? Math.max(70, top - rest) : 1e4; }
/** the selected link in its own frame: T_t taken out, so only deformation is left to move */
function pinned(ctx) {
  const { s, frame: f } = ctx, cv = s.pin, w = cv.clientWidth; if (!w) return; const L = s.links[s.sel], dpr = Math.min(devicePixelRatio || 1, 2), h = Math.round(L ? Math.min(clamp(L.prep.tall / L.prep.ext * w * .36 * 2 + w * .16, w * .42, w * .86), room(ctx)) : w * .6); if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.style.height = h + 'px'; }
  const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h); if (!L) return; const p = L.prep, k = Math.min(w * .36 / p.ext, h * .46 / p.tall), [ya, pi] = s.spin;
  const x1 = p.e1.clone().multiplyScalar(Math.cos(ya)).addScaledVector(p.e3, Math.sin(ya)), z1 = p.e3.clone().multiplyScalar(Math.cos(ya)).addScaledVector(p.e1, -Math.sin(ya)), y1 = p.e2.clone().multiplyScalar(Math.cos(pi)).addScaledVector(z1, Math.sin(pi)); z1.multiplyScalar(Math.cos(pi)).addScaledVector(p.e2, -Math.sin(pi));
  const X = (x, y, z) => w / 2 + (x * x1.x + y * x1.y + z * x1.z) * k, Y = (x, y, z) => h * .5 - (x * y1.x + y * y1.y + z * y1.z) * k, c = p.c, r = Math.max(1.4, p.step * k * 1.05);
  // blue outline: the reference shape, standing still
  const pad = 2.2, G = L.ghost, m = dense(L, f), blob = (rad, col) => { g.fillStyle = col; g.beginPath(); for (let i = 0; i < m; i++) { const a = G[i * 3] - c.x, b = G[i * 3 + 1] - c.y, d = G[i * 3 + 2] - c.z, x = X(a, b, d), y = Y(a, b, d); g.moveTo(x + rad, y); g.arc(x, y, rad, 0, 6.3); } g.fill('nonzero'); };
  blob(r + pad, C.rigid); blob(r, '#dfe7f8');
  s.num.textContent = L.p90[f] == null ? '' : L.p90[f].toFixed(2); if (!s.on[s.sel]) return;
  // the link as the video has it (warp), in the link's frame
  const n = L.n, D = s.D, W4 = s.bent, ok = i => L.vis[f * n + i], B = []; if (!W4) return;
  for (let i = 0; i < m; i++) { if (W4[i * 4 + 3] === -1) continue; if (W4[i * 4 + 3] === -2) { const a = G[i * 3] - c.x, b = G[i * 3 + 1] - c.y, d = G[i * 3 + 2] - c.z; B.push([a * z1.x + b * z1.y + d * z1.z - 1e3, X(a, b, d), Y(a, b, d), -1, i]); continue; } const a = W4[i * 4] - c.x, b = W4[i * 4 + 1] - c.y, d = W4[i * 4 + 2] - c.z; B.push([a * z1.x + b * z1.y + d * z1.z, X(a, b, d), Y(a, b, d), W4[i * 4 + 3], i]); }
  B.sort((a, b) => a[0] - b[0]); for (const [, x, y, q, i] of B) { if (q < 0) { const R = L.ghostRGB; g.fillStyle = `rgb(${[223, 231, 248].map((v, a) => (v * .6 + R[i * 3 + a] * .4) | 0)})`; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill(); continue; } const t = rampRGB(q), mx = smooth(.08, .5, q) * .85, lu = .62 + .55 * p.lum[i], R = L.ghostRGB; g.fillStyle = `rgb(${[0, 1, 2].map(v => (R[i * 3 + v] * (1 - mx) + t[v] * 255 * lu * mx) | 0)})`; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill(); }
  // the biggest gaps once more as threads
  for (const j of p.order.slice(0, 60)) { if (!ok(j)) continue; const q = tint(L, f, L.residual[f * n + j]); if (q < .2) continue; const a = L.refPts[j * 3] - c.x, b = L.refPts[j * 3 + 1] - c.y, d = L.refPts[j * 3 + 2] - c.z, x = X(a, b, d), y = Y(a, b, d), u = X(a + D[j * 3], b + D[j * 3 + 1], d + D[j * 3 + 2]), v = Y(a + D[j * 3], b + D[j * 3 + 1], d + D[j * 3 + 2]); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(u, v); g.stroke(); g.strokeStyle = ramp(q); g.lineWidth = 1.6; g.stroke(); g.fillStyle = ramp(q); g.beginPath(); g.arc(u, v, 2.6, 0, 7); g.fill(); }
  // the same blue axes as on the arm, standing still
  arrows(g, { x: w / 2, y: h / 2 }, [p.e1, p.e2, p.e3].map((e, n) => ({ x: X(e.x * p.ext * .34, e.y * p.ext * .34, e.z * p.ext * .34), y: Y(e.x * p.ext * .34, e.y * p.ext * .34, e.z * p.ext * .34), z: -e.dot(z1), n })), 1, 2, true);
}
/** one small point cloud per link, held still like the inset: its own colours, the error on top; the chosen one inside the blue outline. Faded = not in the picture now */
const DOTS = [3000, 1100], Q4 = new Float32Array(4);
function keys(ctx) {
  const { s, frame: f } = ctx, dpr = Math.min(devicePixelRatio || 1, 2); s.groups.forEach((_, u) => {
    const i = s.follow[u][f], L = s.links[i], cv = s.keys[u].firstChild, w = cv.clientWidth, h = cv.clientHeight, main = u === s.group, on = s.on[i]; if (!w) return; const p = L.prep, m = dense(L, f), W1 = Math.round(w * dpr), H1 = Math.round(h * dpr); if (cv.width !== W1 || cv.height !== H1) { cv.width = W1; cv.height = H1; }
    const k = Math.min(w * .43 / p.ext, h * .43 / Math.max(p.tall, p.ext * .5)), X = (a, b, d) => w / 2 + (a * p.e1.x + b * p.e1.y + d * p.e1.z) * k, Y = (a, b, d) => h / 2 - (a * p.e2.x + b * p.e2.y + d * p.e2.z) * k, G = L.ghost, c = p.c, C0 = L.ghostRGB, by = Math.max(1, Math.ceil(m / DOTS[+(s.groups.length > 4)]));
    if (p.card?.key !== `${w},${h},${m}`) {                                                                            // outline, and an even share of the points, far ones first
      const r = Math.max(1, p.step * k * 1.3), o = new Path2D(), z = j => G[j * 3] * p.e3.x + G[j * 3 + 1] * p.e3.y + G[j * 3 + 2] * p.e3.z; for (let j = 0; j < m; j += 2) { const a = G[j * 3] - c.x, b = G[j * 3 + 1] - c.y, d = G[j * 3 + 2] - c.z, x = X(a, b, d), y = Y(a, b, d); o.moveTo(x + r, y); o.arc(x, y, r, 0, 6.3); }
      p.card = { key: `${w},${h},${m}`, o, at: Array.from({ length: Math.floor(m / by) }, (_, j) => j * by).sort((a, b) => z(a) - z(b)) };
    }
    const g = cv.getContext('2d'), q = p.card, r = Math.max(1.5, p.step * k * Math.sqrt(by) * 2); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h); g.lineJoin = 'round'; g.lineWidth = main ? 4.4 : 2; g.strokeStyle = main ? C.rigid : C.faint; g.globalAlpha = on || main ? 1 : .6; g.stroke(q.o); g.globalAlpha = 1; g.fillStyle = main ? '#dfe7f8' : C.line; g.fill(q.o, 'nonzero');
    if (on) q.D = offsets(L, f, s.M[i].elements, q.D); else g.globalAlpha = .22;
    for (const j of q.at) {
      if (on) { bend(L, f, q.D, j, Q4, 0); if (Q4[3] === -1) continue; } else { Q4[0] = G[j * 3]; Q4[1] = G[j * 3 + 1]; Q4[2] = G[j * 3 + 2]; Q4[3] = 0; }
      const a = Q4[0] - c.x, b = Q4[1] - c.y, d = Q4[2] - c.z, e = Math.max(0, Q4[3]), mx = smooth(.08, .5, e) * .9, lu = .62 + .55 * p.lum[j]; let R = C0[j * 3], S = C0[j * 3 + 1], T = C0[j * 3 + 2];
      if (mx) { const t = rampRGB(e); R += (t[0] * 255 * lu - R) * mx; S += (t[1] * 255 * lu - S) * mx; T += (t[2] * 255 * lu - T) * mx; } g.fillStyle = `rgb(${R | 0},${S | 0},${T | 0})`; g.fillRect(X(a, b, d) - r / 2, Y(a, b, d) - r / 2, r, r);
    } g.globalAlpha = 1;
  });
}
/** link whose blue body lies under a css point, the nearest to the viewer; -1 = none */
function pick(ctx, x, y) {
  const { s, stage } = ctx, o = {}; let hit = -1, z = Infinity;
  s.links.forEach((L, i) => { if (!s.on[i]) return; const p = L.prep, e = s.M[i], r = Math.max(9, stage.pxPerUnit(V.copy(p.c).applyMatrix4(e)) * p.step * 2), away = i === s.sel ? s.pull : 0;
    for (let j = 0, m = dense(L, ctx.frame); j < m; j += 3) { V.set(L.ghost[j * 3], L.ghost[j * 3 + 1], L.ghost[j * 3 + 2]).applyMatrix4(e); if (away) V.addScaledVector(s.off, away); stage.project(V, o); if (o.ok && Math.abs(o.x - x) < r && Math.abs(o.y - y) < r && o.z < z) { z = o.z; hit = i; } } });
  return hit;
}
