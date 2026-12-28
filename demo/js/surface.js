// What the stage draws. Three layers, all from the video itself:
//   Cloud   the moving things of the current frame (robot, objects, ...), lifted by their depth, cut out along smooth class borders
//   Plate   the still scene: one closed surface. Where it is uncovered it carries the CURRENT frame's own pixels; under robot and object it
//           shows what other frames saw there. A second surface behind it closes the gaps that open when the view turns.
// Without plate.json (dev fixture) the Cloud draws every pixel.
import * as THREE from 'three';
import { RAMP_GLSL, C, rgb } from './theme.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
export const LABELS = 5, TOP = LABELS - 1, ALL = [0, 1, 2, 3, 4], ANCHORS = 64;

/* ------------------------------------------------------------------ shaders */
const HEAD = /* glsl */`
precision highp float; precision highp int; precision highp usampler2D; precision highp sampler2D;`;
const COMMON = /* glsl */`${HEAD}
uniform sampler2D uFrame; uniform sampler2D uPatch;
uniform float uDim[${LABELS}]; uniform vec4 uTint[${LABELS}]; uniform float uAlpha[${LABELS}];
uniform vec3 uPaper; uniform float uHeatGain; uniform float uGray;
uniform mat3 uPatchH; uniform vec4 uPatchOpt; uniform vec2 uPatchGrid; uniform vec2 uSrc;
${RAMP_GLSL}
vec3 dress(vec3 c, vec2 uv, int L, float heat){
  float y = dot(c, vec3(.299,.587,.114));
  c = mix(c, vec3(y), uGray);
  if (heat > 0.) { vec3 r = ramp(heat); c = mix(c, r * (.45 + .75 * y), smoothstep(.04,.45,heat) * .9 * uHeatGain); }
  if (uPatchOpt.x > 0. && ((int(uPatchOpt.y) >> L) & 1) == 1) {
    vec3 h = uPatchH * vec3(uv * uSrc, 1.); vec2 q = h.xy / h.z;
    if (q.x > 0. && q.y > 0. && q.x < 1. && q.y < 1.) {
      vec2 p = textureLod(uPatch, q, 0.).rg;
      if (p.g > .5) {
        vec2 e = abs(fract(q * uPatchGrid) - .5); float line = smoothstep(.42,.5,max(e.x,e.y)) * uPatchOpt.z;
        vec3 r = ramp(p.r) * (.4 + .8 * y);
        c = mix(c, r, uPatchOpt.x * (.25 + .7 * smoothstep(.05,.5,p.r))); c = mix(c, vec3(1.), line * .28 * uPatchOpt.x);
      }
    }
  }
  vec4 t = uTint[L]; c = mix(c, t.rgb * (.35 + .85 * y), t.a);
  float d = uDim[L]; return mix(c, mix(vec3(y), uPaper, .72), d);
}`;
const HEAT = /* glsl */`
uniform int uAnchors; uniform vec4 uAnchor[${ANCHORS}]; uniform float uAnchorR; uniform int uAnchorMask;
float heatAt(vec3 w, int L){ if (uAnchors == 0 || ((uAnchorMask >> L) & 1) == 0) return 0.; float s = 0., h = 0.;
  for (int i = 0; i < uAnchors; i++) { vec3 d = w - uAnchor[i].xyz; float k = exp(-dot(d,d) / (uAnchorR * uAnchorR)); s += k; h += k * uAnchor[i].w; }
  return s > 1e-4 ? h / s * smoothstep(0., .6, s) : 0.; }`;
const INV = `float invAt(ivec2 p){ uint q = texelFetch(uDepth, p, 0).r; return q == 0u ? 0. : uInv.x + float(q - 1u) / 4094. * (uInv.y - uInv.x); }`;

