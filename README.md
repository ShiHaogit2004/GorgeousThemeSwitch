# GorgeousThemeSwitch

**English** · [简体中文](README-zh.md)

A reusable **day/night theme switch** built with pure SVG: dependency-free, accessible, and available as a **Web Component, React component, and Vue component**.

It is a web reinterpretation of the WPF `ToggleButton` style from [SunnyDesignor / WpfGorgeousThemeSwitch](https://github.com/SunnyDesignor/WpfGorgeousThemeSwitch), turning the fixed control into a configurable web component with options, events, and page-theme integration.

![Day](screenshots/day-switch@2x.png)
![Night](screenshots/night-switch@2x.png)

Night state after auto-fold:

![Auto-folded](screenshots/autofold-night.png)

## Highlights

- **One core, three ways to use it**: a vanilla class, a `<gorgeous-theme-switch>` custom element, and React / Vue adapters.
- **Configurable size and speed**: `size` from 12–320 px (presets 22–110), `speed` from 0.25×–4×; every JS keyframe and CSS transition scales together.
- **Real-page integration**: `syncDocument` maintains `data-theme`, `color-scheme`, optional dark/light classes, and `<meta name="theme-color">`; it also supports localStorage persistence, system preference, and cross-tab sync.
- **Themeable**: 15 built-in palettes via `palette`, plus per-key `colors` overrides and full `--gts-*` CSS variable control.
- **Accessible by default**: `role="switch"`, `aria-checked`, Space/Enter, a visible focus ring, and `prefers-reduced-motion`.
- **Original details preserved**: the 66 → 63 rebound, the moon slide, the secondary cloud bounce, the five staggered stars, and the `42 / 41 / −59` auto-fold geometry.

## Color presets

The core ships with 15 built-in palettes. Pick one with the `palette` option; `colors` overrides individual keys.

```js
const theme = new GorgeousThemeSwitch('#theme', {
  palette: 'navy',
  colors: { sun: '#ffcc00' }, // wins over the preset's sun
});
```

| Group | Preset IDs |
| --- | --- |
| Classics | `classic`, `tiffany`, `bordeaux`, `navy`, `forest`, `champagne`, `bauhaus`, `monochrome` |
| Signature | `klein`, `hermes`, `morandi`, `sage`, `cyber` |
| Mood | `midnight`, `ember` |

The Playground exposes the same list, grouped in the palette select. Priority is **CSS defaults < `palette` < `colors`**. The registry is exported as `COLOR_PRESETS` (along with `PALETTE_GROUPS`) for building your own selector.

![Palette presets](screenshots/palettes.png)

## Try it

Open the **[online Playground](https://shihaogit2004.github.io/GorgeousThemeSwitch/?v=20261207)** — no install required. Adjust size, speed, auto-fold, labels, palette, page theme sync, and persistence, then copy the generated snippet.

## Quick start

### 1. Vanilla / script tag

```html
<link rel="stylesheet" href="dist/gts.css" />
<script src="dist/gts.iife.js"></script>

<div id="theme"></div>
<script>
  const theme = new GorgeousThemeSwitch('#theme', {
    size: 96,
    speed: 1,
    autoFold: true,
    showLabel: true,
    labels: { off: 'Switch to dark', on: 'Switch to light' },
    syncDocument: true,
    persist: true,
    ariaLabel: 'Day/night theme switch',
    onChange: (night) => console.log(night ? 'dark' : 'light'),
  });
</script>
```

The IIFE build registers `<gorgeous-theme-switch>` automatically:

```html
<gorgeous-theme-switch
  size="96"
  auto-fold
  show-label
  label-off="Switch to dark"
  label-on="Switch to light"
  sync-document
  persist
></gorgeous-theme-switch>
```

### 2. ESM

```js
import { GorgeousThemeSwitch, applyPageTheme } from 'gorgeous-theme-switch';
import 'gorgeous-theme-switch/style.css';

const theme = new GorgeousThemeSwitch('#theme', {
  size: 96,
  autoFold: true,
  syncDocument: true,
});
```

For the custom element in an ESM setup, call `GorgeousThemeSwitch.defineElement()` once.

### 3. React

```jsx
import GorgeousThemeSwitch, { useGorgeousTheme } from 'gorgeous-theme-switch/react';
import 'gorgeous-theme-switch/style.css';

function ThemeSwitch() {
  const { switchProps, theme } = useGorgeousTheme({
    persist: true,
    system: true,
    metaThemeColor: true,
  });

  return (
    <GorgeousThemeSwitch
      {...switchProps}
      size={96}
      autoFold
      showLabel
      labels={{ off: 'Switch to dark', on: 'Switch to light' }}
      ariaLabel="Day/night theme switch"
    />
  );
}
```

`useGorgeousTheme` returns `{ night, isDark, theme, setNight, setTheme, toggle, switchProps }`.
Bind `switchProps` to any number of switches to share one page theme.

The component itself can also be used fully controlled:

```jsx
const [dark, setDark] = useState(false);
<GorgeousThemeSwitch checked={dark} onChange={setDark} size={64} />;
```

### 4. Vue

```vue
<script setup>
import GorgeousThemeSwitch, { useGorgeousTheme } from 'gorgeous-theme-switch/vue';
import 'gorgeous-theme-switch/style.css';

const { switchProps } = useGorgeousTheme({ persist: true, system: true });
</script>

<template>
  <GorgeousThemeSwitch
    v-bind="switchProps"
    :size="96"
    auto-fold
    show-label
    :labels="{ off: 'Switch to dark', on: 'Switch to light' }"
  />
</template>
```

`v-model` is supported too:

```vue
<GorgeousThemeSwitch v-model="dark" :size="64" />
```

The Vue `useGorgeousTheme` returns `{ isDark, theme, setTheme, toggle, switchProps }` (`isDark` is a `ref`).

## Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | number \| preset | `'md'` (40) | Component height in px, or `xs` 22 / `sm` 32 / `md` 40 / `lg` 64 / `xl` 96 / `hero` 110. The scene scales from a 100 × 40 design grid. |
| `speed` | number | `1` | Animation speed multiplier, clamped to 0.25–4. |
| `animate` | boolean | `true` | When `false`, state changes jump without keyframes. |
| `respectReducedMotion` | boolean | `true` | Honor `prefers-reduced-motion`; set to `false` to force the full animation. |
| `autoFold` | boolean | `false` | Collapse into a round button when the pointer leaves; expand on hover. |
| `autoFoldDelay` | number | `0` | Delay before folding, in milliseconds. |
| `hover` | boolean | `true` | Sun hover rotation and highlight. |
| `disabled` | boolean | `false` | Disable interaction and lower opacity. |
| `showLabel` | boolean | `false` | Show the text label on the right or left. |
| `label` | boolean \| string | — | `true` uses `labels`; a string renders fixed text. |
| `labels` | `{ on, off }` | `{ on: 'Switch to light', off: 'Switch to dark' }` | Text for the checked and unchecked states. |
| `labelPosition` | `'right' \| 'left'` | `'right'` | Label position. |
| `labelSize` | number | auto | Font size; defaults to `clamp(11px, size × 0.36, 48px)`. |
| `labelGap` | number | auto | Gap between label and switch; defaults to `size × 0.3`. |
| `labelWeight` | number \| string | `500` | Label font weight. |
| `labelColor` | string | `inherit` | Label color. |
| `checked` | boolean | — | Controlled value in the React/Vue adapters; for the vanilla core it is an initial value, then use `setChecked` / `setOptions`. |
| `defaultChecked` | boolean | `false` | Initial value for uncontrolled usage. |
| `initialTheme` | `'light' \| 'dark' \| 'system'` | — | Initial theme; takes precedence over `defaultChecked`. |
| `system` | boolean | `false` | Start from `prefers-color-scheme`. |
| `followSystem` | boolean | `false` | Keep following system theme changes until the user interacts. |
| `palette` | string | — | Built-in palette ID, e.g. `navy`, `tiffany`, `klein`. See [Color presets](#color-presets). |
| `colors` | object | — | Per-key color overrides; wins over `palette`. See the color table below. |
| `className` | string | — | Added to the internal `<button class="gts">`. |
| `style` | object \| string | — | Inline style for the internal button. |
| `id` | string | — | ID for the internal button. |
| `ariaLabel` | string | `'Theme switch'` | Accessible name of the switch. |
| `syncDocument` | boolean | `false` | Sync the page theme. |
| `themeTarget` | Element \| selector | `<html>` | Element to sync. |
| `themeAttribute` | string | `'data-theme'` | Attribute to set; pass an empty string to disable. |
| `darkClass` / `lightClass` | string | — | Optional classes toggled on the target. |
| `colorScheme` | boolean | `true` | Sync `color-scheme` on the target. |
| `metaThemeColor` | boolean \| `{ light, dark }` | `false` | Update `<meta name="theme-color">`. |
| `persist` | boolean | `false` | Remember the theme in localStorage. |
| `storageKey` | string | `'gorgeous-theme'` | localStorage key. |
| `syncTabs` | boolean | `true` | Sync across tabs when persistence is enabled. |
| `onChange` | `(night, api) => void` | — | Called when the state changes. |
| `onBeforeChange` | `(next, api) => boolean \| void` | — | Return `false` to cancel the change (used by controlled adapters). |
| `onFoldChange` | `(collapsed, api) => void` | — | Called when folding/unfolding. |
| `onReady` | `(api) => void` | — | Called after initialization. |

Presets: `xs` 22, `sm` 32, `md` 40, `lg` 64, `xl` 96, `hero` 110. Numeric sizes are clamped to 12–320.

The initial state is resolved in this order: explicit `checked` → persisted value → `initialTheme` → system preference → `defaultChecked` → light.

## Methods and events

Instance methods:

```js
theme.toggle();
theme.setChecked(true);
theme.setTheme('dark');
theme.setSize(72);
theme.setSpeed(1.5);
theme.setAutoFold(true, 300);
theme.setDisabled(true);
theme.setPalette('navy');
theme.setColors({ nightSky: '#0b1020', sun: '#ffd166' });
theme.setOptions({ autoFold: true, showLabel: true });
theme.destroy();

theme.checked; // boolean
theme.theme;   // 'light' | 'dark'
theme.element; // internal button
```

DOM events:

- `change` (on the internal button, bubbles): `event.detail = { checked, theme, instance, source }`
- `foldchange` (on the internal button, bubbles): `{ collapsed, instance }`
- `gorgeousthemechange` (on `document`, only while `syncDocument` is active): `{ theme, night }`

React refs and Vue `expose` provide the same methods; React also exposes `ref.current.instance`.

## Page theme integration

The switch only owns the day/night scene; page colors stay in your CSS. A recommended setup:

```css
:root {
  --bg: #ffffff;
  --text: #121419;
  --muted: #626a79;
}

html[data-theme='dark'] {
  --bg: #1c1c1c;
  --text: #f3f4f6;
  --muted: #a2a8b4;
  color-scheme: dark;
}

body {
  background: var(--bg);
  color: var(--text);
  transition: background-color 600ms ease, color 600ms ease;
}
```

With `syncDocument: true`, the switch maintains `html[data-theme]` and `color-scheme`; the page just responds to the attribute.
To use classes instead of an attribute, pass `themeAttribute: ''` and `darkClass: 'dark'`. To sync a local container instead of the document, pass `themeTarget: '#app'`.

Persistence and system preference:

```js
new GorgeousThemeSwitch('#theme', {
  syncDocument: true,
  persist: true,
  storageKey: 'my-app-theme',
  system: true,        // follow the system theme when nothing is stored
  followSystem: true,  // keep following OS changes until the user interacts
  metaThemeColor: { light: '#ffffff', dark: '#141414' },
});
```

## Color variables

Every `colors` key maps to a CSS variable:

| Key | CSS variable | Default |
| --- | --- | --- |
| `daySky` | `--gts-day-sky` | `#4685c0` |
| `nightSky` | `--gts-night-sky` | `#171e33` |
| `sun` | `--gts-sun` | `#f3c62b` |
| `moon` | `--gts-moon` | `#c4c9d4` |
| `crater` | `--gts-crater` | `#9a9fb2` |
| `star` | `--gts-star` | `#ffffff` |
| `cloud` | `--gts-cloud` | `#ffffff` |
| `cloudSoft` | `--gts-cloud-soft` | `rgba(255,255,255,.533)` |
| `glow` | `--gts-glow` | `#ffffff` |
| `sunHighlight` | `--gts-sun-hi` | `#fff5ce` |
| `sunShade` | `--gts-sun-shade` | `#4d3a00` |
| `moonHighlight` | `--gts-moon-hi` | `#ffffff` |
| `moonShade` | `--gts-moon-shade` | `#c9ae6a` |
| `sunShadow` | `--gts-sun-shadow` | `rgba(19,27,38,.62)` |
| `moonShadow` | `--gts-moon-shadow` | `rgba(42,47,58,.5)` |
| `shadow` | `--gts-shadow` | `rgba(16,26,43,.55)` |
| `rimLine` | `--gts-rim-line` | `rgba(92,97,112,.32)` |
| `focus` | `--gts-focus` | `#8a6c00` |

You can also override them directly in your own CSS:

```css
.my-theme .gts {
  --gts-night-sky: #0b1020;
  --gts-sun: #ffd166;
}
```

## Custom element attributes

`<gorgeous-theme-switch>` supports:

`checked`, `default-checked`, `size`, `speed`, `auto-fold`, `auto-fold-delay`, `show-label`, `label`, `label-on`, `label-off`, `label-left`, `sync-document`, `persist`, `storage-key`, `disabled`, `animate`, `hover` / `no-hover`, `aria-label`, `theme-attribute`, `dark-class`, `light-class`, `meta-theme-color`, `initial-theme` / `theme`, `palette`, and `colors` (JSON string).

Attribute changes are applied to the existing instance through `setOptions`; the `checked` attribute reflects the internal state. For complex configuration, prefer the JS class or a React/Vue adapter.

## Demo and examples

Open the [online Playground](https://shihaogit2004.github.io/GorgeousThemeSwitch/?v=20261207) or `index.html` at the repository root to run the full demo (screenshots: [day page](screenshots/day-page.png) / [night page](screenshots/night-page.png)). The bundled demo UI is in Chinese, but the component API and examples are language-neutral.


Real-page examples:

```bash
# React
cd examples/react
npm install
npm run dev

# Vue (in another terminal)
cd examples/vue
npm install
npm run dev
```

The examples use `file:../..` to consume the local build; make sure the root `dist/` is current.

## Build and files

```bash
npm install
npm run build
```

Output:

```
dist/gts.iife.js    # script tag / custom element, global GorgeousThemeSwitch
dist/gts.esm.js     # ESM core
dist/gts.cjs        # CJS core
dist/react.js       # React adapter (external: react)
dist/react.cjs
dist/vue.js         # Vue adapter (external: vue)
dist/vue.cjs
dist/gts.css        # component styles
```

Source:

```
src/core/gts-core.js      # core class, options, page theme, custom element
src/core/palettes.js    # built-in color presets
src/core/scene.js         # SVG scene translated from XAML
src/core/gts-core.css     # component styles (gts- prefix, no global leakage)
src/react/GorgeousThemeSwitch.jsx
src/vue/GorgeousThemeSwitch.js
src/browser.js            # IIFE entry
build.mjs                 # esbuild build script
index.html / styles.css / app.js  # demo page
examples/                 # React / Vue real-page examples
```

The demo page also works over `file://`; alternatively run `npx serve .`.
Query parameters: `?theme=night`, `?autofold=1`, `?persist=1`, `?palette=navy` (any ID from the Color presets table).

## Accessibility

- `role="switch"` plus `aria-checked`; the control is a native `<button>`.
- Space / Enter toggles; keyboard focus keeps the switch expanded.
- Visible focus ring; `aria-label` is configurable.
- Honors `prefers-reduced-motion` by default, with a per-instance override.
- Color contrast remains under the page author's control; the component only owns the scene.

## Re-creation notes

- Geometry: 100 × 40 design coordinates, 33 × 33 sun/moon, thumb starting at X=4, travel 4 → 66 → 63.
- Keyframes: sky 0.6 s, moon 0.6–1.3 s, clouds rebound for up to 3.6 s, five stars twinkle through 3.6 s.
- Auto-fold: widths 42 / 41, scene offset −59, 0.5 s.
- The original repository's June 2024 "performance improvement" changed the sun/moon highlights from a solid fill + `BlurEffect` to gradient paths without blur; the README imagery there corresponds to the earlier, softer version. This project follows the soft rim highlights in that imagery, rebuilding them with rim-aligned gradient strokes and blur, and exposes the scene parameters as options.

## Credits

- Original control and vector paths: [SunnyDesignor / WpfGorgeousThemeSwitch](https://github.com/SunnyDesignor/WpfGorgeousThemeSwitch) (MIT).
- This project is the web reinterpretation and abstraction layer.
- Real-page examples: [`examples/react`](examples/react/src/App.jsx) and [`examples/vue`](examples/vue/src/App.vue).

## License

MIT
