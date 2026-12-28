// Scrubber + signal curve + beat. The page has exactly one clock: this one.
//
// timeline.frame     integer frame on stage           timeline.t      fractional playhead
// timeline.playing   user intent                      timeline.beat   null | {frame, kind, label, phase 0..1}  (only while playback rests on an event)
// timeline.seek(f)   jump (never causes a beat)       timeline.play() / pause() / toggle() / step(d)
// timeline.hold      true while the scene is still unfolding: the clock waits
// timeline.xOf(f)    css x of a frame in the viewport
import { C, ramp, rgba, font } from './theme.js';

const BEAT = { ease: 320, hold: 1200, out: 380 }, REST = 700;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export class Timeline {
  constructor(el, { onFrame, onState, reducedMotion }) {
    Object.assign(this, { el, onFrame, onState, reducedMotion, N: 1, fps: 24, t: 0, frame: 0, playing: false, beat: null, values: null, events: [], human: null, ready: () => true, buffered: () => true });
    this.cv = el.querySelector('canvas'); this.g = this.cv.getContext('2d'); this.back = document.createElement('canvas'); this.tip = el.querySelector('.peek'); this.tipG = this.tip.querySelector('canvas').getContext('2d');
    this.#pointer(); new ResizeObserver(() => this.layout()).observe(el); this.layout();
  }
  setCase(kase) { this.kase = kase; this.N = kase.N; this.fps = kase.fps; this.t = 0; this.frame = 0; this.beat = null; this.rest = 0; this.slow = 0; this.values = null; this.events = []; this.human = null; this.stale = true; }
  setCurve({ values = null, events = [] } = {}, human = null) {
    this.values = values; this.events = (events || []).filter(e => e && Number.isFinite(e.frame)).sort((a, b) => a.frame - b.frame); this.human = human; this.beat = null; this.slow = 0; this.stale = true;
    this.grow = this.reducedMotion ? 1 : 0;
  }
  layout() {
    const r = this.el.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2); this.box = r; if (!r.width) return;
    Object.assign(this, { w: r.width, h: r.height, dpr }); for (const c of [this.cv, this.back]) { c.width = Math.round(r.width * dpr); c.height = Math.round(r.height * dpr); }
    this.pad = 9; this.top = 24; this.base = r.height - 15; this.stale = true;
  }
  x(f) { return this.pad + f / Math.max(1, this.N - 1) * (this.w - 2 * this.pad); }
  xOf(f) { return this.box.left + this.x(f); }
  y(v) { return this.base - 2 - clamp(v, 0, 1) * (this.base - this.top - 2) * (this.grow ?? 1); }
  valueAt(t) {
    const V = this.values; if (!V) return null; const a = Math.floor(t), b = Math.min(this.N - 1, a + 1), va = V[a], vb = V[b];
    return va == null && vb == null ? null : va == null ? vb : vb == null ? va : va + (vb - va) * (t - a);
  }

  seek(f, { from = 'user' } = {}) { this.t = clamp(f, 0, this.N - 1); this.beat = null; this.slow = 0; this.rest = 0; this.#emit(from); this.dirty = true; }
  step(d) { this.pause(); this.seek(Math.round(this.t) + d); }
  play() { if (this.playing) return; this.playing = true; if (this.t >= this.N - 1) this.t = 0; this.skip = Math.floor(this.t); this.onState?.(); this.dirty = true; }
  pause() { if (!this.playing && !this.beat) return; this.playing = false; this.beat = null; this.slow = 0; this.t = this.frame; this.onState?.(); this.dirty = true; }
  toggle() { this.playing ? this.pause() : this.play(); }
  #emit(from) { const f = Math.round(this.t); if (f !== this.frame || from === 'force') { this.frame = f; this.onFrame(f, from); } }

  tick(now, dt) {
    if (this.grow < 1) { this.grow = Math.min(1, this.grow + dt / 520); this.stale = true; }
    if (this.playing && !this.drag && !this.hold) {
      if (this.beat) {
        this.beat.phase = clamp((now - this.beat.t0) / BEAT.hold, 0, 1); this.dirty = true; if (this.beat.phase >= 1) { this.beat = null; this.out = now; }
      } else if (this.rest) { if ((this.rest -= dt) <= 0) { this.rest = 0; this.t = 0; this.skip = -1; this.#emit('play'); } }
      else {
        // ease to a stop on the next event, ease away after it
        const ev = this.events.find(e => e.frame > this.t && e.frame !== this.skip && e.beat !== false); let rate = 1;
        if (ev) { const left = (ev.frame - this.t) / this.fps * 1000; if (left < BEAT.ease) rate = Math.max(.16, Math.sqrt(left / BEAT.ease)); }
        if (this.out) { const k = (now - this.out) / BEAT.out; if (k >= 1) this.out = 0; else rate = Math.min(rate, .2 + .8 * k); }
        let nt = this.t + Math.min(dt, 80) / 1000 * this.fps * rate, hit = ev && nt >= ev.frame - .02; if (hit) nt = ev.frame;
        if (this.ready(Math.min(this.N - 1, Math.round(nt)))) {
          this.t = Math.min(nt, this.N - 1); this.stall = 0; this.#emit('play');
          if (hit) { this.skip = ev.frame; this.beat = { ...ev, t0: now, phase: 0 }; } else if (this.t >= this.N - 1) this.rest = REST;
        } else this.stall = (this.stall || 0) + dt;
        this.dirty = true;
      }
    }
    if (this.dirty || this.stale) this.#draw(now);
  }

  #paintBack() {
    const g = this.back.getContext('2d'), { w, dpr, base, top } = this, V = this.values; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, this.h);
    const x0 = this.pad, x1 = w - this.pad;
    if (V) {
      const st = 1 / dpr; let on = false; g.beginPath();
      for (let x = x0; x <= x1; x += st) {
        const v = this.valueAt((x - x0) / (x1 - x0) * (this.N - 1)); if (v == null) { on = false; continue; }
        const y = this.y(v); g.fillStyle = ramp(v); g.globalAlpha = .92; g.fillRect(x, y, st * 1.6, base - y); if (on) g.lineTo(x, y); else g.moveTo(x, y); on = true;
      }
      g.globalAlpha = 1; g.strokeStyle = C.ink; g.lineWidth = 1.4; g.lineJoin = 'round'; g.stroke();
    }
  }
  #draw(now) {
    this.dirty = false; if (!this.w) return; if (this.stale) { this.#paintBack(); this.stale = false; }
    const g = this.g, { w, h, dpr, base, top } = this, k = h > 120 ? 1.4 : 1, px = this.x(this.t); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
    const D = Math.round; g.save(); g.beginPath(); g.rect(0, 0, px, h); g.clip(); g.drawImage(this.back, 0, 0, w, h); g.restore();
    g.save(); g.globalAlpha = .36; g.beginPath(); g.rect(px, 0, w - px, h); g.clip(); g.drawImage(this.back, 0, 0, w, h); g.restore();
    // base line: solid where the video has arrived; ticks every half second
    g.fillStyle = C.line; g.fillRect(this.pad, base, w - 2 * this.pad, 1); g.fillStyle = C.soft;
    const bw = this.x(1) - this.x(0); for (let f = 0; f < this.N; f++) if (this.buffered(f)) g.fillRect(this.x(f) - bw / 2, base, bw + .5, 1);
    for (let s = 0; s * this.fps / 2 <= this.N - 1; s++) { g.fillStyle = s % 2 ? C.faint : C.soft; g.fillRect(D(this.x(s * this.fps / 2)), base + 1, 1, s % 2 ? 3 : 6); }
    // human annotation: a bracket under the curve
    if (this.human) { const [a, b] = this.human, xa = this.x(a), xb = Math.max(this.x(b), xa + 4), y = base + 9; g.fillStyle = C.ink; g.fillRect(xa, y, xb - xa, 2); g.beginPath(); const cx = (xa + xb) / 2; g.arc(cx - 0, y + 1, 3.2, 0, 7); g.fill(); }
    // events
    for (const e of this.events) {
      const x = this.x(e.frame), live = this.beat?.frame === e.frame; const col = e.color || C.red; g.strokeStyle = rgba(col, .8); g.lineWidth = 1; g.beginPath(); g.moveTo(x, 17); g.lineTo(x, base); g.stroke();
      if (live) { const p = this.beat.phase, r = 6 + 16 * ((p * 2) % 1); g.strokeStyle = rgba(col, 1 - (p * 2) % 1); g.lineWidth = 1.5; g.beginPath(); g.arc(x, 11, r, 0, 7); g.stroke(); }
      g.fillStyle = col; g.beginPath(); g.moveTo(x, 11 + 6.5 * k); g.lineTo(x - 5 * k, 11); g.lineTo(x, 11 - 6.5 * k); g.lineTo(x + 5 * k, 11); g.fill();
    }
    for (const e of this.events) {                              // words only where they have room; the event at rest always speaks
      const word = e.label ?? e.kind, x = this.x(e.frame), live = this.beat?.frame === e.frame; if (!word || (this.beat && !live)) continue;
      g.font = font(h > 120 ? 18 : 14, 'italic'); const tw = g.measureText(word).width, right = x + 12 + tw < w, a = right ? x + 9 : x - 9 - tw;
      if (!live && this.events.some(o => o !== e && this.x(o.frame) > a - 8 && this.x(o.frame) < a + tw + 8)) continue;
      if (live) { g.fillStyle = C.paper; g.fillRect(a - 2, 0, tw + 4, 18); } g.fillStyle = e.color || C.red; g.textAlign = 'left'; g.fillText(word, a, 15);
    }
    // playhead
    const v = this.valueAt(this.t); g.fillStyle = C.ink; g.fillRect(px - .75 * k, 20, 1.5 * k, base - 20 + 6);
    if (v != null) { g.beginPath(); g.arc(px, this.y(v), 5 * k, 0, 7); g.fillStyle = ramp(v); g.fill(); g.lineWidth = 1.75; g.strokeStyle = C.ink; g.stroke(); }
    else { g.beginPath(); g.arc(px, base, 4, 0, 7); g.fill(); }
    if (this.hint && !this.drag) { const o = 10 + 4 * Math.sin(now / 260), y = (base + top) / 2 + 4; g.strokeStyle = C.ink; g.lineWidth = 1.75; g.lineCap = 'round'; g.lineJoin = 'round'; for (const d of [-1, 1]) { g.beginPath(); g.moveTo(px + d * o, y - 6); g.lineTo(px + d * (o + 6), y); g.lineTo(px + d * o, y + 6); g.stroke(); } this.dirty = !this.reducedMotion; }
    if (this.stall > 250) { g.strokeStyle = C.ink; g.beginPath(); const a = now / 200; g.arc(px, 14, 5, a, a + 4); g.stroke(); this.dirty = true; }
  }

  #pointer() {
    const el = this.el, at = e => clamp((e.clientX - this.box.left - this.pad) / (this.w - 2 * this.pad), 0, 1) * (this.N - 1);
    el.addEventListener('pointerdown', e => { if (e.button) return; el.setPointerCapture(e.pointerId); this.drag = true; this.from = this.t; this.resume = this.playing; el.classList.add('drag'); this.seek(this.#snap(at(e))); this.skip = this.frame; this.#peek(null); });
    el.addEventListener('pointermove', e => { if (this.drag) { this.seek(this.#snap(at(e))); this.skip = this.frame; } else if (e.pointerType === 'mouse') this.#peek(Math.round(at(e))); });
    const up = () => { if (!this.drag) return; this.drag = false; el.classList.remove('drag'); this.onState?.(); };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', () => { if (this.drag) this.seek(this.from); up(); });      // cancelled = the swipe became a page scroll el.addEventListener('pointerleave', () => this.#peek(null));
  }
  #snap(t) { const pxPer = (this.w - 2 * this.pad) / (this.N - 1); for (const e of this.events) if (Math.abs(e.frame - t) * pxPer < 4) return e.frame; return Math.round(t); }
  #peek(f) {
    const T = this.tip; if (f == null || !this.kase) { T.classList.remove('on'); return; }
    const b = this.kase.frames.get(f); if (!b) { T.classList.remove('on'); return; }
    const c = this.tipG.canvas, h = Math.round(c.width * b.height / b.width); if (c.height !== h) c.height = h; this.tipG.drawImage(b, 0, 0, c.width, h);
    const half = T.offsetWidth / 2; T.style.transform = `translate(${clamp(this.x(f), half, this.w - half) - half}px,0)`; T.querySelector('i').textContent = f; T.classList.add('on');
  }
}
