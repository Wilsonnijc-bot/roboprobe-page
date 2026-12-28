// The shared stage: the current video frame lifted to 3D, seen through the video's own camera (lens 0) or freely (lens 1).
//
// One continuous model: view = Orbit(yaw,pitch about the scene's up, through `target`) * SourceCamera(frame). The lens scales
// the orbit, so lens 0 IS the source camera with the source intrinsics, and every value between is a real view.
import * as THREE from 'three';
import { C } from './theme.js';
import { Cloud, Plate, Style, flatPlane, ALL } from './surface.js';
export { quadToUnit } from './surface.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
/** the longer side of a scene cut (case.json `cut`), or the whole clip */
const shot = k => { const c = k.meta.cut; return c > 0 && c < k.N ? (c >= k.N / 2 ? [0, c] : [c, k.N]) : [0, k.N]; };
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const OCC = [0, 1, 1, 0, 1];   // labels that move in front of the scene

/* ------------------------------------------------------------------ stage */
// Views are given relative to HOME: setView({yaw:-.36,pitch:.16}) is the case's own best view (#caseView), whatever its camera looks like.
const HOME = { yaw: -.36, pitch: .16, zoom: 1 };
const LIMIT = { yaw: [-1.05, 1.05], pitch: [-.3, .85], zoom: [.35, 2.2] };