// one instance = one grid cell with something moving in it; 12 vertices = the near surface in the cell and, where there is a step, the far one.
// The border between them runs where the signed distances of the four corners cross zero: smooth at any zoom, no smear across the step.
const CLOUD_VERT = /* glsl */`${HEAD}
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in float aCell;
uniform usampler2D uDepth, uFg; uniform ivec2 uGrid; uniform vec4 uK; uniform vec2 uInv; uniform int uOnly; uniform vec2 uFold;
out vec2 vUv, vC; out vec3 vW; out float vHeat; flat out int vL, vOther; flat out vec4 vS; flat out float vIn;
${HEAT} ${INV}
float level(ivec2 p, float mid, float h){ float s = 0.; for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { float v = clamp((invAt(clamp(p + ivec2(i,j), ivec2(0), uGrid - 1)) - mid) / h, -1., 1.); s += v * float((2 - abs(i)) * (2 - abs(j))); } return s / 16. + .001; }
const ivec2 Q[4] = ivec2[4](ivec2(0,0), ivec2(1,0), ivec2(0,1), ivec2(1,1)); const int T[6] = int[6](0,1,3,0,3,2);
void main(){
  int cell = int(aCell + .5), far = gl_VertexID / 6, k = T[gl_VertexID % 6]; ivec2 g = ivec2(cell % uGrid.x, cell / uGrid.x);
  int c[4]; float d[4], w[4]; bool m[4]; bool cut = false; int A = 0; float top = 0., lo = 1e9;
  for (int i = 0; i < 4; i++) { ivec2 p = min(g + Q[i], uGrid - 1); uvec2 f = texelFetch(uFg, p, 0).rg; w[i] = invAt(p); c[i] = w[i] > 0. ? int(f.r) : 0; d[i] = float(f.g & 127u) / 16.;
    if (i == 0) cut = (f.g >> 7) == 1u; if (c[i] > 0 && w[i] > top) { top = w[i]; A = c[i]; } if (w[i] > 0.) lo = min(lo, w[i]); }
  bool same = c[0] == c[1] && c[1] == c[2] && c[2] == c[3], others = false; int n = 0; float sum = 0., best = 0.; int cls = A; vec4 s = vec4(9.); vIn = 0.;
  float mid = .5 * (top + lo); if (top - lo > .09 * top) cut = true; if (!same) { float l2 = top; for (int i = 0; i < 4; i++) { if (c[i] == A) l2 = min(l2, w[i]); else if (c[i] != 0) others = true; } cut = top - l2 > .09 * top; mid = .5 * (top + l2); }
  if (same && A >= 2 && A <= 4 && top - lo < .5 * top) cut = false;   // one solid object: its own steps are faces, not gaps
  for (int i = 0; i < 4; i++) {
    bool near = !cut || w[i] >= mid;
    if (same) { m[i] = far == 0 ? near : !near; if (cut) s[i] = far == 0 ? level(g + Q[i], mid, top - mid) : -level(g + Q[i], mid, top - mid); }
    else if (far == 0 || !others) { m[i] = c[i] == A && (far == 0 ? near : !near); s[i] = c[i] == A ? (m[i] ? d[i] : -.3) : -d[i]; }
    else { m[i] = c[i] != A && c[i] != 0; s[i] = m[i] ? d[i] : -d[i]; }
    if (c[i] == 0) vIn = .22; if (m[i]) { n++; sum += w[i]; if (w[i] > best) { best = w[i]; cls = c[i]; } }
  }
  vL = cls == 5 ? 0 : cls; vOther = cls == 5 ? 1 : 0;
  if (n == 0 || A == 0 || ((uOnly >> vL) & 1) == 0) { gl_Position = vec4(2., 2., 2., 1.); return; }
  float iv = m[k] ? w[k] : sum / float(n), z = 1. / iv, zf = 1. / mix(iv, uFold.y, uFold.x); vec2 q = vec2(g + Q[k]);
  vec3 ray = vec3((q.x - uK.z) / uK.x, -(q.y - uK.w) / uK.y, -1.); vW = (modelMatrix * vec4(ray * z, 1.)).xyz; vS = s; vC = vec2(Q[k]); vUv = (q + .5) / vec2(uGrid); vHeat = heatAt(vW, vL);
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(ray * zf, 1.);
}`;
const CLOUD_FRAG = /* glsl */`${COMMON}
in vec2 vUv, vC; in vec3 vW; in float vHeat; flat in int vL, vOther; flat in vec4 vS; flat in float vIn;
uniform int uGlass; uniform float uGhost; uniform sampler2D uPlateTex; uniform vec4 uPlateMap; uniform int uMatte;
out vec4 o;
void main(){
  float a = uAlpha[vL]; if (a < .004 || (uGlass == 1 ? a > .996 : a <= .996)) discard;
  float s = mix(mix(vS.x, vS.y, vC.x), mix(vS.z, vS.w, vC.x), vC.y) - vIn, cov = clamp(s / max(fwidth(s), 1e-4) + .5, 0., 1.);
  vec3 c = textureLod(uFrame, vUv, 0.).rgb;
  if (vOther == 1 && uMatte == 1) { vec3 e = c - textureLod(uPlateTex, vUv * uPlateMap.xy + uPlateMap.zw, 0.).rgb; cov *= smoothstep(.10, .20, length(e)); }   // thin things: only what differs from the empty scene
  if (cov < .02) discard;
  c = dress(c, vUv, vL, vHeat); o = vec4(c, uGlass == 1 ? a * uGhost * cov : uGhost * cov);
}`;

