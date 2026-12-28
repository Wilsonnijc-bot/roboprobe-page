/* RoboProbe demo shell. ============================================================ FROZEN MODULE API (v1)

A metric module (js/metrics/<id>.js) is

  export default {
    id, label, icon,                          icon: ICONS[id] from ../theme.js
    curve(kase) -> {values:[N numbers 0..1 | null], events:[{frame, kind, label?, beat?:false}]}
                                              pure; called with kase[id] loaded; label = 1-3 words on the timeline; keep one event with a beat
    mount(ctx),                               build three objects into ctx.group, DOM into ctx.panel. May be async; update() waits for it
    update(frame, ctx),                       cheap, idempotent, any order. Called on every frame change, after mount, and again when geometry has arrived
    draw?(g, ctx, now, dt),                   overlay2d drawing, called for EVERY rendered frame (orbit included) on a cleared canvas, in css px of the
                                              viewport. Draw 2D ONLY here. Return true to keep animating. Read ctx.frame and ctx.beat inside.
    unmount?(ctx),                            only for what the shell cannot know about (see "cleaned for you")
    view?: {lens 0..1, yaw, pitch, zoom},     opening view of this metric (default lens 1, yaw -.36, pitch .16, zoom 1)
    flat?: true,                              a 2D metric: the stage stays the flat video (no orbit, no Video/3D slider)
    legend?: [{mark, label}],                 mark = '<svg viewBox="0 0 34 18">..</svg>' | css colour (dot) | 'ramp'; label = 1-2 words
  }

ctx (one object per mount)
  case        the Case (js/data.js, header documents every field). ctx.data === case[id]. World coordinates are three.js coordinates.
  stage       js/stage.js:
      .scene .camera .group .renderer         THREE objects; ctx.group is already in the scene
      .unit                                   size of robot + object in world units: scale gizmos with it. .up = table normal, .target = orbit centre
      .project(xyz) -> {x,y css px, z, ok}    .pxPerUnit(xyz)            css px of one world unit there
      .imageToCss(x,y) .cssToImage(x,y)       flat video <-> css, exact at lens 0
      .pixelToCss(x,y,f?,{label?})            source px -> css in ANY view (through depth); null when depth is missing
      .lens  .setLens(0..1, ms)               0 video, 1 free 3D
      .setView({yaw,pitch,zoom,target},ms)    .resetView(ms)    yaw [-1.05,1.05], pitch [-.3,.85], zoom .35 (near) .. 2.2 (far); target null = robot + object
      .style.set(label|[..], {dim,tint,tintAmount,alpha}, ms)   0 background, 1 robot, 2 object, 3 second object, 4 object from nowhere. alpha < 1 = glass, 0 = gone
      .style.heat([x,y,z,h, ...], radius, {labels:[1], gain})   up to 64 world anchors; the surface near them takes the error ramp
      .style.patches({data,gw,gh,quad,amount,grid,label}|null)  patch grid pinned to the live object; label = 2 or [2,4]
      .style.gray(0..1)                                         drain the video so marks carry the colour
      .cloud                                  the live video surface (Object3D; .visible is yours to toggle)
      .freeze(f,{labels,opacity})             a still 3D copy of another frame -> Object3D with .setOpacity(o), .style, .position etc. via a parent, .dispose()
      .onRender(cb(now,dt))  .onPointer(cb)   cb({type:'move'|'down'|'drag'|'up'|'tap'|'leave',x,y}); return true on 'down' to keep the drag from orbiting
      .invalidate()                           rendering is on demand: call it after changing three objects outside update()
  overlay2d   {canvas, g}                     same canvas draw() receives
  panel       <aside> top right, ~21vw wide (46vw and bottom right on a phone); hidden while empty; the video makes room for it
  timeline    js/timeline.js: .frame .t .playing .beat .seek(f) .play() .pause() .xOf(f) (viewport x of a frame)
  frame, beat                                 current frame; null | {frame, kind, label, phase 0..1} while playback rests on an event
  theme       everything exported by js/theme.js: C (colours), ramp(v), rampRGB(v), rgba(hex,a), font(px,style), ease
  reducedMotion, compact                      booleans; compact = phone layout
  foot, relayout()                            css px kept free between the video and the words; call relayout() after changing it outside mount()
  refreshCurve()                              ask the shell to call curve() again

Cleaned for you on unmount: ctx.group (geometries, materials, textures), ctx.panel, overlay, stage.style, frozen clouds, cloud.visible,
every onRender / onPointer subscription made during the mount, view target.
A module that throws is reported once in the console and never takes the page down.

URL: #case/metric/frame (frame given = start paused there).  ?dev lists the fixture.  ?still = no idle sway (stable screenshots).
Tests: window.demo = {stage, timeline, case, ctx, metric, open(case,metric,frame), idle() -> Promise when everything is loaded and mounted}
Keys: space, left/right (shift = 10), up/down case, 1-5 metric, V lens, R view, E event, ? legend
================================================================================================================= */
import * as THREE from 'three';
import * as theme from './theme.js';
import { Case, loadIndex } from './data.js';
import { Stage } from './stage.js';
import { Timeline } from './timeline.js';

