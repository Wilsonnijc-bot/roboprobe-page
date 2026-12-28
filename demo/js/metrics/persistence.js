// Persistence, in 2D. The video plays flat with every identity's box drawn on it; under it one film strip per identity, on the same time axis as the scrubber.
// Violet = the source. Red = a look-alike that came from nowhere (+1). Dashed violet = the source is gone (-1). Grey = company that was there from the start.
// Depth of a colour = similarity to the source as it was first seen (SigLIP x colour agreement). A frame without a box leaves the strip empty.
import { ICONS, C, font, rgb, rgba, ease } from '../theme.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
const alike = s => clamp(((s ?? 0) - .5) / .4);                       // the method's source term
const QUIET = '#93a1ab', STAMP = { birth: '+1', dup: '×2', vanish: '−1' }, WORD = { birth: 'appears', dup: 'twice', vanish: 'vanishes' };
const hue = t => t.anchor ? C.source : t.kind === 'other' ? QUIET : C.red;
/** the identity's colour on paper, deeper = more like the source */
const shade = (t, s) => { const c = rgb(hue(t)), p = rgb(C.paper), k = t.kind === 'other' ? .75 : .22 + .78 * alike(s); return `rgb(${c.map((v, i) => Math.round(mix(p[i], v, k) * 255)).join(',')})`; };

/* ---------------------------------------------------------------- data: one clean list of identities, independent of the mount */
function identities(kase) {
  if (kase._ids) return kase._ids; const d = kase.persistence, N = kase.N, cut = kase.meta.cut ?? N, by = new Map(), fill = d.mask ? 2 : 9;
  (d.dets || []).forEach((list, f) => { for (const e of list || []) if (e.t >= 0 && !e.held) { if (!by.has(e.t)) by.set(e.t, []); by.get(e.t).push({ f, box: e.box, s: e.s }); } });
  // a short hole in the detections of a thing that has not moved is closed, unless something else shown stands in front of it
  const still = (a, b) => { const i = Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1])), n = q => (q[2] - q[0]) * (q[3] - q[1]); return i / (n(a) + n(b) - i) > .8; };
  const hidden = (id, a, b) => (d.dets || []).slice(a.f, b.f + 1).some(l => (l || []).some(e => e.t !== id && Math.max(0, Math.min(e.box[2], a.box[2]) - Math.max(e.box[0], a.box[0])) * Math.max(0, Math.min(e.box[3], a.box[3]) - Math.max(e.box[1], a.box[1])) > .3 * (a.box[2] - a.box[0]) * (a.box[3] - a.box[1])));
  const evs = d.events || [], tracks = [...by].map(([id, k]) => {
    const meta = (d.tracks || []).find(t => t.id === id) || {}, S = k.map(e => e.s).filter(Number.isFinite).sort((a, b) => a - b), at = new Array(N).fill(null);
    for (let i = 0; i < k.length; i++) {
      const a = k[i], b = k[i + 1]; at[a.f] = a;
      if (b && !(a.f < cut && b.f >= cut) && (b.f - a.f <= fill || b.f - a.f <= 6 && still(a.box, b.box) && !hidden(id, a, b))) for (let f = a.f + 1; f < b.f; f++) { const u = (f - a.f) / (b.f - a.f); at[f] = { box: a.box.map((v, j) => mix(v, b.box[j], u)), s: mix(a.s, b.s, u), between: true }; }
    }
    const end = k[k.length - 1].f; if (N - 1 - end <= 3) for (let f = end + 1; f < N; f++) at[f] = at[end];      // the last sample is held to the end of the clip
    const events = evs.filter(e => e.t === id);
    return { id, at, birth: k[0].f, last: N - 1 - end <= 3 ? N - 1 : end, n: k.length, s: S[S.length >> 1] ?? 0, anchor: !!meta.anchor, kind: meta.kind || (meta.anchor ? 'source' : events.length ? 'born' : 'other'), events };
  });
  if (tracks.length && !tracks.some(t => t.anchor)) { const f0 = Math.min(...tracks.map(t => t.birth)); tracks.filter(t => t.birth === f0).sort((a, b) => b.s - a.s)[0].anchor = true; }
  const anchor = tracks.find(t => t.anchor), weight = t => (t.events.length ? 10 : 0) + alike(t.s) + (t.last - t.birth) / N; if (anchor) anchor.kind = 'source';
  const rest = tracks.filter(t => t !== anchor && t.birth < cut && (t.kind !== 'other' || t.n >= 3 && t.birth <= 1)).sort((a, b) => weight(b) - weight(a)).slice(0, 5).sort((a, b) => (a.kind === 'other') - (b.kind === 'other') || a.birth - b.birth);
  return kase._ids = { anchor, list: anchor ? [anchor, ...rest] : rest, cut };
}
const lastSeen = (t, f) => { for (let i = Math.min(f, t.last); i >= t.birth; i--) if (t.at[i]) return t.at[i]; return null; };
const swatch = (c, dash = '') => `<svg viewBox="0 0 34 18"><rect x="8" y="2" width="18" height="14" fill="none" stroke="${c}" stroke-width="2.5" ${dash}/></svg>`;