const PLATE_VERT = /* glsl */`${HEAD}
uniform mat4 modelMatrix, viewMatrix, projectionMatrix, uToCam; uniform vec4 uK; uniform vec2 uFold, uInv; uniform int uDeep; uniform usampler2D uFg, uDepth; uniform ivec2 uGrid;
in vec3 position; in vec2 aG; in float aS; out vec2 vG; out vec3 vW, vLive; out float vS, vHeat;
${HEAT} ${INV}
void main(){
  vec3 pos = position; vec3 c0 = (uToCam * modelMatrix * vec4(pos, 1.)).xyz; float z0 = max(-c0.z, 1e-4); ivec2 g0 = ivec2(floor(vec2(uK.x * c0.x / z0 + uK.z, -uK.y * c0.y / z0 + uK.w) + .5));
  float live = 1e9; for (int i = 0; i < 9; i++) { ivec2 p = g0 + ivec2(i % 3 - 1, i / 3 - 1) * 2; if (p.x < 0 || p.y < 0 || p.x >= uGrid.x || p.y >= uGrid.y) continue; uint k = texelFetch(uFg, p, 0).r; if (k > 0u && k < 5u) { float v = invAt(p); if (v > 0.) live = min(live, v); } }
  if (live < 1e8 && 1. / z0 > live * .985) pos *= 1. / (z0 * live * .975);   // never in front of what stands before it in this frame
  vec4 w = modelMatrix * vec4(pos, 1.); vW = w.xyz; vG = aG; vS = aS; vec3 c = (uToCam * w).xyz; float z = max(-c.z, 1e-4); vLive = vec3(uK.x * c.x + uK.z * z, -uK.y * c.y + uK.w * z, z);
  float iv = -1. / pos.z, k = iv / mix(iv, uFold.y * (uDeep == 1 ? .99 : .995), uFold.x); vHeat = uDeep == 1 ? 0. : heatAt(vW, 3); gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(pos * k, 1.);
}`;
const PLATE_FRAG = /* glsl */`${COMMON}
in vec2 vG; in vec3 vW, vLive; in float vS, vHeat; uniform sampler2D uPlateTex, uFix; uniform usampler2D uFg, uDepth, uBits; uniform ivec2 uGrid; uniform vec2 uInv; uniform vec4 uPlateSize; uniform int uDeep, uGlass, uMoving;
uniform float uFade; uniform vec3 uFadeC; uniform vec2 uFadeR; uniform float uPale, uEdge; out vec4 o;
${INV}
float side(ivec2 p){ uvec2 f = texelFetch(uFg, clamp(p, ivec2(0), uGrid - 1), 0).rg; float d = float(f.g & 127u) / 16.; return f.r == 0u ? d : -d; }
float bit(ivec2 p, int k){ uint b = texelFetch(uBits, clamp(p, ivec2(0), ivec2(uPlateSize.xy) - 1), 0).r; return k == 3 ? ((b & 7u) == 3u ? 1. : 0.) : float((b >> 4) & 1u); }
#define BIL(F, g) mix(mix(F(ivec2(g)), F(ivec2(g) + ivec2(1,0)), fract(g.x)), mix(F(ivec2(g) + ivec2(0,1)), F(ivec2(g) + ivec2(1,1)), fract(g.x)), fract(g.y))
float three(ivec2 p){ return bit(p, 3); } float seen(ivec2 p){ return bit(p, 4); }
void main(){
  float cov = clamp(vS / max(fwidth(vS), 1e-4) + .5, 0., 1.); if (cov < .02) discard;
  int L = uDeep == 0 && BIL(three, vG) > .5 ? 3 : 0; float a = uAlpha[L]; if (a < .004 || (uGlass == 1 ? a > .996 : a <= .996)) discard;
  vec2 pad = uPlateSize.zw, e = min(vG, uPlateSize.xy - 1. - vG) / pad; float f = 1. - smoothstep(.0, uEdge, min(e.x, e.y));
  f = max(f, smoothstep(uFadeR.x, uFadeR.y, distance(vW, uFadeC))) * uFade; if (f > .995) discard;
  vec3 c = textureLod(uPlateTex, (vG + .5) / uPlateSize.xy, 0.).rgb; vec2 g = vLive.xy / vLive.z, uv = (g + .5) / vec2(uGrid), G = vec2(uGrid);
  c += (textureLod(uFix, uv, 0.).rgb - 128. / 255.) * (1. - smoothstep(0., .04, max(max(-uv.x, uv.x - 1.), max(-uv.y, uv.y - 1.))));
  if (uDeep == 0) {
    c = mix(c, uPaper, (1. - BIL(seen, vG)) * uPale);
    if (g.x > -.5 && g.y > -.5 && g.x < G.x - .5 && g.y < G.y - .5) {
      vec2 b = min(g + .5, G - .5 - g); vec2 h = clamp(g, vec2(0.), G - 1.001); float vis = smoothstep(0., 9., min(b.x, b.y)) * smoothstep(1.1, 2.7, BIL(side, h));
      if (uMoving == 1) vis *= 1. - smoothstep(.05, .12, invAt(ivec2(h + .5)) * vLive.z - 1.);
      c = mix(c, textureLod(uFrame, uv, 0.).rgb, vis);
    }
  }
  c = mix(dress(clamp(c, 0., 1.), uv, L, L == 3 ? vHeat : 0.), uPaper, f); o = vec4(c, uGlass == 1 ? a * cov : cov);
}`;