const { ICONS, METRICS, ramp, C } = theme;
const $ = s => document.querySelector(s), el = (t, p = {}, ...kids) => { const e = Object.assign(document.createElement(t), p); e.append(...kids); return e; };
const Q = new URLSearchParams(location.search), mqCompact = matchMedia('(max-width: 760px) and (min-height: 421px)'), mqMotion = matchMedia('(prefers-reduced-motion: reduce)');
const FOLD = ['robot', 'object', 'contact'], START = ['gr1-toast', 'robot'];   // metrics that show the video's own surface; what the bare address opens
const EMBED = Q.has('embed');      // inside the project page: the page has the case list and the laws, and keeps its own scrolling
const FIXTURE = { id: '_fixture', title: 'Fixture', generator: 'dev', thumb: 'cases/_fixture/thumb.webp' };

let stage, timeline, cases = [], kase = null, metric = null, ctx = null, ready = false, token = 0, wanted = null, lastPick = 'robot', loading = null;
/** a case may name the metrics it is shown with (index.json `show`, first = the one it opens with); ?all shows every one */
const allow = (k, id) => !!k && k.has(id) && !!modules[id] && (!k.show || k.show.includes(id)), opening = (k, want) => [want, ...(k.show || []), ...METRICS.map(m => m.id)].find(id => allow(k, id));
const modules = {}, broken = new Set();
const warn = (where, e) => { const k = `${metric}:${where}`; if (!broken.has(k)) { broken.add(k); console.error(`[${metric}] ${where}`, e); } };

/* ---------------------------------------------------------------- layout */
function layout() {
  if (!ctx && stage.flat) return;                                       // between two cases of a 2D metric the picture keeps its place
  const head = $('#head').getBoundingClientRect(), strip = $('#strip').getBoundingClientRect(), deck = $('#deck').getBoundingClientRect(), panel = $('#panel');
  const small = mqCompact.matches, m = small ? 0 : 20, x0 = small ? 0 : strip.right + m, y0 = small ? strip.bottom + 6 : head.bottom, y1 = deck.top - (small ? 6 : 14) - (ctx?.foot || 0);
  let x1 = small ? innerWidth : innerWidth - 28; if (!small && panel.childElementCount) x1 = panel.getBoundingClientRect().left - 24;
  stage.setArea({ x: x0, y: y0, w: Math.max(80, x1 - x0), h: Math.max(80, y1 - y0) }); for (const t of METRICS) paintTab(t.id);
}

/* ---------------------------------------------------------------- frames */
let shown = -1;
function show(f, from) {
  const k = kase; k.frames.focus = f;
  if (!k.frames.has(f)) { wanted = f; k.frames.ensure(f).then(() => { if (kase === k && wanted === f) show(f, from); }, () => {}); k.frames.pump(f); return; }
  wanted = f; shown = f; stage.setFrame(f); k.frames.pump(f); if (ctx) ctx.frame = f;
  if (ready) try { modules[metric].update(f, ctx); } catch (e) { warn('update', e); }
  $('#time').setAttribute('aria-valuenow', f); if (from !== 'play') hash();
}
let hashT; const hash = () => { if (EMBED) return; clearTimeout(hashT); hashT = setTimeout(() => { if (kase) history.replaceState(null, '', `${location.search}#${kase.id}/${metric}${timeline.playing ? '' : '/' + timeline.frame}`); }, 160); };