export default {
  id: 'persistence', label: 'Persistence', icon: ICONS.persistence, flat: true, view: { lens: 0 },
  legend: [
    { mark: swatch(C.source), label: 'source' }, { mark: swatch(C.red), label: 'from nowhere' }, { mark: swatch(C.source, 'stroke-dasharray="4 3"'), label: 'gone' }, { mark: swatch(QUIET), label: 'always there' },
    { mark: `<svg viewBox="0 0 34 18">${[.22, .48, .74, 1].map((o, i) => `<rect x="${i * 8.5}" y="4" width="8.5" height="10" fill="${C.source}" fill-opacity="${o}"/>`).join('')}</svg>`, label: 'more alike' },
  ],

  curve(kase) {
    const d = kase.persistence; let rest = -99, beats = 0; const on = new Set(identities(kase).list.map(t => t.id)), all = d.events || [], events = all.slice().sort((a, b) => a.f - b.f).map(e => { const beat = beats < 3 && e.f - rest > 12 && on.has(e.t) && !all.some(o => o.f > e.f && o.f - e.f <= 4 && on.has(o.t));      // two at once: one stop, at the later
      if (beat) { rest = e.f; beats++; } return { frame: e.f, kind: e.kind, label: WORD[e.kind] || e.kind, beat }; });
    return { values: d.score || null, events };
  },

  mount(ctx) {
    const { case: k, stage, timeline } = ctx, s = ctx.s = { ids: identities(k), hot: null, alpha: new Map(), slot: new Map() }; stage.canvas.style.cursor = '';
    strips(s, ctx); s.size();
    // the video itself is a time bar too: pull it sideways. A tap on a box goes to where that thing began; a tap elsewhere plays or stops
    let from = null; stage.onPointer(e => {
      if (e.type === 'move' || e.type === 'leave') { s.mouse = e.type === 'move' ? [e.x, e.y] : null; s.point(e.type === 'move' ? s.pick(e.x, e.y) : null); return; }
      if (e.type === 'down') { if (e.event.button) return; from = { x: e.x, f: ctx.frame, was: timeline.playing, moved: false }; return true; }
      if (e.type === 'drag' && from) { if (!from.moved && Math.abs(e.x - from.x) < 5) return; if (!from.moved) { from.moved = true; timeline.pause(); } timeline.seek(clamp(Math.round(from.f + (e.x - from.x) / stage.rect.w * (k.N - 1)), 0, k.N - 1)); }
      if (e.type === 'up' && from) { const t = s.pick(e.x, e.y); if (from.moved) { if (from.was) timeline.play(); } else if (e.event.type === 'pointerup') { if (t) { timeline.pause(); timeline.seek(t.birth); } else timeline.toggle(); } from = null; }
    });
    stage.onRender((now, dt) => {                                       // the others step back while one is pointed at
      let busy = false; for (const t of s.ids.list) { const to = s.hot && s.hot !== t ? .22 : 1, a = s.alpha.get(t) ?? 1, d = to - a; if (Math.abs(d) > .01) { s.alpha.set(t, a + d * (1 - Math.exp(-dt / 60))); busy = true; } else s.alpha.set(t, to); }
      const o = String(+clamp(1 - (stage.lens - .02) / .2).toFixed(2)); if (s.shown !== o) { s.shown = o; for (const c of ctx.panel.children) c.style.opacity = o; }      // they arrive with the flat picture
      return busy;
    });
  },

  update(f, ctx) { const s = ctx.s; if (!s) return; if (s.mouse) s.hot = s.pick(...s.mouse); s.paint(); },      // under a resting mouse things come and go

  draw(g, ctx) {
    const { s, case: k, stage, frame: f, beat, compact } = ctx; if (!s) return; const show = 1 - clamp(stage.lens / .06); if (show <= 0) return !!beat;
    const R = stage.rect, z = R.w / k.width, w = compact ? 2 : 3, live = f < s.ids.cut;
    const css = (b, e = 0) => { const [x0, y0] = stage.imageToCss(b[0], b[1]), [x1, y1] = stage.imageToCss(b[2], b[3]); return [x0 - e, y0 - e, x1 - x0 + 2 * e, y1 - y0 + 2 * e]; };
    const rect = (r, c, lw, dash) => { if (Math.max(r[2], r[3]) < 40) lw = Math.min(lw, 1.75); for (const [col, l] of [['rgba(255,255,255,.85)', lw + (lw < 2 ? 1.25 : 2)], [c, lw]]) { g.strokeStyle = col; g.lineWidth = l; g.setLineDash(dash || []); g.strokeRect(...r); } g.setLineDash([]); };
    const word = (t, x, y, px, align = 'left') => { g.font = font(px, 'italic'); g.textAlign = align; g.lineJoin = 'round'; g.strokeStyle = C.paper; g.lineWidth = px * .22; g.strokeText(t, x, y); g.fillStyle = C.red; g.fillText(t, x, y); };
    // a stamp sits on its box where there is room in the picture and no other stamp: above, below, beside, clear of every other box if it can
    const taken = [], boxes = s.ids.list.map(t => live && (t.at[f] || t.anchor && f > t.last && lastSeen(t, f))).filter(Boolean).map(a => css(a.box, 2)), stampAt = (r, px, key) => { const W = px * 1.25, H = px * .8, top = r[1] - px * .28, bot = r[1] + r[3] + px * .95, x0 = r[0] - 1, x1 = r[0] + r[2] - W, free = ([x, y]) => x >= R.x && x + W <= R.x + R.w && y - H >= R.y && y <= R.y + R.h && !taken.some(q => x < q[0] + q[2] && q[0] < x + W && y - H < q[1] && q[1] - q[3] < y);
      const clear = ([x, y]) => free([x, y]) && !boxes.some(q => x < q[0] + q[2] && q[0] < x + W && y - H < q[1] + q[3] && q[1] < y), all = [[x0, top], [x1, top], [x0, bot], [x1, bot], [x0 - W - 3, r[1] + H], [r[0] + r[2] + 5, r[1] + H], [r[0] + r[2] + 5, r[1] + r[3]], [x0 + 5, r[1] + H + 5]];
      const old = all[s.slot.get(key)], at = old && clear(old) && old || all.find(clear) || old && free(old) && old || all.find(free) || [clamp(x0, R.x + 2, R.x + R.w - W), clamp(top, R.y + H + 2, R.y + R.h - 4)]; taken.push([...at, W, H]); const i = all.indexOf(at); if (i >= 0) s.slot.set(key, i); return at; };      // a stamp stays on the side it is on
    const bt = beat && s.ids.list.find(t => t.events.some(e => e.f === beat.frame && e.kind === beat.kind)), bh = bt && lastSeen(bt, f); if (bh) { const px = compact ? 34 : 54; bt.spot = stampAt(css(bh.box), px, bt.id + beat.kind); }      // what is happening now takes its place first
    const mid = r => [r[0] + r[2] / 2, r[1] + r[3] / 2], A = s.ids.anchor, big = compact ? 20 : 28;
    g.save(); g.beginPath(); g.rect(R.x - 2, R.y - 2, R.w + 4, R.h + 4); g.clip(); g.lineCap = 'round';

    for (const t of [...s.ids.list].sort((a, b) => (b.kind === 'other') - (a.kind === 'other') || (a === s.hot) - (b === s.hot))) {
      const a = live ? t.at[f] : null, on = show * (s.alpha.get(t) ?? 1), quiet = t.kind === 'other', c = hue(t);
      if (a) {
        // where it has just been: the last second of its path
        const r = css(a.box), here = mid(r), T0 = Math.max(t.birth, f - Math.round(k.fps)); let away = 0; if (!quiet) for (let q = T0; q < f; q++) if (t.at[q]) { const m = mid(css(t.at[q].box)); away = Math.max(away, Math.hypot(m[0] - here[0], m[1] - here[1])); }
        if (away > .6 * Math.max(r[2], r[3])) { let p = null; g.save(); g.beginPath(); g.rect(R.x, R.y, R.w, R.h); g.rect(...r); g.clip('evenodd'); for (let q = T0; q <= f; q++) { const b = t.at[q]; if (!b) { p = null; continue; } const m = mid(css(b.box)); if (p) { g.globalAlpha = on * .75 * (1 - (f - q) / k.fps); g.strokeStyle = c; g.lineWidth = 2; g.beginPath(); g.moveTo(...p); g.lineTo(...m); g.stroke(); } p = m; } g.restore(); }
        g.globalAlpha = on; rect(r, c, quiet ? 1.5 : t === s.hot ? w + 1.5 : w);
      } else if (t.anchor && live && f > t.last) { g.globalAlpha = on; rect(css(lastSeen(t, f).box), c, w, [7, 6]); }     // gone: its last place stays, empty
      for (const e of t.events) { if (f < e.f || !live || beat && beat.frame === e.f || (e.kind === 'vanish') === !!a) continue; const h = a || lastSeen(t, f); if (!h || e.kind !== 'vanish' && !a) continue; g.globalAlpha = on; const r = css(h.box), px = Math.max(r[2], r[3]) < 40 ? big * .72 : big; word(STAMP[e.kind], ...stampAt(r, px, t.id + e.kind), px); }
    }

    // the beat: the new thing is held against the source
    if (beat) {
      const t = bt, h = bh; if (h) {
        const p = beat.phase, r = css(h.box), m = mid(r), src = A && A !== t && A.at[f];
        for (let i = 0; i < 2; i++) { const u = p * 2 - i; if (u > 0 && u < 1) { g.globalAlpha = show * (1 - u); g.strokeStyle = C.red; g.lineWidth = 3; g.strokeRect(...css(h.box, 8 + 60 * ease.out(u))); } } g.globalAlpha = show;
        if (src) { const q = css(src.box), n = mid(q), u = ease.inOut(clamp(p * 2.4)), d = Math.hypot(m[0] - n[0], m[1] - n[1]) || 1, ex = (m[0] - n[0]) / d, ey = (m[1] - n[1]) / d, edge = b => Math.min(b[2] / 2 / Math.max(1e-3, Math.abs(ex)), b[3] / 2 / Math.max(1e-3, Math.abs(ey)));      // from box to box, not through them
          const i = edge(q) + 5, j = Math.max(i, mix(i, d - edge(r) - 5, u)); if (d > i + edge(r) + 10) for (const [col, l] of [['#fff', 5.5], [C.source, 3]]) { g.strokeStyle = col; g.lineWidth = l; g.setLineDash([1, 8]); g.beginPath(); g.moveTo(n[0] + ex * i, n[1] + ey * i); g.lineTo(n[0] + ex * j, n[1] + ey * j); g.stroke(); } g.setLineDash([]); }
        const px = big + (compact ? 14 : 26) * ease.out(clamp(p * 5)) * (1 - ease.inOut(clamp((p - .8) / .2))); word(STAMP[beat.kind] || '', ...t.spot, px);
      }
    }
    g.restore(); return !!beat;
  },

  unmount(ctx) { ctx.stage.canvas.style.cursor = ''; ctx.s?.off?.(); },
};