export class Stage {
  constructor(canvas, overlay, { reducedMotion = false, still = false, embed = false } = {}) {
    this.embed = embed;
    this.canvas = canvas; this.overlay = overlay; this.g = overlay.getContext('2d'); this.reducedMotion = reducedMotion; this.still = still;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setClearColor(new THREE.Color(C.paper), 1); this.coarse = matchMedia('(pointer: coarse)').matches;
    this.scene = new THREE.Scene(); this.marks = new THREE.Group(); this.scene.add(this.marks); this.cv = { ...HOME, x: 0, y: 0 }; this.limit = LIMIT; this.reach = [3, 7];
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0xd8d2c4, 2.4)); const d = new THREE.DirectionalLight(0xffffff, 1.6); d.position.set(-.6, 1, .8); this.scene.add(d);
    this.camera = new THREE.PerspectiveCamera(); this.camera.matrixAutoUpdate = false; this.camera.matrixWorldAutoUpdate = false;
    this.fold = { value: new THREE.Vector2(0, 1) }; this.style = new Style(this); this.plates = new Map();
    this.area = { x: 0, y: 0, w: 100, h: 100 }; this.rect = { x: 0, y: 0, w: 100, h: 100 };
    this.lens = 0; this.lensTo = 0; this.pose = { yaw: 0, pitch: 0, zoom: 1, px: 0, py: 0 }; this.goal = { ...HOME, px: 0, py: 0 };
    this.touched = false; this.renderCbs = new Set(); this.pointerCbs = new Set(); this.dirty = true; this.sway = 0; this.view = 0; this.shot = null; this.V = new THREE.Matrix4();
    this.frame = 0; this.unit = 1; this.target = new THREE.Vector3(); this.up = new THREE.Vector3(0, 1, 0); this.frozen = new Set();
    this.plane = flatPlane(this.style); this.scene.add(this.plane); this.#pointer();
  }

  /* ---- case ---- */
  setCase(kase) {
    this.since = 0;
    this.baseTarget = null; this.targetAnim = null; this.shot = null;
    for (const f of [...this.frozen]) f.dispose(); this.frozen.clear();
    this.cloud?.dispose(); for (const p of this.plates.values()) p.dispose(); this.plates.clear(); this.plate = null;
    this.kase = kase;
    this.cloud = new Cloud(this, kase, this.style); this.scene.add(this.cloud);
    Object.assign(this.plane.material.uniforms, { uFrame: this.cloud.uniforms.uFrame, uLabel: this.cloud.uniforms.uLabel, uGrid: this.cloud.uniforms.uGrid, uSrc: this.cloud.uniforms.uSrc });
    this.foldAnim = null; this.fold.value.set(0, 1); this.marks.visible = true; this.fitted = false; this.lens = this.lensTo = 0; this.lensAnim = null; this.target.set(0, 0, -1 / ((kase.cam.invMin + kase.cam.invMax) / 2)); this.home = { x: 0, y: 0, z: -this.target.z };
    this.layout();
  }
  /** returns true when both the picture and the geometry of f are on the stage */
  setFrame(f) {
    if (!this.kase) return false; const b = this.kase.frames.get(f); this.frame = f;
    this.cloud.setFrame(f, b); this.#setPlate(f, b); this.invalidate(); return !!b && this.cloud.geomOk;
  }
  #setPlate(f, b) {
    const k = this.kase, i = k.segOf(f), g = k.plate?.segs[i]; if (!g) return; for (let j = i; j <= i + (g.to - g.from < 2 ? 8 : 1); j++) k.loadSeg(j); if (!g.data) return;
    let p = this.plates.get(i); if (!p) { if (this.plates.size > 9) { const [o, q] = this.plates.entries().next().value; q.dispose(); this.plates.delete(o); } p = new Plate(this, k, g, this.style, this.cloud); this.plates.set(i, p); this.scene.add(p); }
    if (this.plate !== p) { const v = this.plate ? this.plate.visible : true; for (const q of this.plates.values()) q.visible = false; p.visible = v; this.plate = p; const u = this.cloud.uniforms; u.uPlateTex.value = p.tex[0]; u.uPlateMap.value.copy(p.map); u.uMatte.value = g.moving ? 0 : 1; }
    p.relight(f, b);
  }
  /** robust focus on robot + object over the whole clip; also the table's up direction and stage.unit (scene size in world units) */
  fit() {
    const k = this.kase, [r0, r1] = this.shot = shot(k), P = [], tmp = [0, 0, 0], step = Math.max(1, Math.floor(k.N / 12)), all = [];
    for (let f = r0; f < r1; f += step) if (k.geomReady(f)) for (let v = 2; v < k.H; v += 6) for (let u = 2; u < k.W; u += 6) {
      const L = k.label[f * k.size + v * k.W + u]; if (!OCC[L] && f !== r0) continue;
      const z = k.z(f, u, v); if (!z) continue; k.unproject(f, u, v, z, tmp); (OCC[L] ? P : all).push(tmp.slice());
    }
    const S = P.length > 60 ? P : all; if (!S.length) return;
    const pct = (i, q) => { const a = S.map(p => p[i]).sort((x, y) => x - y); return a[Math.floor(q * (a.length - 1))]; };
    const lo = [0, 1, 2].map(i => pct(i, .04)), hi = [0, 1, 2].map(i => pct(i, .96)), mid = [0, 1, 2].map(i => pct(i, .5));
    this.bounds = { lo, hi }; this.target.set((lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, mid[2]);
    this.unit = Math.hypot(hi[0] - lo[0], hi[1] - lo[1], Math.min(hi[2] - lo[2], 1.5 * Math.max(hi[0] - lo[0], hi[1] - lo[1])));
    this.up.copy(k.plate ? new THREE.Vector3(...k.plate.up) : this.#planeUp(all)); this.around = all.map(p => new THREE.Vector3(...p)).filter(p => p.distanceTo(this.target) < this.unit * 2); this.fitted = true; this.baseTarget = this.targetAnim = null; this.#caseView(); this.#homePose(); this.invalidate();
  }
  /** the free view that shows this scene best: seen from about 38 deg above the table, turned only so far that the table does not look tilted. kase.view (index.json) may set yaw, pitch, zoom, x, y */
  #caseView() {
    const k = this.kase, inv = new THREE.Matrix4().fromArray(k.cam.c2w[0]).invert(), e = Math.asin(clamp(this.up.clone().transformDirection(inv).z, -1, 1)); this.elev = e;
    const pitch = clamp((.66 - e) * .62, -.36, .2), yaw = -Math.min(.36, .21 / Math.max(.3, Math.sin(e + pitch))); this.cv = { yaw, pitch, zoom: 1, x: 0, y: 0, ...k.view }; this.reach = this.cv.reach || [3, 7];
    this.limit = { ...LIMIT, pitch: [Math.min(-.3, this.cv.pitch - .3), Math.min(.85, 1.5 - Math.min(e, 1.2))] };
  }
  /** relative (module) angles -> the case's own */
  #own(v) { const o = { ...v }; if (v.yaw !== undefined) o.yaw = v.yaw / HOME.yaw * this.cv.yaw; if (v.pitch !== undefined) o.pitch = this.cv.pitch + (v.pitch - HOME.pitch); return o; }

  /** RANSAC on the background near the robot: the support plane's normal, kept within 40 deg of the camera's y */
  #planeUp(all) {
    const Y = new THREE.Vector3(0, 1, 0), R = this.unit * 1.1, Q = all.map(p => new THREE.Vector3(...p)).filter(p => p.distanceTo(this.target) < R);
    if (Q.length < 40) return Y; let best = 0, n = Y.clone(), seed = 9; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
    for (let i = 0; i < 160; i++) {
      const p = Q[rnd() * Q.length | 0]; a.copy(Q[rnd() * Q.length | 0]).sub(p); b.copy(Q[rnd() * Q.length | 0]).sub(p); c.crossVectors(a, b); if (c.lengthSq() < 1e-12) continue;
      c.normalize(); if (c.y < 0) c.negate(); if (c.y < .25) continue;
      const d = c.dot(p); let s = 0; for (const q of Q) if (Math.abs(q.dot(c) - d) < this.unit * .018) s++; if (s > best) { best = s; n = c.clone(); this.plateau = { normal: n, d }; }
    }
    if (best < Q.length * .2) return Y;
    const ang = Y.angleTo(n), max = .7; return ang > max ? Y.lerp(n, max / ang).normalize() : n;
  }

  /* ---- layout + camera ---- */
  /** area = the free part of the viewport in css px; the flat video is contained in it */
  setArea(area) { this.area = area; this.layout(); }
  layout() {
    const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio || 1, w * h > 5e6 ? 1.5 : 2);
    if (this.w !== w || this.h !== h || this.dpr !== dpr) {
      Object.assign(this, { w, h, dpr }); this.renderer.setPixelRatio(dpr); this.renderer.setSize(w, h, false);
      this.overlay.width = Math.round(w * dpr); this.overlay.height = Math.round(h * dpr);
    }
    if (!this.kase) return; const { width: vw, height: vh } = this.kase, a = this.area, s = Math.min(a.w / vw, a.h / vh);
    this.rect = { w: vw * s, h: vh * s, x: a.x + (a.w - vw * s) / 2, y: a.y + (a.h - vh * s) / 2, s };
    const r = this.rect; this.plane.material.uniforms.uRect.value.set(r.x / w * 2 - 1, 1 - r.y / h * 2, (r.x + r.w) / w * 2 - 1, 1 - (r.y + r.h) / h * 2);
    this.#homePose(); this.invalidate();
  }
  #focal() { const k = this.kase, r = this.rect; return { fx: k.cam.fx * r.w / k.W, fy: k.cam.fy * r.h / k.H, cx: r.x + (k.cam.cx + .5) * r.w / k.W, cy: r.y + (k.cam.cy + .5) * r.h / k.H }; }
  #homePose() {
    if (!this.fitted) return; const { lo, hi } = this.bounds, a = this.area, K = this.#focal(), hv = this.cv, c = Math.cos(hv.yaw), s = Math.abs(Math.sin(hv.yaw)), dz = Math.min(hi[2] - lo[2], this.unit);
    const inv = new THREE.Matrix4().fromArray(this.kase.cam.c2w[0]).invert(), z0 = -this.target.clone().applyMatrix4(inv).z, W = (hi[0] - lo[0]) * c + dz * s, H = (hi[1] - lo[1]) + dz * .25;
    const z = hv.zoom * clamp(Math.max(W * K.fx / (a.w * (a.w < 700 ? 1.02 : .7)), H * K.fy / (a.h * .74)) + dz * .35, z0 * .55, z0 * 1.2);
    // centre on robot + object, leaning towards the middle of what is actually visible around them
    const R = new THREE.Matrix4().makeRotationX(hv.pitch).multiply(new THREE.Matrix4().makeRotationAxis(this.up.clone().transformDirection(inv), hv.yaw)), t0 = this.target.clone().applyMatrix4(inv), v = new THREE.Vector3();
    const xs = this.around.map(p => { v.copy(p).applyMatrix4(inv).sub(t0).applyMatrix4(R); return v.z < z * .7 ? v.x / (z - v.z) * z : 0; }).sort((p, q) => p - q), lean = xs.length > 20 ? (xs[xs.length * .06 | 0] + xs[xs.length * .94 | 0]) / 2 : 0;
    this.home = { z, z0, x: (a.x + a.w / 2 - K.cx) / K.fx * z - clamp(lean * .55, -.22 * this.unit, .22 * this.unit) + hv.x * this.unit, y: -(a.y + a.h / 2 - K.cy) / K.fy * z + hv.y * this.unit };
  }
  #updateCamera(extraYaw, extraPitch) {
    const k = this.kase, K = this.#focal(), L = this.view, p = this.pose, S = this._S ||= new THREE.Matrix4(), q0 = this._q0 ||= new THREE.Quaternion(), q1 = this._q1 ||= new THREE.Quaternion(), v0 = this._v0 ||= new THREE.Vector3(), v1 = this._v1 ||= new THREE.Vector3(), one = this._one ||= new THREE.Vector3(), out = this.out;   // out: a frame beyond the scene cut has its own camera; it turns about its own middle
    S.fromArray(k.cam.c2w[this.frame]).decompose(v0, q0, one); (this._S1 ||= new THREE.Matrix4()).fromArray(k.cam.c2w[out ? this.frame : 0]).decompose(v1, q1, one); one.set(1, 1, 1);
    S.compose(v0.lerp(v1, smooth(0, 1, L)), q0.slerp(q1, smooth(0, 1, L)), one).invert();
    const t0 = (this._t ||= new THREE.Vector3()).copy(this.target).applyMatrix4(S), up = (this._u ||= new THREE.Vector3()).copy(this.up).transformDirection(S); if (out) { t0.set(0, 0, -(k.z(this.frame, k.W >> 1, k.H >> 1) || 1)); up.set(0, .8, .6); }
    const R = (this._R ||= new THREE.Matrix4()).makeRotationX((p.pitch + extraPitch) * L), Ry = (this._Ry ||= new THREE.Matrix4()).makeRotationAxis(up, (p.yaw + extraYaw) * L); R.multiply(Ry);
    const d0 = -t0.z, z = out ? d0 * 1.12 ** L : d0 * (this.home.z * p.zoom / d0) ** L, hx = out ? 0 : this.home.x, hy = out ? 0 : this.home.y, sc = p.zoom ** L;
    const V = this.V.makeTranslation(mix(t0.x, hx * sc + p.px * this.unit, L), mix(t0.y, hy * sc + p.py * this.unit, L), -z).multiply(R).multiply((this._M ||= new THREE.Matrix4()).makeTranslation(-t0.x, -t0.y, -t0.z)).multiply(S);
    const cam = this.camera; cam.matrixWorldInverse.copy(V); cam.matrixWorld.copy(V).invert(); cam.matrix.copy(cam.matrixWorld); cam.matrixWorld.decompose(cam.position, cam.quaternion, cam.scale);
    const near = z * .02, far = Math.max(z * 8, 4 / k.cam.invMin), w = this.w, h = this.h;
    cam.near = near; cam.far = far; cam.fov = 2 * Math.atan(h / 2 / K.fy) * 57.29578; cam.aspect = w / h;
    cam.projectionMatrix.set(2 * K.fx / w, 0, 1 - 2 * K.cx / w, 0, 0, 2 * K.fy / h, 2 * K.cy / h - 1, 0, 0, 0, -(far + near) / (far - near), -2 * far * near / (far - near), 0, 0, -1, 0);
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); this.K = K; this.dist = z;
    this.VP = (this.VP || new THREE.Matrix4()).multiplyMatrices(cam.projectionMatrix, V);
  }

  /* ---- public helpers ---- */
  /** world [x,y,z] or Vector3 -> {x,y css px, z view depth, ok: in front} */
  project(p, out = {}) {
    const e = this.VP.elements, x = p.x ?? p[0], y = p.y ?? p[1], z = p.z ?? p[2], w = e[3] * x + e[7] * y + e[11] * z + e[15];
    out.x = ((e[0] * x + e[4] * y + e[8] * z + e[12]) / w * .5 + .5) * this.w; out.y = (.5 - (e[1] * x + e[5] * y + e[9] * z + e[13]) / w * .5) * this.h; out.z = w; out.ok = w > 0; return out;
  }
  /** css px of one world unit at a world point (for sizing marks) */
  pxPerUnit(p) { return this.K.fx / Math.max(1e-6, this.project(p, this._tmp ||= {}).z); }
  /** source px -> css px in the FLAT view (exact when lens = 0) */
  imageToCss(x, y) { const r = this.rect; return [r.x + x / this.kase.width * r.w, r.y + y / this.kase.height * r.h]; }
  cssToImage(x, y) { const r = this.rect; return [(x - r.x) / r.w * this.kase.width, (y - r.y) / r.h * this.kase.height]; }
  /** source px of frame f -> css px in ANY view: flat position at lens 0, lifted through depth otherwise */
  pixelToCss(x, y, f = this.frame, opt) {
    if (this.lens < .001) return this.imageToCss(x, y);
    const p = this.kase.lift(f, x, y, this._lp ||= [0, 0, 0], opt); if (!p) return null; const o = this.project(p, this._tmp ||= {}); return o.ok ? [o.x, o.y] : null;
  }
  /** 0 = the video, 1 = free 3D; eased */
  setLens(v, ms = 900) {
    v = this.flat ? 0 : clamp(v, 0, 1); this.lensTo = v;   // flat: a 2D metric is on, the video stays a picture
    if (!ms || this.reducedMotion) { this.lens = v; this.lensAnim = null; } else this.lensAnim = { from: this.lens, to: v, t0: performance.now(), ms };
    this.invalidate(); this.onLens?.(v);
  }
  /** the flat picture turns in space, then rises into the scene. ms = whole length */
  foldOut(lens = 1, ms = 2400) {
    if (this.reducedMotion || this.still || !this.plate) { this.fold.value.x = 0; this.marks.visible = true; this.setLens(lens, 0); return; }
    this.fold.value.set(1, 1 / Math.max(1e-3, this.home.z0)); this.marks.visible = false; this.foldAnim = { t0: performance.now() + ms * .34, ms: ms * .66 }; this.setLens(lens, ms * .72);
  }
  get folded() { return this.fold.value.x > .04; }
  /** setView({yaw, pitch, zoom, target:[x,y,z]|null}, ms): move the free view; radians; yaw > 0 turns the scene to the right */
  setView(v, ms = 900) {
    if (!v.raw) v = this.#own(v);
    if (v.target !== undefined) { const t = v.target ? new THREE.Vector3(...v.target) : (this.baseTarget || this.target).clone(); this.baseTarget ||= this.target.clone(); this.targetAnim = { from: this.target.clone(), to: t, t0: performance.now(), ms: ms || 1 }; }
    for (const k of ['yaw', 'pitch', 'zoom', 'px', 'py']) if (v[k] !== undefined) this.goal[k] = v[k];
    if (!ms || this.reducedMotion) Object.assign(this.pose, this.goal); this.rate = ms ? 3200 / ms : 14; this.invalidate();
  }
  resetView(ms = 700) { this.setView({ ...HOME, px: 0, py: 0, ...this.defaultView, target: null }, ms); }
  /** a still copy of another frame: freeze(f, {labels:[1,2], opacity, own: true}) -> Object3D with .style (own look) and .dispose() */
  freeze(f, { labels = ALL, opacity = 1 } = {}) {
    const c = new Cloud(this, this.kase, new Style(this)); c.uniforms.uOnly.value = labels.reduce((m, l) => m | 1 << l, 0);
    c.opaque = true; c.setOpacity(opacity);
    let bm = null, gone = false; const d = c.dispose.bind(c); c.dispose = () => { gone = true; bm?.close(); bm = null; this.frozen.delete(c); d(); this.invalidate(); };
    this.kase.frames.decode(f).then(b => { if (gone) { b.close(); return; } bm = b; c.setFrame(f, b); this.invalidate(); }, () => {}); this.scene.add(c); this.frozen.add(c); return c;
  }
  /** cb(now, dt) before every rendered frame; return true to keep animating. Returns an unsubscribe function. */
  onRender(cb) { this.renderCbs.add(cb); this.invalidate(); return () => this.renderCbs.delete(cb); }
  /** cb({type:'move'|'down'|'drag'|'up'|'tap'|'leave', x, y, event}); return true on 'down' to take the drag away from the orbit */
  onPointer(cb) { this.pointerCbs.add(cb); return () => this.pointerCbs.delete(cb); }
  invalidate() { this.dirty = true; }

  /* ---- loop ---- */
  /** called by the shell's rAF; draws only when something changed. drawOverlay runs after the camera is final. */
  tick(now, dt, drawOverlay) {
    if (!this.kase) return false; let busy = false;
    if (this.lensAnim) { const a = this.lensAnim, t = clamp((now - a.t0) / a.ms, 0, 1); this.lens = mix(a.from, a.to, t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2); if (t >= 1) this.lensAnim = null; busy = true; }
    if (this.targetAnim) { const a = this.targetAnim, t = clamp((now - a.t0) / a.ms, 0, 1); this.target.lerpVectors(a.from, a.to, 1 - (1 - t) ** 3); if (t >= 1) this.targetAnim = null; busy = true; }
    if (this.foldAnim) { const a = this.foldAnim, t = clamp((now - a.t0) / a.ms, 0, 1); this.fold.value.x = (1 - t) ** 3 * (1 + 1.2 * t * (1 - t)); if (!this.folded) this.marks.visible = true; if (t >= 1) { this.foldAnim = null; this.fold.value.x = 0; this.marks.visible = true; } busy = true; }
    const p = this.pose, g = this.goal, k = 1 - Math.exp(-dt / 1000 * (this.rate || 14));
    if (!this.dragging) for (const key of ['yaw', 'pitch', 'zoom']) { const [lo, hi] = this.limit[key], c = clamp(g[key], lo, hi); if (g[key] !== c) { g[key] = mix(g[key], c, .2); if (Math.abs(g[key] - c) < 1e-3) g[key] = c; busy = true; } }
    for (const key in g) { const d = g[key] - p[key]; if (Math.abs(d) > 1e-4) { p[key] += d * k; busy = true; } else p[key] = g[key]; }
    const idle = !this.touched && !this.still && !this.reducedMotion && this.lensTo > .5 && !(this.coarse && now - (this.since ||= now) > 30000); this.sway += ((idle ? 1 : 0) - this.sway) * (1 - Math.exp(-dt / 600)); if (!idle && this.sway < .002) this.sway = 0; if (this.sway) busy = true;
    if (this.style.tick(now)) busy = true; for (const f of this.frozen) if (f.style.tick(now)) busy = true;
    if (!busy && !this.dirty) return false;
    this.dirty = false; this.out = this.shot && (this.frame < this.shot[0] || this.frame >= this.shot[1]); this.view = this.lens * (this.out ? .7 : 1);
    this.#updateCamera(Math.sin(now / 2600) * .13 * this.sway, Math.sin(now / 3700) * .045 * this.sway);
    const L = this.view, geo = this.cloud.geomOk;
    this.cloud.sync(); if (this.plate) { const u = this.plate.uniforms; u.uFade.value = this.fitted ? smooth(.05, .8, L) : 0; u.uFadeC.value.copy(this.target); u.uFadeR.value.set(this.unit * this.reach[0], this.unit * this.reach[1]); if (this.out) u.uFadeR.value.set(1e8, 1e9); u.uEdge.value = this.cv.edge || 1.3; this.plate.sync(L > .015 && geo); }
    this.plane.material.uniforms.uShow.value = geo ? 1 - smooth(.02, .2, L) : 1; this.plane.visible = this.plane.material.uniforms.uShow.value > .001;
    this.g.setTransform(1, 0, 0, 1, 0, 0); this.g.clearRect(0, 0, this.overlay.width, this.overlay.height); this.g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    for (const cb of this.renderCbs) if (cb(now, dt) === true) busy = true;
    if (!this.folded && drawOverlay?.(this.g, now, dt) === true) busy = true;
    this.renderer.render(this.scene, this.camera); if (busy) this.dirty = true; return true;
  }

  /* ---- pointer ---- */
  #pointer() {
    const el = this.canvas, pts = new Map(); let mode = null, moved = 0, last = null, start = null, taken = null, lastTap = 0;
    const send = (type, e) => { for (const cb of this.pointerCbs) if (cb({ type, x: e.clientX, y: e.clientY, event: e }) === true) return cb; return null; };
    const touch = () => { if (!this.touched) { this.touched = true; const s = this.sway, n = performance.now(); this.goal.yaw += Math.sin(n / 2600) * .13 * s; this.goal.pitch += Math.sin(n / 3700) * .045 * s; this.pose.yaw += Math.sin(n / 2600) * .13 * s; this.pose.pitch += Math.sin(n / 3700) * .045 * s; this.sway = 0; } this.rate = 16; };
    const wake = () => { if (this.lensTo < 1 && this.lens < .05) { Object.assign(this.pose, { yaw: 0, pitch: 0 }); this.goal.yaw = 0; this.goal.pitch = this.cv.pitch * .5; } if (this.lensTo < 1) this.setLens(1, 700); };
    el.addEventListener('pointerdown', e => {
      pts.set(e.pointerId, e); el.setPointerCapture(e.pointerId); moved = 0; last = start = [e.clientX, e.clientY];
      if (pts.size === 1) { taken = send('down', e); mode = taken ? 'taken' : (e.button === 2 || e.shiftKey || e.button === 1) ? 'pan' : 'orbit'; } else { if (mode === 'taken') taken({ type: 'up', x: e.clientX, y: e.clientY, event: e }); mode = 'pinch'; last = pinch(); }
    });
    const pinch = () => { const [a, b] = [...pts.values()]; return [(a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)]; };
    const pan = (dx, dy) => { const s = this.dist / this.K.fx / this.unit; this.goal.px = clamp(this.goal.px + dx * s, -.9, .9); this.goal.py = clamp(this.goal.py - dy * s, -.9, .9); };
    el.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId)) { send('move', e); return; } pts.set(e.pointerId, e);
      if (mode === 'taken' && !this.pointerCbs.has(taken)) return;      // its metric has left
      if (mode === 'taken') { taken({ type: 'drag', x: e.clientX, y: e.clientY, event: e }); return; }
      if (this.flat) return;
      if (mode === 'pinch') { const n = pinch(); touch(); wake(); this.goal.zoom = clamp(this.goal.zoom * last[2] / Math.max(1, n[2]), ...this.limit.zoom); pan(n[0] - last[0], n[1] - last[1]); last = n; this.invalidate(); return; }
      if (this.embed && e.pointerType === 'touch' && !this.dragging) { const X = Math.abs(e.clientX - start[0]), Y = Math.abs(e.clientY - start[1]); if (X < 8 || X < Y) { moved = Math.max(moved, X, Y); last = [e.clientX, e.clientY]; return; } }      // up and down scrolls the page; only a sideways pull turns the scene
      const dx = e.clientX - last[0], dy = e.clientY - last[1]; last = [e.clientX, e.clientY]; moved += Math.abs(dx) + Math.abs(dy); if (moved < 4) return;
      if (!this.dragging) { touch(); wake(); this.dragging = true; el.classList.add('grab'); }
      if (mode === 'pan') pan(dx, dy); else {
        const s = 2.6 / Math.min(this.w, 1100), soft = (v, d, [lo, hi]) => { const o = v > hi ? v - hi : v < lo ? lo - v : 0; return v + d / (1 + (o && Math.sign(d) === (v > hi ? 1 : -1) ? 10 + 60 * o : 0)); };
        this.goal.yaw = soft(this.goal.yaw, dx * s, this.limit.yaw); this.goal.pitch = soft(this.goal.pitch, dy * s, this.limit.pitch);
      }
      this.invalidate();
    });
    const up = e => {
      if (!pts.delete(e.pointerId)) return; if (mode === 'taken') { if (this.pointerCbs.has(taken)) taken({ type: 'up', x: e.clientX, y: e.clientY, event: e }); }
      else if (moved < 4 && e.type === 'pointerup' && mode !== 'pinch') { const n = performance.now(); if (n - lastTap < 320) { this.resetView(); lastTap = 0; } else { lastTap = n; send('tap', e); } }
      if (pts.size === 1) { mode = 'orbit'; const [a] = pts.values(); last = start = [a.clientX, a.clientY]; } else if (!pts.size) { mode = null; this.dragging = false; el.classList.remove('grab'); } this.invalidate();
    };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('pointerleave', e => { if (!pts.size) send('leave', e); });
    el.addEventListener('contextmenu', e => e.preventDefault());
    el.addEventListener('wheel', e => { if (this.embed && !e.ctrlKey && !e.metaKey) return; e.preventDefault(); if (this.flat) return; touch(); wake(); this.goal.zoom = clamp(this.goal.zoom * Math.exp(clamp(e.deltaY, -60, 60) * (e.ctrlKey ? .012 : .0022)), ...this.limit.zoom); this.invalidate(); }, { passive: false });
  }
}