/* ---------------------------------------------------------------- metric */
function unmount() {
  if (!ctx) return; try { modules[metric]?.unmount?.(ctx); } catch (e) { warn('unmount', e); }
  ready = false; ctx.alive = false; for (const off of ctx.subs) off(); ctx.group.removeFromParent();
  ctx.group.traverse(o => { o.geometry?.dispose(); for (const m of [].concat(o.material || [])) { for (const v of Object.values(m)) if (v?.isTexture) v.dispose(); m.dispose(); } });
  for (const f of [...stage.frozen]) f.dispose(); stage.style.reset(); if (stage.cloud) stage.cloud.visible = true; $('#panel').replaceChildren(); $('#panel').removeAttribute('style'); $('#panel').className = ''; ctx = null;
}
async function setMetric(id, { view = true } = {}) {
  const k = kase; if (!allow(k, id)) return; if (id === metric && ctx?.case === k) return;
  unmount(); metric = id; stage.flat = !!modules[id].flat; document.body.classList.toggle('flat', stage.flat); const mod = modules[id], subs = [], c = Object.create(null), sub = f => cb => { const off = f.call(stage, cb); subs.push(off); return off; };
  paintTabs(); $('#legend').hidden = true; $('#help').setAttribute('aria-expanded', false); $('#help').style.visibility = mod.legend?.length ? '' : 'hidden';
  timeline.setCurve({}, null); score(null); hash();
  const data = await k.loadMetric(id).catch(() => undefined); if (kase !== k || metric !== id || ctx) return; if (!data) { paintTabs(); return; }
  const group = new THREE.Group(); stage.marks.add(group);
  Object.assign(c, { case: k, data, group, subs, alive: true, theme, timeline, frame: timeline.frame, reducedMotion: mqMotion.matches, compact: mqCompact.matches, foot: 0, relayout: () => { if (ctx === c) layout(); }, panel: $('#panel'), overlay2d: { canvas: stage.overlay, g: stage.g }, refreshCurve: () => curve(k, id) });
  c.stage = new Proxy(stage, { get: (t, p) => p === 'onRender' ? sub(t.onRender) : p === 'onPointer' ? sub(t.onPointer) : p === 'group' ? group : typeof t[p] === 'function' ? t[p].bind(t) : t[p], set: (t, p, v) => (t[p] = v, true) });
  Object.defineProperty(c, 'beat', { get: () => timeline.beat }); ctx = c; curve(k, id);
  const v = { lens: 1, ...mod.view }, { lens, ...pose } = v; stage.defaultView = pose; stage.wantLens = lens;
  if (view) { stage.resetView(k.opened ? 800 : 0); if (stage.fitted) stage.setLens(lens, 900); }
  try { await mod.mount(c); } catch (e) { if (c.alive && e.name !== 'AbortError') warn('mount', e); } if (!c.alive) return;
  ready = true; if (hint.due && !stage.flat && k.opened) hint(1200); layout(); try { mod.update(timeline.frame, c); } catch (e) { warn('update', e); } stage.invalidate();
}
function curve(k, id) {
  let r = { values: null, events: [] }; try { r = modules[id].curve(k) || r; } catch (e) { warn('curve', e); }
  (k.curves ||= {})[id] = r; const m = k.meta.metrics?.[id], none = NULL_IS_CALM.includes(id) && m && (k[id]?.event ?? m.event) == null; let ev = none ? [] : r.events || [];
  if (!ev.length && !none && m && Number.isFinite(m.event) && id !== 'contact') ev = [{ frame: m.event, kind: '' }];
  r.fail = ev.some(e => !e.calm && (!e.color || e.color === C.red)); if (id === metric && k === kase) { timeline.setCurve({ values: r.values, events: ev }, m?.human || null); score(m, r.fail); } paintTab(id); paintMarks(k);
}
const NULL_IS_CALM = ['robot', 'solidity'];
/** where the clip stands in the benchmark; only a clip whose own signal fails says "worst N%" */
function score(m, fail) {
  const b = $('#score b'), s = $('#score span'), rank = m?.rank ?? null, n = 20, tell = fail && rank >= .5, at = rank === null || (!fail && rank >= .5) ? -1 : Math.min(n - 1, Math.floor(rank * n));
  b.innerHTML = tell ? `<small>worst</small>${Math.max(1, Math.round((1 - rank) * 100))}<i>%</i>` : ''; $('#score').classList.toggle('quiet', !tell);
  s.replaceChildren(...(rank === null ? [] : Array.from({ length: n }, (_, i) => el('i', { className: i === at ? 'at' : '' })))); s.style.setProperty('--c', ramp(tell ? rank : rank * .5));
}
/** five marks beside each case: which metrics fail there */
function paintMarks(k) {
  const box = $(`.case[data-id="${k.id}"] .marks`); if (!box) return;
  METRICS.forEach((m, i) => { const c = k.curves?.[m.id]; if (c) box.children[i].style.background = c.fail ? ramp(Math.max(.5, k.meta.metrics?.[m.id]?.rank ?? 1)) : ''; });
}