/* ---------------------------------------------------------------- under the video: one strip per identity; beside it: the thing as it came | the thing now */
function strips(s, ctx) {
  const { case: k, panel, timeline, stage, compact } = ctx, T = s.ids.list, A = s.ids.anchor, cut = s.ids.cut, dpr = Math.min(devicePixelRatio || 1, 2);
  s.paint = s.size = () => {}; s.point = () => {}; s.pick = () => null; if (!T.length) return;
  const make = cls => { const c = document.createElement('canvas'); c.className = cls; panel.append(c); return [c, c.getContext('2d')]; }, [pc, pg] = make('pairs'), [lc, lg] = make('strips');
  const X = f => timeline.xOf(f) - s.left, now = document.createElement('canvas'), ng = now.getContext('2d'); now.width = now.height = 200; let pairs = [], rows = [], ready = false;
  const crops = new Map(), film = new Map(T.map(t => [t, new Map()])), main = t => t.kind !== 'other';
  const canvas = (c, g, x, y, w, h) => { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); c.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:${w}px;height:${h}px;touch-action:none;cursor:ew-resize`; g.setTransform(dpr, 0, 0, dpr, 0, 0); };
  const square = (b, z) => { const m = Math.min(Math.max(b[2] - b[0], b[3] - b[1]) * 1.16, k.width, k.height), cx = clamp((b[0] + b[2]) / 2, m / 2, k.width - m / 2), cy = clamp((b[1] + b[3]) / 2, m / 2, k.height - m / 2); return [(cx - m / 2) * z, (cy - m / 2) * z, m * z, m * z]; };

  /** what lies outside the box steps back, so a thing half hidden by another is not taken for it */
  const veil = (g, b, n) => { const [x, y, m] = square(b, 1), r = [(b[0] - x) / m * n, (b[1] - y) / m * n, (b[2] - b[0]) / m * n, (b[3] - b[1]) / m * n]; g.fillStyle = rgba(C.paper, .62); g.beginPath(); g.rect(0, 0, n, n); g.rect(...r); g.fill('evenodd'); };

  s.size = () => {
    const deck = document.querySelector('#deck').getBoundingClientRect(), head = document.querySelector('#head').getBoundingClientRect(), strip = document.querySelector('#strip').getBoundingClientRect(); timeline.layout();
    const top = compact ? strip.bottom + 6 : head.bottom, H = deck.top - top, n = T.length, big = T.filter(main).length;
    const small = compact ? (n > 4 ? 8 : 13) : clamp(H * (n > 4 ? .018 : .034), 6, 26), gap = compact || H < 340 ? 5 : n > 4 ? 7 : 9, room = H * (compact ? .24 : .3) - small * (n - big) - gap * n, h0 = clamp(room / Math.max(1, big), 9, compact ? 34 : Math.max(30, H * .11)), h = h0 < 19 ? Math.min(h0, 12) : h0;      // no room for pictures: the colour alone
    let y = 3; rows = T.map(t => { const r = { y, h: main(t) ? h : small, bar: main(t) && h >= 19 ? clamp(h * .24, 6, 15) : main(t) ? h : small }; r.pic = r.bar < r.h ? r.h - r.bar - 1 : 0; y += r.h + gap; return r; }); const tall = y + 1;
    s.left = Math.max(0, timeline.xOf(0) - (compact ? 6 : 14)); const wide = timeline.xOf(k.N - 1) - s.left + (compact ? 6 : 14);
    let foot = tall + (compact ? 4 : 8); canvas(lc, lg, s.left, deck.top - tall - (compact ? 4 : 10), wide, tall); s.wide = wide;
    if (compact) { const pic = Math.min(58, (innerWidth - 28) / n / 2 - 8), step = (innerWidth - 28) / n; pairs = T.map((t, i) => ({ x: 1 + i * step, y: 2, pic })); canvas(pc, pg, 14, deck.top - foot - pic - 14, innerWidth - 28, pic + 4); foot += pic + 20; }
    else { const w = panel.clientWidth || 260, free = H - foot - 14, q = clamp((w - 12) / 2, 40, 200), few = n - big ? Math.min(74, free * .2) : 0, pic = Math.min(q, (free - few - (big + 1) * 14) / big); let py = 2, px = 2;
      pairs = T.map(t => { if (main(t)) { const p = { x: 2, y: py, pic }; py += pic + 14; return p; } const e = Math.min(few, (w - 12) / Math.max(1, n - big) / 1); const p = { x: px, y: py, pic: e - 8, one: true }; px += e; return p; }); canvas(pc, pg, panel.getBoundingClientRect().left, head.bottom + 6, w, py + few + 4); }
    ctx.foot = foot; ctx.relayout(); if (ready) load(); s.paint();
  };

  /** the pieces of a strip: runs of frames that have a box, each cut into square pictures, the first one whole */
  const runs = t => { const R = []; for (let f = t.birth; f <= Math.min(t.last, cut - 1); f++) if (t.at[f]) { const r = R[R.length - 1]; if (r && r[1] === f - 1) r[1] = f; else R.push([f, f]); } return R; };
  const step = () => X(1) - X(0), x0 = f => X(f) - step() / 2;
  const cells = (t, r) => { const C = [], real = (m, a, b) => { for (let d = 0; d <= b - a; d++) for (const q of [m - d, m + d]) if (q >= a && q <= b && t.at[q] && !t.at[q].between) return q; return m; }; for (const [a, b] of t.runs ||= runs(t)) for (let x = x0(a); x < x0(b + 1) - .5; x += r.pic) { const m = clamp(Math.round((x + r.pic / 2 - X(0)) / step()), a, b); C.push([x, Math.min(r.pic, x0(b + 1) - x), x === x0(a) ? clear(t, a, m) : real(m, a, b)]); } return C; };
  /** the first picture of a thing: its clearest view under that picture, so a birth at the border or in a blur can be read */
  const clear = (t, a, m) => { let best = a, top = -1; for (let f = a; f <= m; f++) { const b = t.at[f]?.box; if (!b) continue; const q = (b[2] - b[0]) * (b[3] - b[1]); if (q > top * 1.05) { top = q; best = f; } } return best; };

  const drawStrips = () => {
    const g = lg, f = ctx.frame, W = s.wide, st = step(); g.clearRect(0, 0, W, lc.height);
    T.forEach((t, i) => {
      const r = rows[i], c = hue(t), base = s.hot && s.hot !== t ? .3 : 1, yb = r.y + r.h - r.bar, stop = Math.min(k.N, cut) - 1; g.globalAlpha = base;
      g.fillStyle = C.line; g.fillRect(x0(0), r.y + r.h - 1, x0(k.N) - x0(0), 1);
      if (r.pic) for (const [x, w, q] of cells(t, r)) { const p = film.get(t).get(q); g.globalAlpha = base; if (p) g.drawImage(p, 0, 0, p.width * w / r.pic, p.height, x, r.y, w, r.pic); else { g.fillStyle = C.line; g.fillRect(x, r.y, w, r.pic); } }
      for (const [a, b] of t.runs ||= runs(t)) for (let q = a; q <= b; q++) { g.globalAlpha = base; g.fillStyle = shade(t, t.at[q].s); g.fillRect(x0(q), yb, st + .4, r.bar); }
      if (t.anchor && t.last < stop) { g.globalAlpha = base; g.strokeStyle = C.source; g.lineWidth = 1.5; g.setLineDash([5, 5]); g.strokeRect(x0(t.last + 1) + 3, r.y + 1, x0(stop + 1) - x0(t.last + 1) - 4, r.h - 2); g.setLineDash([]); }
      else if (t.last < stop) { g.globalAlpha = base; g.strokeStyle = c; g.lineWidth = 1.5; g.setLineDash([4, 4]); g.strokeRect(x0(t.last + 1) + 3, r.y + 1, Math.min(r.h * .6 + 4, x0(stop + 1) - x0(t.last + 1) - 4), r.h - 2); g.setLineDash([]); }      // any other that ends: a short empty end
      // what the clip has not reached yet is pale
      g.globalAlpha = 1; g.fillStyle = rgba(C.paper, .62); if (f < k.N - 1) g.fillRect(x0(f + 1), r.y - 1, W, r.h + 2);
      for (const e of t.events) { const px = clamp(r.h * .5, 14, 27), van = e.kind === 'vanish', tight = !van && x0(e.f) - 7 < px * 1.1, x = van ? x0(e.f) + 12 : tight ? x0(e.f) + 6 : x0(e.f) - 7, y = tight ? r.y + px * .9 : r.y + r.h / 2 + px * .34;      // born at once: no room before it, so on its first picture
        g.globalAlpha = base * (f >= e.f ? 1 : .4); g.font = font(px, 'italic'); g.textAlign = van || tight ? 'left' : 'right'; g.lineJoin = 'round'; g.strokeStyle = C.paper; g.lineWidth = px * .25; if (tight) g.strokeText(STAMP[e.kind], x, y); g.fillStyle = C.red; g.fillText(STAMP[e.kind], x, y); }
      if (s.hot === t) { g.globalAlpha = 1; g.strokeStyle = c; g.lineWidth = 2; g.strokeRect(x0(t.birth), r.y - 1, x0(Math.min(t.last, stop) + 1) - x0(t.birth), r.h + 2); }
    });
    g.globalAlpha = 1; const x = X(f), H = rows[rows.length - 1].y + rows[rows.length - 1].h; if (cut < k.N) { g.fillStyle = C.paper; g.fillRect(x0(cut), 0, W, H + 1); g.fillStyle = rgba(C.line, .55); g.fillRect(x0(cut), rows[0].y, x0(k.N) - x0(cut), H - rows[0].y); g.fillStyle = C.soft; g.fillRect(x0(cut), 0, 1.5, H); g.font = font(clamp(H * .16, 12, 20), 'italic'); g.textAlign = 'left'; g.fillText('cut', x0(cut) + 9, H / 2 + 6); }
    g.fillStyle = C.paper; g.fillRect(x - 2, 0, 4, H + 3); g.fillStyle = C.ink; g.fillRect(x - .9, 0, 1.8, H + 3);
  };
  const drawPairs = () => {
    const g = pg, f = ctx.frame, im = k.frames.get?.(f); g.clearRect(0, 0, pc.width, pc.height); const frame = (x, y, d, c, lw, dash) => { g.strokeStyle = c; g.lineWidth = lw; g.setLineDash(dash || []); g.strokeRect(x, y, d, d); g.setLineDash([]); };
    T.forEach((t, i) => {
      if (pairs[i].pic < 24) return; const { x, y, pic, one } = pairs[i], c = hue(t), a = f < cut ? t.at[f] : null, base = s.hot && s.hot !== t ? .3 : 1, came = f >= t.birth, x2 = one ? x : x + pic + (compact ? 4 : 8), gone = t.anchor && f > t.last && f < cut; g.globalAlpha = base * (came ? 1 : .25);
      if (!one) { const p = crops.get(t); if (p) g.drawImage(p, x, y, pic, pic); frame(x, y, pic, c, 2.5); }
      if (a && im) { ng.drawImage(im, ...square(a.box, im.width / k.width), 0, 0, 200, 200); veil(ng, a.box, 200); g.drawImage(now, x2, y, pic, pic); frame(x2, y, pic, c, one ? 1.5 : 1.25); } else frame(x2, y, pic, gone ? c : C.faint, gone ? 2 : 1, [5, 5]);
      if (a && !a.between && t.kind === 'born') { const px = compact ? 12 : clamp(pic * .17, 14, 25), tx = a.s.toFixed(2); g.font = font(px); g.textAlign = 'right'; const w = g.measureText(tx).width, u = px * .62, W = w + u + px * .95; g.fillStyle = C.paper; g.fillRect(x2 + pic - W, y + pic - px * 1.25, W, px * 1.25); g.strokeStyle = C.source; g.lineWidth = compact ? 1.75 : 2.25; g.strokeRect(x2 + pic - W + px * .32, y + pic - px * .94, u, u); g.fillStyle = C.ink;      // violet square + number: how much it is like the source
        g.fillText(tx, x2 + pic - px * .28, y + pic - px * .3); }
    });
    g.globalAlpha = 1;
  };
  s.paint = () => { drawStrips(); drawPairs(); };

  /* pictures: only the frames the strips show, nearest the start of each thing first */
  const picture = (b, box, n) => { const c = document.createElement('canvas'); c.width = c.height = n; const q = c.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(b, ...square(box, b.width / k.width), 0, 0, n, n); veil(q, box, n); return c; };
  const faceOf = t => { if (t.anchor) return t.birth; let best = t.birth, top = -1; const e = k.width * .006; for (let f = t.birth; f <= Math.min(t.last, t.birth + k.fps); f++) { const a = t.at[f], b = a?.box; if (!b) continue;      // the source as it was; any other at its clearest view within a second of its birth
    const q = Math.sqrt((b[2] - b[0]) * (b[3] - b[1])) * (a.s || .1) ** 3 * (b[0] > e && b[1] > e && b[2] < k.width - e && b[3] < k.height - e ? 2 : 1); if (q > top * 1.02) { top = q; best = f; } } return best; };
  let round = 0;
  async function load() {
    const my = ++round, need = new Map(), want = (f, fn) => { if (!need.has(f)) need.set(f, []); need.get(f).push(fn); };
    for (const [i, t] of T.entries()) { if (!crops.has(t)) { const f = faceOf(t); want(f, b => crops.set(t, picture(b, t.at[f].box, 256))); } if (rows[i].pic) for (const [, , f] of cells(t, rows[i])) if (!film.get(t).has(f)) want(f, b => film.get(t).set(f, picture(b, t.at[f].box, 128))); }
    const todo = [...need.keys()].sort((a, b) => a - b); let last = 0;
    const run = async () => { while (todo.length && ctx.alive && my === round) { const f = todo.shift(), b = await k.frames.decode(f); if (ctx.alive) for (const fn of need.get(f)) fn(b); b.close(); if (ctx.alive && performance.now() - last > 120) { last = performance.now(); s.paint(); } } };
    await Promise.all([run(), run(), run()]); if (ctx.alive && my === round) s.paint();
  }
  ready = true; const fail = e => { if (e.name !== 'AbortError') console.error(e); }; { const l = load; load = () => l().catch(fail); }

  /* pointing: one identity at a time, wherever it is pointed at */
  s.point = t => { if (s.hot !== t) { s.hot = t; s.paint(); stage.invalidate(); } };
  s.pick = (x, y) => { const f = ctx.frame; if (f >= cut) return null; const [u, v] = stage.cssToImage(x, y), e = 6 / stage.rect.s; let best = null, size = 1e18; for (const t of T) { const b = (t.at[f] || (t.anchor && f > t.last ? lastSeen(t, f) : null))?.box; if (!b || u < b[0] - e || v < b[1] - e || u > b[2] + e || v > b[3] + e) continue; const q = (b[2] - b[0]) * (b[3] - b[1]); if (q < size) { size = q; best = t; } } return best; };
  const rowAt = e => { const y = e.clientY - lc.getBoundingClientRect().top; return T[rows.findIndex(r => y >= r.y - 4 && y <= r.y + r.h + 4)] || null; }, go = e => timeline.seek(clamp(Math.round((e.clientX - s.left - X(0)) / step()), 0, k.N - 1));
  let down = false, was = false, from = 0; lc.onpointerdown = e => { if (e.button) return; down = true; from = timeline.t; was = timeline.playing; lc.setPointerCapture(e.pointerId); timeline.pause(); go(e); };
  lc.onpointermove = e => { s.mouse = null; if (down) go(e); else if (e.pointerType === 'mouse') s.point(rowAt(e)); }; lc.onpointercancel = () => { if (down) timeline.seek(from); lc.onpointerup(); }; lc.onpointerup = () => { if (down && was) timeline.play(); down = false; }; lc.onpointerleave = () => { if (!down) s.point(null); };
  const pairAt = e => { const r = pc.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, i = pairs.findIndex(p => y >= p.y && y <= p.y + p.pic && x >= p.x && x <= p.x + (p.one ? p.pic : 2 * p.pic + 8)); return T[i] || null; };
  pc.style.cursor = 'pointer'; pc.onpointermove = e => { if (e.pointerType === 'mouse') s.point(pairAt(e)); }; pc.onpointerleave = () => s.point(null); pc.onclick = e => { const t = pairAt(e); if (t) { timeline.pause(); timeline.seek(t.birth); } };
  const again = () => { if (ctx.alive) s.size(); }; addEventListener('resize', again); s.off = () => removeEventListener('resize', again);
}
