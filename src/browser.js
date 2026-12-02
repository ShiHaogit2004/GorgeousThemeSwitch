import {
  GorgeousThemeSwitch,
  applyPageTheme,
  resolveInitialChecked,
  SIZE_PRESETS,
} from './core/gts-core.js';

Object.assign(GorgeousThemeSwitch, {
  applyPageTheme,
  resolveInitialChecked,
  SIZE_PRESETS,
});

// Register the optional <gorgeous-theme-switch> element.
GorgeousThemeSwitch.defineElement();

if (typeof window !== 'undefined') {
  window.GorgeousThemeSwitch = GorgeousThemeSwitch;
}

export default GorgeousThemeSwitch;
