// Centralized typography pairings + color palettes for the design-review
// switcher. Applying a pairing/palette writes the CSS variables consumed by
// src/styles/tokens.css and tailwind.config.js — the same mechanism mock 5 used.

export const FONT_PAIRS = {
  barlow: { display: "'Barlow'", body: "'IBM Plex Sans'", label: 'Barlow + IBM Plex Sans' },
  plex: { display: "'IBM Plex Sans'", body: "'IBM Plex Sans'", label: 'IBM Plex Sans' },
  inter: { display: "'Inter'", body: "'Inter'", label: 'Inter' },
  jakarta: { display: "'Plus Jakarta Sans'", body: "'Plus Jakarta Sans'", label: 'Plus Jakarta Sans' },
  // Mock 6 font pairings
  manrope: { display: "'Manrope'", body: "'Inter'", label: 'Manrope + Inter' },
  roboto: { display: "'Roboto Condensed'", body: "'Inter'", label: 'Roboto Condensed + Inter' },
};

export const FONT_OPTIONS = [
  { key: 'barlow', label: 'Barlow + IBM Plex' },
  { key: 'plex', label: 'IBM Plex Sans' },
  { key: 'inter', label: 'Inter' },
  { key: 'jakarta', label: 'Plus Jakarta' },
  { key: 'manrope', label: 'Manrope + Inter' },
  { key: 'roboto', label: 'Roboto Condensed' },
];

// 4 Requested Color Palettes
export const PALETTES = [
  { name: 'Burnt Orange', primary: '#17283B', secondary: '#253142', accent: '#C65319', accentHover: '#A84312', accentText: '#FFFFFF', bg: '#FFFFFF', surface: '#E8EDF1' },
  { name: 'Steel Blue', primary: '#17283B', secondary: '#253142', accent: '#3478A8', accentHover: '#286087', accentText: '#FFFFFF', bg: '#FFFFFF', surface: '#E8EDF1' },
  { name: 'Industrial Amber', primary: '#202A35', secondary: '#35414D', accent: '#E5A323', accentHover: '#CC8E18', accentText: '#202A35', bg: '#FFFFFF', surface: '#F0F2F4' },
  { name: 'Marine Teal', primary: '#142638', secondary: '#263B4D', accent: '#168C89', accentHover: '#11706E', accentText: '#FFFFFF', bg: '#FFFFFF', surface: '#E7EEF0' },
  // Mock 6's fifth palette (accentHover darkened from its accent, as Mock 6 defines no hover shade)
  { name: 'Charcoal + Rust', primary: '#222831', secondary: '#393E46', accent: '#B74732', accentHover: '#9C3B28', accentText: '#FFFFFF', bg: '#FFFFFF', surface: '#ECEFF1' },
];

function hexToRgbTriplet(hex) {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

export function applyFontPair(rootEl, key) {
  const pair = FONT_PAIRS[key] || FONT_PAIRS.barlow;
  rootEl.style.setProperty('--font-display', pair.display);
  rootEl.style.setProperty('--font-body', pair.body);
  return pair;
}

export function applyPalette(rootEl, index) {
  const p = PALETTES[index] || PALETTES[0];
  const vars = [
    ['--color-primary', p.primary],
    ['--color-secondary', p.secondary],
    ['--color-accent', p.accent],
    ['--color-accent-hover', p.accentHover],
    ['--color-accent-text', p.accentText],
    ['--color-bg', p.bg],
    ['--color-surface', p.surface],
  ];
  for (const [name, value] of vars) {
    rootEl.style.setProperty(name, value);
    rootEl.style.setProperty(`${name}-rgb`, hexToRgbTriplet(value));
  }
  return p;
}