const PLANE_VERT = /* glsl */`
precision highp float; uniform vec4 uRect; in vec2 position; out vec2 vUv;
void main(){ vUv = position; gl_Position = vec4(mix(uRect.x,uRect.z,position.x), mix(uRect.y,uRect.w,position.y), .99999, 1.); }`;
const PLANE_FRAG = /* glsl */`${COMMON}
in vec2 vUv; uniform usampler2D uLabel; uniform ivec2 uGrid; uniform float uShow; out vec4 o;
void main(){ int L = int(texelFetch(uLabel, clamp(ivec2(vUv * vec2(uGrid)), ivec2(0), uGrid - 1), 0).r); if (L > ${TOP}) L = 0;
  vec3 c = dress(texture(uFrame, vUv).rgb, vUv, L, 0.); o = vec4(mix(uPaper, c, uAlpha[L]), uShow); }`;

/* ------------------------------------------------------------------ textures, materials */
const intTex = (data, w, h, kind) => {
  const t = new THREE.DataTexture(data, w, h, kind === 'rg8' ? THREE.RGIntegerFormat : THREE.RedIntegerFormat, kind === 'r16' ? THREE.UnsignedShortType : THREE.UnsignedByteType);
  t.internalFormat = { r16: 'R16UI', r8: 'R8UI', rg8: 'RG8UI' }[kind]; t.unpackAlignment = kind === 'r8' ? 1 : 2; t.needsUpdate = true; return t;
};
const imageTex = img => {
  const t = new THREE.Texture(img); t.flipY = false; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.LinearFilter;
  t.colorSpace = THREE.NoColorSpace; t.premultiplyAlpha = false; t.needsUpdate = !!img; return t;
};
/** solid = anti-aliased cut-out without sorting (alpha to coverage), the canvas stays opaque; glass = blended */
const material = (vertexShader, fragmentShader, uniforms, glass) => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader, fragmentShader, uniforms: { ...uniforms, uGlass: { value: glass } }, side: THREE.DoubleSide, depthWrite: !glass,
  ...(glass ? { transparent: true } : { alphaToCoverage: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.ZeroFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor }) });
const solidLook = (m, on) => { m.blending = on ? THREE.CustomBlending : THREE.NormalBlending; m.alphaToCoverage = on; m.transparent = !on; m.needsUpdate = true; };

function styleUniforms() {
  return {
    uDim: { value: ALL.map(() => 0) }, uTint: { value: Array.from({ length: LABELS }, () => new THREE.Vector4(0, 0, 0, 0)) }, uAlpha: { value: ALL.map(() => 1) },
    uHeatGain: { value: 1 }, uGray: { value: 0 }, uPaper: { value: new THREE.Vector3(...rgb(C.paper)) },
    uPatch: { value: null }, uPatchH: { value: new THREE.Matrix3() }, uPatchOpt: { value: new THREE.Vector4(0, 4, 1, 0) }, uPatchGrid: { value: new THREE.Vector2(1, 1) },
    uAnchors: { value: 0 }, uAnchor: { value: Array.from({ length: ANCHORS }, () => new THREE.Vector4()) }, uAnchorR: { value: 1 }, uAnchorMask: { value: 2 },
  };
}

