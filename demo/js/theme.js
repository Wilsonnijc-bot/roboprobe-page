// Shared colours, error ramp and icons. Import from here (or use ctx.theme) so every metric speaks the same visual language.

export const C = {
  paper: '#f6f5f1', ink: '#1b1d21', soft: '#6d7076', faint: '#b4b3ac', line: '#dcdad2',
  calm: '#cfd6dc', amber: '#f2a33a', red: '#e0322b',
  rigid: '#2f6fed', object: '#11a08a', robot: '#55636f', source: '#7a5af8',
};

const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const STOPS = [hex(C.calm), hex(C.amber), hex(C.red)];
const LUT = new Uint8ClampedArray(256 * 3);
for (let i = 0; i < 256; i++) {
  const t = i / 255 * 2, k = Math.min(1, Math.floor(t)), f = t - k;
  for (let c = 0; c < 3; c++) LUT[i * 3 + c] = STOPS[k][c] + (STOPS[k + 1][c] - STOPS[k][c]) * f;
}
const CSS = Array.from({ length: 256 }, (_, i) => `rgb(${LUT[i * 3]},${LUT[i * 3 + 1]},${LUT[i * 3 + 2]})`);
const idx = v => Math.max(0, Math.min(255, Math.round((v || 0) * 255)));

/** error 0..1 -> css colour */
export const ramp = v => CSS[idx(v)];
/** error 0..1 -> [r,g,b] 0..1 in sRGB (use THREE.Color().setRGB(...rampRGB(v), THREE.SRGBColorSpace) for three materials) */
export const rampRGB = v => { const i = idx(v) * 3; return [LUT[i] / 255, LUT[i + 1] / 255, LUT[i + 2] / 255]; };
/** css hex -> [r,g,b] 0..1 sRGB */
export const rgb = h => hex(h).map(v => v / 255);
/** css hex + alpha -> rgba() */
export const rgba = (h, a) => `rgba(${hex(h).join(',')},${a})`;
/** GLSL: vec3 ramp(float v), sRGB out */
export const RAMP_GLSL = `vec3 ramp(float v){ v=clamp(v,0.,1.)*2.;
  const vec3 a=vec3(${STOPS[0].map(v => (v / 255).toFixed(4))}), b=vec3(${STOPS[1].map(v => (v / 255).toFixed(4))}), c=vec3(${STOPS[2].map(v => (v / 255).toFixed(4))});
  return v<1.?mix(a,b,v):mix(b,c,v-1.); }`;

export const FONT = getComputedStyle(document.documentElement).getPropertyValue('--face').trim() || 'Georgia, serif';
/** canvas font string in the page's one typeface: font(13), font(13,'italic') */
export const font = (px, style = '') => `${style} ${px}px ${FONT}`.trim();

export const ease = {
  out: t => 1 - (1 - t) ** 3, inOut: t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2,
};

const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ICONS = {
  robot: svg('<path d="M4 20.5h6M7 20.5v-6"/><circle cx="7" cy="12.4" r="2"/><path d="m8.5 11 5.6-4.7"/><circle cx="15.7" cy="5" r="2"/><path d="m16.6 6.8 1.9 4.4M16 14.5l.4-2.4 2.2-.9 2 1.3-.1 2.4"/>'),
  object: svg('<path d="M4 7.6 12 3.5l8 4.1v8.6l-8 4.3-8-4.3z"/><path d="M4 7.6c3.2.2 5.3 2 8 4.2 2.4-2.6 4.8-3.6 8-4.2M12 11.8c-1.6 3.2 1.2 5.200 0 8.700"/>'),
  contact: svg('<circle cx="5.500" cy="12" r="2.700"/><circle cx="18.500" cy="12" r="2.700"/><path d="M8.800 12h1.400M13.800 12h1.400M12 6.500v2M12 15.500v2"/>'),
  solidity: svg('<rect x="3.500" y="3.500" width="11.500" height="11.500" rx="1"/><rect x="9" y="9" width="11.500" height="11.500" rx="1"/><path d="M9 9h6v6H9z" fill="currentColor" stroke="none"/>'),
  persistence: svg('<rect x="3" y="7" width="10" height="10" rx="1" stroke-dasharray="1.900 2.400"/><path d="M11 7h9a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-9"/><path d="M11 7v10"/>'),
  play: svg('<path d="M8 5.200v13.600L18.800 12z" fill="currentColor"/>'),
  pause: svg('<path d="M8.500 5.500v13M15.500 5.500v13" stroke-width="2.600"/>'),
};

export const METRICS = [
  { id: 'contact', label: 'Contact' }, { id: 'persistence', label: 'Persistence' }, { id: 'solidity', label: 'Solidity' },      // the order of Figure 2; `fails` in index.json follows it
  { id: 'robot', label: 'Robot' }, { id: 'object', label: 'Object' },
];