/** the viewer's own choice, kept across cases that lack the metric */
const pick = id => { if (allow(kase, id)) { lastPick = id; setMetric(id); } };

/* ---------------------------------------------------------------- tabs, strip */
function buildTabs() {
  $('#tabs').replaceChildren(...METRICS.map((m, i) => { const b = el('button', { className: 'tab', id: 'tab-' + m.id, innerHTML: `${ICONS[m.id]}<span>${m.label}</span><canvas></canvas>`, title: String(i + 1) }); b.setAttribute('role', 'tab'); b.onclick = () => pick(m.id); return b; }));
}
function paintTabs() { for (const { id } of METRICS) { const b = $('#tab-' + id); b.hidden = !!kase?.show && !kase.show.includes(id); b.disabled = !allow(kase, id); b.title = METRICS.filter(m => allow(kase, m.id)).findIndex(m => m.id === id) + 1 || ''; b.setAttribute('aria-selected', id === metric); paintTab(id); } }
/** under each word: that metric's whole clip as one line of colour */
function paintTab(id) {
  const c = $('#tab-' + id)?.querySelector('canvas'); if (!c) return; const w = Math.max(1, Math.round(c.clientWidth * devicePixelRatio)); if (c.width !== w || c.height !== 1) { c.width = w; c.height = 1; }
  const g = c.getContext('2d'); g.clearRect(0, 0, w, 1); g.fillStyle = C.line; g.fillRect(0, 0, w, 1); const V = kase?.curves?.[id]?.values; if (!V) return;
  for (let x = 0; x < w; x++) { const v = V[Math.round(x / w * (V.length - 1))]; if (v != null) { g.fillStyle = ramp(v); g.fillRect(x, 0, 1, 1); } }
}
function buildStrip() {
  $('#strip').replaceChildren(...cases.map(c => {
    const b = el('button', { className: 'case', title: c.title }), pic = el('div', { className: 'pic' }), url = new URL(c.thumb?.includes('/') ? c.thumb : `cases/${c.id}/${c.thumb || 'thumb.webp'}`, location.origin + location.pathname).href; b.dataset.id = c.id; b.setAttribute('aria-label', c.title);
    pic.append(el('img', { src: url, alt: '', loading: 'lazy', draggable: false })); const marks = el('div', { className: 'marks' }, ...METRICS.map((m, i) => { const d = el('i', { hidden: !!c.show && !c.show.includes(m.id) }), v = c.fails?.[i]; if (v != null) d.style.background = ramp(Math.max(.5, v)); return d; })); b.append(pic, marks); b.onclick = () => open(c.id);
    b.onpointerenter = e => { if (e.pointerType !== 'mouse' || mqMotion.matches) return; const v = el('video', { src: `cases/${c.id}/loop.mp4`, muted: true, loop: true, playsInline: true }); v.oncanplay = () => { if (b.matches(':hover')) { pic.append(v); v.play().catch(() => {}); } }; b.vid = v; };
    b.onpointerleave = () => { b.vid?.remove(); if (b.vid) b.vid.src = ''; b.vid = null; }; return b;
  }));
}