/** Per-label look of a cloud. Labels: 0 background, 1 robot, 2 object, 3 second object, 4 an object that appears from nowhere. */
export class Style {
  constructor(stage) { this.stage = stage; this.u = styleUniforms(); this.anim = new Map(); }
  /** set(label|[labels], {dim 0..1, tint: css|null, tintAmount 0..1, alpha 0..1}, ms = 0): alpha < 1 turns the label to glass, 0 hides it */
  set(labels, look, ms = 0) {
    for (const L of [].concat(labels)) {
      const from = this.get(L), to = { ...from, ...look };
      if (look.tint !== undefined && look.tintAmount === undefined) to.tintAmount = look.tint ? .6 : 0;
      if (!to.tint) { to.tint = from.tint; to.tintAmount = 0; }
      if (ms && !this.stage.reducedMotion) this.anim.set(L, { from, to, t0: performance.now(), ms }); else { this.anim.delete(L); this.#put(L, to); }
    }
    this.stage.invalidate();
  }
  get(L) {
    const t = this.u.uTint.value[L];
    return { dim: this.u.uDim.value[L], alpha: this.u.uAlpha.value[L], tint: this.tintCss?.[L] || C.ink, tintAmount: t.w };
  }
  #put(L, s) {
    this.u.uDim.value[L] = s.dim; this.u.uAlpha.value[L] = s.alpha; (this.tintCss ||= [])[L] = s.tint;
    this.u.uTint.value[L].set(...rgb(s.tint), s.tintAmount);
  }
  /** heat(points, radius, {labels:[1]}): up to 64 anchors [x,y,z,heat 0..1] (world, flat array); the cloud near them takes the error ramp */
  heat(points, radius, { labels = [1], gain = 1 } = {}) {
    const n = points ? Math.min(ANCHORS, points.length >> 2) : 0; this.u.uAnchors.value = n;
    for (let i = 0; i < n; i++) this.u.uAnchor.value[i].fromArray(points, i * 4);
    this.u.uAnchorR.value = radius || 1; this.u.uHeatGain.value = gain; this.u.uAnchorMask.value = labels.reduce((m, l) => m | 1 << l, 0);
    this.stage.invalidate();
  }
  /** patches({data: Float32Array gh*gw (NaN = none), gw, gh, quad:[[x,y]x4] source px (tl,tr,br,bl), amount, grid, label}) or patches(null): heat map pinned to the object */
  patches(p) {
    if (!p || !p.quad) { this.u.uPatchOpt.value.x = 0; this.stage.invalidate(); return; }
    const { data, gw, gh, quad, amount = 1, grid = 1, label = 2 } = p, k = gw * gh;
    if (!this.patchTex || this.patchTex.image.width !== gw || this.patchTex.image.height !== gh) {
      this.patchTex?.dispose(); this.patchTex = new THREE.DataTexture(new Uint8Array(k * 2), gw, gh, THREE.RGFormat); this.patchTex.unpackAlignment = 1;
    }
    const d = this.patchTex.image.data;
    for (let i = 0; i < k; i++) { const v = data[i]; d[i * 2] = v === v ? clamp(v, 0, 1) * 255 : 0; d[i * 2 + 1] = v === v ? 255 : 0; }
    this.patchTex.needsUpdate = true; this.u.uPatch.value = this.patchTex; this.u.uPatchGrid.value.set(gw, gh);
    this.u.uPatchH.value.copy(quadToUnit(quad)); this.u.uPatchOpt.value.set(amount, [].concat(label).reduce((m, l) => m | 1 << l, 0), grid, 0); this.stage.invalidate();
  }
  /** grayscale the video (0..1) so that marks carry the colour */
  gray(v) { this.u.uGray.value = v; this.stage.invalidate(); }
  reset(ms = 0) { this.set(ALL, { dim: 0, alpha: 1, tint: null }, ms); this.heat(null); this.patches(null); this.gray(0); }
  tick(now) {
    for (const [L, a] of this.anim) {
      const t = clamp((now - a.t0) / a.ms, 0, 1), e = 1 - (1 - t) ** 3;
      this.#put(L, { dim: mix(a.from.dim, a.to.dim, e), alpha: mix(a.from.alpha, a.to.alpha, e), tint: a.to.tint, tintAmount: mix(a.from.tintAmount, a.to.tintAmount, e) });
      if (t >= 1) this.anim.delete(L);
    }
    return this.anim.size > 0;
  }
}

/** homography: source px -> unit square, corners tl,tr,br,bl */
export function quadToUnit(q) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q, dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1, g = (dx3 * dy2 - dx2 * dy3) / den, h = (dx1 * dy3 - dx3 * dy1) / den;
  return new THREE.Matrix3().set(x1 - x0 + g * x1, x3 - x0 + h * x3, x0, y1 - y0 + g * y1, y3 - y0 + h * y3, y0, g, h, 1).invert();
}

