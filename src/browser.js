import {
  GorgeousThemeSwitch,
  applyPageTheme,
  resolveInitialChecked,
  SIZE_PRESETS,
  COLOR_PRESETS,
  PALETTE_GROUPS,
  PALETTE_IDS,
} from './core/gts-core.js';

Object.assign(GorgeousThemeSwitch, {
  applyPageTheme,
  resolveInitialChecked,
  SIZE_PRESETS,
  COLOR_PRESETS,
  PALETTE_GROUPS,
  PALETTE_IDS,
});

// Register the optional <gorgeous-theme-switch> element.
GorgeousThemeSwitch.defineElement();

if (typeof window !== 'undefined') {
  window.GorgeousThemeSwitch = GorgeousThemeSwitch;
}

export default GorgeousThemeSwitch;