/* ---------------------------------------------------------------- case */
async function open(id, want = lastPick, frame = null) {
  const my = ++token; lastPick = want; loading?.dispose(); loading = null; if (kase?.id === id && kase.opened) { if (want !== metric) await setMetric(want); if (frame != null) { timeline.pause(); timeline.seek(frame); } return; }
  for (const b of $('#strip').children) { b.setAttribute('aria-current', b.dataset.id === id); b.classList.toggle('busy', b.dataset.id === id); if (b.dataset.id === id) b.scrollIntoView({ block: 'nearest', inline: 'center' }); }
  const next = new Case(id, { compact: mqCompact.matches || matchMedia('(pointer: coarse)').matches || navigator.deviceMemory <= 4 }), start = frame ?? 0; const entry = cases.find(c => c.id === id); next.view = entry?.view; next.show = entry?.show; loading = next;
  try { await next.open(start); } catch (e) { next.dispose(); if (my !== token) return; $(`.case[data-id="${id}"]`)?.classList.remove('busy'); console.error(e); if (!kase) note('Case missing'); return; }
  if (my !== token) { next.dispose(); return; } loading = null;
  unmount(); metric = null; let old = kase; const had = !!old; kase = next; document.body.classList.remove('loading'); $('#note')?.remove();
  stage.setCase(next); old?.dispose(); old = null; timeline.setCase(next); timeline.ready = f => next.frames.has(f); timeline.buffered = f => next.geomReady(f) && (next.frames.has(f) || !!next.frames.blobs[f]);
  $('#time').setAttribute('aria-valuemax', next.N - 1); $('#what b').textContent = next.meta.title || id; $('#what span').textContent = next.meta.generator || '';
  timeline.t = timeline.frame = Math.min(start, next.N - 1); show(timeline.frame); if (EMBED) parent.postMessage({ roboprobe: 'open', id }, '*'); next.frames.onReady = () => { timeline.dirty = true; };
  let t0 = 0; next.onGeom = () => { const n = performance.now(); if (n - t0 > 60) { t0 = n; timeline.dirty = true; if (!stage.cloud.geomOk) stage.setFrame(Math.max(0, shown)); } };
  timeline.hold = true; if (frame == null) timeline.play(); else timeline.pause(); onState();
  const first = opening(next, want); const mounted = first ? setMetric(first) : (paintTabs(), null);
  next.settled = (async () => {
    await next.geometry; if (kase !== next) return; stage.setFrame(Math.max(0, shown)); stage.fit(); stage.resetView(0); stage.pose.yaw = stage.pose.pitch = 0; const lens = stage.wantLens ?? 1; if (FOLD.includes(metric) && lens > .5) { stage.foldOut(lens, had ? 1700 : 2600); hint(had ? 1900 : 3200); } else { stage.setLens(lens, 1500); hint(2400); } next.opened = true;
    await mounted; if (kase !== next) return; $(`.case[data-id="${id}"]`)?.classList.remove('busy'); if (ready) try { modules[metric].update(timeline.frame, ctx); } catch (e) { warn('update', e); }
    for (const m of METRICS) { if (next.show && !next.show.includes(m.id)) continue; const d = await next.loadMetric(m.id).catch(() => null); if (kase !== next) return; if (d && modules[m.id] && !next.curves?.[m.id]) curve(next, m.id); paintTabs(); }
    if (metric === null || !next.has(metric)) { const m = opening(next, want); if (m) { metric = null; await setMetric(m); } }
    timeline.dirty = true;
  })().catch(e => { if (e.name === 'AbortError') return; console.error(e); if (kase === next) timeline.hold = false; });      // no geometry: the flat video still plays
}
function note(t) { ($('#note') || document.body.appendChild(el('div', { id: 'note' }))).textContent = t; }
function onState() { const b = $('#play'); b.innerHTML = timeline.playing ? ICONS.pause : ICONS.play; b.setAttribute('aria-label', timeline.playing ? 'Pause' : 'Play'); hash(); }

/** once per visit, wordless: the picture turns, the time bar slides. The first real drag ends it */
let hintT; const HINT = 'roboprobe-hint';
function hint(ms) {
  if (stage.flat) { hint.due = true; return; } hint.due = false;          // nothing to turn in 2D: it waits for the first 3D metric
  if (Q.has('still') || hint.done) return; try { if (sessionStorage.getItem(HINT)) { hint.done = true; return; } } catch { /* private mode */ }
  clearTimeout(hintT); hintT = setTimeout(() => { if (hint.done || stage.touched) return; $('#hint').classList.add('on'); timeline.hint = true; timeline.dirty = true; hintT = setTimeout(endHint, 9000); }, ms);
}
function endHint() { if (hint.done) return; hint.done = true; clearTimeout(hintT); $('#hint').classList.remove('on'); timeline.hint = false; timeline.dirty = true; try { sessionStorage.setItem(HINT, 1); } catch { /* private mode */ } }