/** The moving things of one frame. stage.cloud is the live one; stage.freeze() makes still copies. */
export class Cloud extends THREE.Group {
  constructor(stage, kase, style) {
    super(); this.stage = stage; this.kase = kase; this.style = style; const { W, H, cam } = kase, n = W * H;
    this.matrixAutoUpdate = false; this.frame = -1; this.all = !kase.fg;
    this.depthTex = intTex(new Uint16Array(n), W, H, 'r16'); this.labelTex = intTex(new Uint8Array(n), W, H, 'r8'); this.fgTex = intTex(new Uint8Array(n * 2), W, H, 'rg8'); this.frameTex = imageTex(null);
    this.uniforms = { ...style.u, uFrame: { value: this.frameTex }, uDepth: { value: this.depthTex }, uLabel: { value: this.labelTex }, uFg: { value: this.fgTex },
      uGrid: { value: new Int32Array([W, H]) }, uK: { value: new THREE.Vector4(cam.fx, cam.fy, cam.cx, cam.cy) }, uInv: { value: new THREE.Vector2(cam.invMin, cam.invMax) },
      uSrc: { value: new THREE.Vector2(kase.width, kase.height) }, uGhost: { value: 1 }, uOnly: { value: 31 }, uFold: stage.fold, uMatte: { value: 0 }, uPlateTex: { value: null }, uPlateMap: { value: new THREE.Vector4(1, 1, 0, 0) } };
    const g = this.geometry = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(36), 3)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6); g.setDrawRange(0, 12); g.instanceCount = 0; this.#room(4096);
    const mk = glass => { const o = new THREE.Mesh(g, material(CLOUD_VERT, CLOUD_FRAG, this.uniforms, glass)); o.frustumCulled = false; o.matrixAutoUpdate = false; o.renderOrder = glass ? 10 : 0; this.add(o); return o; };
    this.solid = mk(0); this.glass = mk(1);
  }
  #room(n) { this.cells = new Float32Array(n); this.geometry.dispose(); const a = new THREE.InstancedBufferAttribute(this.cells, 1); a.setUsage(THREE.DynamicDrawUsage); this.geometry.setAttribute('aCell', a); }
  setFrame(f, bitmap) {
    const k = this.kase, n = k.size, { W, H } = k;
    if (bitmap && this.frameTex.image !== bitmap) { this.frameTex.image = bitmap; this.frameTex.needsUpdate = true; }
    if (f === this.frame && this.geomOk) return;
    this.geomOk = k.geomReady(f); this.frame = f; this.visibleGeom = this.geomOk; if (!this.geomOk) return;
    const z = this.depthTex.image.data, fg = this.fgTex.image.data; z.set(k.depth.subarray(f * n, (f + 1) * n)); this.depthTex.needsUpdate = true;
    this.labelTex.image.data.set(k.label.subarray(f * n, (f + 1) * n)); this.labelTex.needsUpdate = true;
    if (k.fg) fg.set(k.fg.subarray(f * n * 2, (f + 1) * n * 2)); else everything(fg, this.labelTex.image.data, z, W, H, k.cam); this.fgTex.needsUpdate = true;
    if (this.cells.length < n) { let c = 0; for (let i = 0; i < n * 2; i += 2) if (fg[i]) c++; if (c * 1.3 + 2000 > this.cells.length) this.#room(Math.min(n, Math.ceil(c * 1.6 + 4000))); }
    const cells = this.cells; let c = 0;
    for (let v = 0; v < H - 1; v++) for (let i = v * W, e = i + W - 1; i < e; i++) if (fg[i * 2] | fg[i * 2 + 2] | fg[(i + W) * 2] | fg[(i + W) * 2 + 2]) { if (c < cells.length) cells[c++] = i; }
    this.geometry.instanceCount = c; const a = this.geometry.attributes.aCell; a.clearUpdateRanges(); a.addUpdateRange(0, c); a.needsUpdate = true;
    this.matrix.fromArray(k.cam.c2w[f]); this.matrixWorldNeedsUpdate = true; for (const o of this.children) o.matrixWorldNeedsUpdate = true;
  }
  sync() { const a = this.style.u.uAlpha.value; this.solid.visible = this.visibleGeom && a.some(v => v > .996); this.glass.visible = this.visibleGeom && a.some(v => v > .004 && v <= .996); }
  setOpacity(o) { this.uniforms.uGhost.value = o; const s = o >= .999; if (this.opaque !== s) { this.opaque = s; solidLook(this.solid.material, s); } this.stage.invalidate(); }
  dispose() { for (const t of [this.depthTex, this.labelTex, this.fgTex, this.frameTex, this.geometry, this.solid.material, this.glass.material]) t.dispose(); this.removeFromParent(); }
}
/** no plate: every pixel moves. Cut where neighbouring inverse depths jump by much more than the surface's own slope. */
function everything(fg, label, z, W, H, cam) {
  const b = cam.invMax - cam.invMin, inv = i => z[i] ? cam.invMin + (z[i] - 1) / 4094 * b : 0;
  for (let v = 0, i = 0; v < H; v++) for (let u = 0; u < W; u++, i++) {
    const l = label[i], w = inv(i), at = (i, j) => inv(Math.min(H - 1, Math.max(0, v + j)) * W + Math.min(W - 1, Math.max(0, u + i)));
    const jump = (a, b, c, d) => Math.abs(b - c) > .02 * w + 3 * Math.min(Math.abs(a - b), Math.abs(d - c));
    const cut = jump(at(-1, 0), w, at(1, 0), at(2, 0)) || jump(at(0, -1), w, at(0, 1), at(0, 2)) || jump(at(-1, 1), at(0, 1), at(1, 1), at(2, 1)) || jump(at(1, -1), at(1, 0), at(1, 1), at(1, 2));
    fg[i * 2] = l && l <= TOP ? l : 5; fg[i * 2 + 1] = 8 | (cut ? 128 : 0);
  }
}