/* ---------------------------------------------------------------- controls */
function controls() {
  $('#play').onclick = () => timeline.toggle();
  const lens = $('#lens'), rail = lens.querySelector('.rail'); let drag = null;
  lens.addEventListener('pointerdown', e => { lens.setPointerCapture(e.pointerId); drag = { x: e.clientX, moved: false }; });
  lens.addEventListener('pointermove', e => { if (!drag) return; if (Math.abs(e.clientX - drag.x) > 3) drag.moved = true; if (drag.moved) { const r = rail.getBoundingClientRect(); stage.setLens((e.clientX - r.left) / r.width, 0); } });
  lens.addEventListener('pointerup', () => { if (drag && !drag.moved) stage.setLens(stage.lensTo > .5 ? 0 : 1); drag = null; }); lens.addEventListener('pointercancel', () => { drag = null; });
  for (const s of ['#stage', '#time']) { let at = null; $(s).addEventListener('pointerdown', e => { at = [e.clientX, e.clientY]; }); $(s).addEventListener('pointermove', e => { if (at && Math.hypot(e.clientX - at[0], e.clientY - at[1]) > 8) { at = null; endHint(); } }); $(s).addEventListener('pointerup', () => { at = null; }); }
  $('#help').onclick = legend; addEventListener('pointerdown', e => { if (e.target.closest?.('#legend, #help')) return; $('#legend').hidden = true; $('#help').setAttribute('aria-expanded', false); }, true);
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || /input|select|textarea/i.test(e.target.tagName)) return; const k = e.key, i = cases.findIndex(c => c.id === kase?.id), big = e.shiftKey ? 10 : 1;
    if (k === ' ') { if (e.target.tagName === 'BUTTON') e.target.blur(); if (!e.repeat) timeline.toggle(); }
    else if (e.target.id === 'lens' && (k === 'ArrowLeft' || k === 'ArrowRight')) stage.setLens(stage.lensTo + (k === 'ArrowRight' ? .25 : -.25), 200);
    else if (k === 'ArrowRight') timeline.step(big); else if (k === 'ArrowLeft') timeline.step(-big); else if (k === 'Home') timeline.step(-1e6); else if (k === 'End') timeline.step(1e6);
    else if (EMBED && /^(ArrowDown|ArrowUp|[1-5])$/.test(k)) return;
    else if (k === 'ArrowDown' || k === 'ArrowUp') { const n = cases[(i + (k === 'ArrowDown' ? 1 : -1) + cases.length) % cases.length]; if (n) open(n.id); }
    else if (k >= '1' && k <= '5') { const m = METRICS.filter(x => allow(kase, x.id))[k - 1]; if (m) pick(m.id); } else if (k === 'v' || k === 'V') stage.setLens(stage.lensTo > .5 ? 0 : 1);
    else if (k === 'r' || k === 'R') stage.resetView(); else if (k === 'e' || k === 'E') { const ev = timeline.events[0]; if (ev) { timeline.pause(); timeline.seek(ev.frame); } }
    else if (k === '?' || k === '/') legend(); else return; e.preventDefault();
  });
  addEventListener('resize', layout); new ResizeObserver(layout).observe($('#panel')); mqCompact.addEventListener('change', () => { const m = metric; if (ctx) { unmount(); metric = null; setMetric(m, { view: false }); } else layout(); });
  mqMotion.addEventListener('change', () => { stage.reducedMotion = timeline.reducedMotion = mqMotion.matches; if (ctx) ctx.reducedMotion = mqMotion.matches; });
  addEventListener('hashchange', () => { const [id, m, f] = parse(); if (id) open(id, m || lastPick, f); });
}
function legend() {
  const L = $('#legend'), rows = modules[metric]?.legend; if (!rows?.length) return; if (!L.hidden) { L.hidden = true; $('#help').setAttribute('aria-expanded', false); return; }
  L.innerHTML = rows.map(r => `${r.mark === 'ramp' ? `<div class="ramp">${[0, .25, .5, .75, 1].map(v => `<i style="background:${ramp(v)}"></i>`).join('')}</div>` : r.mark.startsWith('<') ? r.mark : `<div class="dot" style="background:${r.mark}"></div>`}<span>${r.label}</span>`).join(''); L.hidden = false; $('#help').setAttribute('aria-expanded', true);
}
const parse = () => { const [id, m, f] = decodeURIComponent(location.hash.slice(1)).split('/'); return [id || null, METRICS.some(x => x.id === m) ? m : null, f !== undefined && f !== '' && Number.isFinite(+f) ? +f : null]; };

/* ---------------------------------------------------------------- start */
async function main() {
  document.body.classList.toggle('embed', EMBED);
  buildTabs();
  const loaded = Promise.all(METRICS.map(async m => { try { modules[m.id] = (await import(`./metrics/${m.id}.js`)).default; } catch (e) { console.error(`metrics/${m.id}.js`, e); } }));
  timeline = new Timeline($('#time'), { onFrame: show, onState, reducedMotion: mqMotion.matches });
  try { stage = new Stage($('#stage'), $('#overlay'), { reducedMotion: mqMotion.matches, still: Q.has('still'), embed: EMBED }); } catch (e) { console.error(e);
    let again = false; try { again = window.WebGL2RenderingContext && !sessionStorage.getItem('roboprobe-gpu'); if (again) sessionStorage.setItem('roboprobe-gpu', 1); } catch { /* private mode */ }      // the GPU can be busy for a moment: one more try
    if (again) setTimeout(() => location.reload(), 1200); else window.flatVideo ? flatVideo() : note('WebGL off'); return;
  }
  try { sessionStorage.removeItem('roboprobe-gpu'); } catch { /* private mode */ }
  // iOS takes the GPU away from a tab in the background; what was decoded is gone too, so the viewer starts again at the same address
  const again = () => { if (performance.now() > 5000) location.reload(); else { stage.renderer.setClearColor(new THREE.Color(C.paper), 1); stage.invalidate(); } };
  stage.canvas.addEventListener('webglcontextrestored', again); addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(() => { if (stage.renderer.getContext().isContextLost()) again(); }, 1500); });
  const lens = $('#lens'); let lv = -1; controls(); onState();
  cases = await loadIndex(); if (Q.has('all')) for (const c of cases) delete c.show; if (Q.has('dev') || !cases.length) cases = [FIXTURE, ...cases]; buildStrip(); await loaded; layout();
  let last = performance.now(), beating = false; const overlay = (g, now, dt) => { if (!ready || !modules[metric].draw) return false; try { return modules[metric].draw(g, ctx, now, dt); } catch (e) { warn('draw', e); return false; } };
  const loop = now => {
    const dt = Math.min(100, now - last); last = now; if (timeline.hold && kase?.opened && stage.fold.value.x < .45) timeline.hold = false; timeline.tick(now, dt); if (timeline.beat || beating) stage.invalidate(); beating = !!timeline.beat; stage.tick(now, dt, overlay);
    if (stage.lens !== lv) { lv = stage.lens; lens.style.setProperty('--v', lv.toFixed(3)); lens.dataset.at = lv < .5 ? 0 : 1; lens.setAttribute('aria-valuenow', Math.round(lv * 100)); }
    requestAnimationFrame(loop);
  }; requestAnimationFrame(loop);
  window.demo = { stage, timeline, open, setMetric, modules, get case() { return kase; }, get ctx() { return ctx; }, get metric() { return metric; }, get ready() { return ready; },
    async idle() { while (!kase?.settled) await new Promise(r => setTimeout(r, 30)); await kase.settled; while (!ready && metric) await new Promise(r => setTimeout(r, 30)); while (kase.frames.bmp.size < Math.min(kase.N, kase.frames.keep * .7)) await new Promise(r => setTimeout(r, 30)); } };
  const [id, m, f] = parse(); const s = cases.some(c => c.id === START[0]) ? START : [cases[0]?.id, 'robot']; await open(id || s[0], m || (id ? 'robot' : s[1]), f);
}
main();