/** The still scene of one stretch of the clip (plate.json segs[i]). */
export class Plate extends THREE.Group {
  constructor(stage, kase, seg, style, cloud) {
    super(); Object.assign(this, { stage, kase, seg, style }); this.matrixAutoUpdate = false; this.matrix.fromArray(seg.c2w); this.matrixWorldNeedsUpdate = true;
    const { W, H, pad } = kase.plate, { front, deep, q, qDeep, bits } = seg.data, cu = cloud.uniforms, G = [kase.W, kase.H];
    this.tex = [imageTex(front), imageTex(deep), intTex(bits, W, H, 'r8')]; const fw = this.fw = 56, fh = this.fh = Math.max(16, Math.round(56 * kase.height / kase.width)); this.fixTex = new THREE.DataTexture(new Uint8Array(fw * fh * 4).fill(128), fw, fh); this.fixTex.minFilter = this.fixTex.magFilter = THREE.LinearFilter; this.fixTex.needsUpdate = true;
    this.uniforms = { ...style.u, uFrame: cu.uFrame, uFg: cu.uFg, uDepth: cu.uDepth, uGrid: cu.uGrid, uK: cu.uK, uInv: cu.uInv, uSrc: cu.uSrc, uFold: stage.fold, uFix: { value: this.fixTex }, uBits: { value: this.tex[2] }, uPlateSize: { value: new THREE.Vector4(W, H, ...pad) },
      uToCam: { value: new THREE.Matrix4() }, uMoving: { value: seg.moving ? 1 : 0 }, uFade: { value: 0 }, uFadeC: { value: new THREE.Vector3() }, uFadeR: { value: new THREE.Vector2(1e8, 1e9) }, uPale: { value: .06 }, uEdge: { value: 1.3 } };
    const single = seg.to - seg.from < 2, g1 = single ? sheet(q, null, W, H, pad, kase.cam, 2) : sheet(q, bits, W, H, pad, kase.cam, 1), g2 = sheet(qDeep, null, W, H, pad, kase.cam, single ? 4 : 2);
    const mk = (g, tex, isDeep, glass) => { const m = material(PLATE_VERT, PLATE_FRAG, { ...this.uniforms, uPlateTex: { value: tex }, uDeep: { value: isDeep } }, glass), o = new THREE.Mesh(g, m); o.frustumCulled = false; o.matrixAutoUpdate = false; o.renderOrder = glass ? 9 : isDeep ? 2 : 1; this.add(o); return o; };
    this.solid = mk(g1, this.tex[0], 0, 0); this.glass = mk(g1, this.tex[0], 0, 1); this.deep = mk(g2, this.tex[1], 1, 0);
    // the look of the empty scene at the size of the light correction
    const c = this.cv = new OffscreenCanvas(fw, fh), x = this.g = c.getContext('2d', { willReadFrequently: true }); x.drawImage(front, front.width * pad[0] / W, front.height * pad[1] / H, front.width * G[0] / W, front.height * G[1] / H, 0, 0, fw, fh); this.base = Float32Array.from(x.getImageData(0, 0, fw, fh).data);
    this.map = new THREE.Vector4(G[0] / W, G[1] / H, pad[0] / W, pad[1] / H); this.D = new Float32Array(fw * fh * 3); this.K = new Uint8Array(fw * fh);
  }
  /** light under the robot = light around it: the difference between this frame and the plate, spread from the uncovered area into the covered one */
  relight(f, bitmap) {
    if (this.at === f || !bitmap || !this.kase.geomReady(f)) return; this.at = f; this.uniforms.uToCam.value.fromArray(this.kase.cam.c2w[f]).invert(); if (this.seg.moving || this.seg.to - this.seg.from < 2) return;
    const { fw, fh, g, D, K, base } = this, { W, H, fg, size } = this.kase; g.drawImage(bitmap, 0, 0, fw, fh); const d = g.getImageData(0, 0, fw, fh).data, sx = W / fw, sy = H / fh, o = f * size;
    for (let y = 0, i = 0; y < fh; y++) for (let x = 0; x < fw; x++, i++) {
      let free = 1; for (let v = Math.max(0, (y - .4) * sy | 0); v < (y + 1.4) * sy && v < H && free; v += 2) for (let u = Math.max(0, (x - .4) * sx | 0); u < (x + 1.4) * sx && u < W; u += 2) if (fg[(o + v * W + u) * 2]) { free = 0; break; }
      K[i] = free; if (free) for (let c = 0; c < 3; c++) D[i * 3 + c] = clamp(d[i * 4 + c] - base[i * 4 + c], -60, 60);
    }
    for (let it = 0; it < 26; it++) for (let s = 0, n = fw * fh; s < n; s++) { const i = it & 1 ? n - 1 - s : s; if (K[i]) continue; const x = i % fw, l = x ? i - 1 : i, r = x < fw - 1 ? i + 1 : i, u = i >= fw ? i - fw : i, b = i < n - fw ? i + fw : i; for (let c = 0; c < 3; c++) D[i * 3 + c] = (D[l * 3 + c] + D[r * 3 + c] + D[u * 3 + c] + D[b * 3 + c]) * .25; }
    const t = this.fixTex.image.data; for (let i = 0; i < K.length; i++) for (let c = 0; c < 3; c++) t[i * 4 + c] = 128 + D[i * 3 + c]; this.fixTex.needsUpdate = true;
  }
  sync(on) { const a = this.style.u.uAlpha.value; this.solid.visible = on && (a[0] > .996 || a[3] > .996); this.glass.visible = on && [a[0], a[3]].some(v => v > .004 && v <= .996); this.deep.visible = on && a[0] > .996; }
  dispose() { this.solid.geometry.dispose(); this.deep.geometry.dispose(); for (const o of this.children) o.material.dispose(); for (const t of this.tex) t.dispose(); this.fixTex.dispose(); this.removeFromParent(); }
}
/** depth map -> mesh in the plate's own camera. A cell across a step becomes two pieces, near and far, that meet along a smooth line. */
function sheet(q, bits, W, H, pad, cam, st) {
  const cols = []; for (let u = 0; u < W - 1; u += st) cols.push(u); cols.push(W - 1); const rows = []; for (let v = 0; v < H - 1; v += st) rows.push(v); rows.push(H - 1);
  const w = cols.length, h = rows.length, inv = i => cam.invMin + (q[i] - 1) / 4094 * (cam.invMax - cam.invMin); let cuts = 0; if (bits) for (let i = 0; i < bits.length; i++) cuts += bits[i] >> 3 & 1;
  const n = w * h + cuts * 8, P = new Float32Array(n * 3), G = new Float32Array(n * 2), S = new Float32Array(n).fill(9), I = new Uint32Array(((w - 1) * (h - 1) + cuts) * 6); let nv = 0, ni = 0;
  const put = (u, v, iv, s) => { const z = 1 / iv; P[nv * 3] = (u - pad[0] - cam.cx) / cam.fx * z; P[nv * 3 + 1] = -(v - pad[1] - cam.cy) / cam.fy * z; P[nv * 3 + 2] = -z; G[nv * 2] = u; G[nv * 2 + 1] = v; S[nv] = s; return nv++; };
  for (const v of rows) for (const u of cols) put(u, v, inv(v * W + u), 9);
  const quad = (a, b, c, d) => { I[ni++] = a; I[ni++] = b; I[ni++] = d; I[ni++] = a; I[ni++] = d; I[ni++] = c; }, o = [0, 0, 0, 0];
  for (let y = 0; y < h - 1; y++) for (let x = 0; x < w - 1; x++) {
    const a = y * w + x, i = rows[y] * W + cols[x]; if (!bits || !(bits[i] >> 3 & 1)) { quad(a, a + 1, a + w, a + w + 1); continue; }
    const iv = [inv(i), inv(i + 1), inv(i + W), inv(i + W + 1)], hi = Math.max(...iv), mid = (hi + Math.min(...iv)) / 2, half = Math.max(1e-9, hi - mid), lv = [0, 1, W, W + 1].map(k => { let s = 0, n = 0; const p = i + k, pu = p % W, pv = p / W | 0;   // which side of the step, averaged over 7x7: a smooth line instead of stairs
      for (let j = -3; j <= 3; j++) for (let e = -3; e <= 3; e++) { const u = pu + e, v = pv + j; if (u < 0 || v < 0 || u >= W || v >= H) continue; const g = Math.exp(-(e * e + j * j) / 5); s += g * clamp((inv(v * W + u) - mid) / half, -1, 1); n += g; } return s / n; });
    for (const near of [true, false]) { let s = 0, c = 0; for (const t of iv) if (t >= mid === near) { s += t; c++; } if (!c) continue; for (let k = 0; k < 4; k++) { const m = iv[k] >= mid === near; o[k] = put(cols[x] + (k & 1), rows[y] + (k >> 1), m ? iv[k] : s / c, near ? lv[k] : -lv[k]); } quad(...o); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P.subarray(0, nv * 3), 3)); g.setAttribute('aG', new THREE.BufferAttribute(G.subarray(0, nv * 2), 2)); g.setAttribute('aS', new THREE.BufferAttribute(S.subarray(0, nv), 1));
  g.setIndex(new THREE.BufferAttribute(I.subarray(0, ni), 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6); return g;
}

/** the flat video, exact, behind everything */
export function flatPlane(style) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1]), 2)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
  const m = new THREE.Mesh(g, new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: PLANE_VERT, fragmentShader: PLANE_FRAG, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { ...style.u, uRect: { value: new THREE.Vector4() }, uShow: { value: 1 } } })); m.frustumCulled = false; m.renderOrder = -100; return m;
}
