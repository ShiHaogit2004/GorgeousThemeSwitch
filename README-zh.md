# GorgeousThemeSwitch

[English](README.md) · **简体中文**

一个可复用的 **白天 / 黑夜主题开关**：纯 SVG、零依赖、可访问，同时提供 **Web Component / React / Vue** 三种调用方式。

还原自 [SunnyDesignor / WpfGorgeousThemeSwitch](https://github.com/SunnyDesignor/WpfGorgeousThemeSwitch) 的 WPF `ToggleButton` 样式，并把原本固定的控件抽象成了一套带选项、事件和页面主题同步的 Web 组件。

![白天](screenshots/day-switch@2x.png)
![黑夜](screenshots/night-switch@2x.png)

自动折叠后的夜间状态：

![自动折叠](screenshots/autofold-night.png)

## 特性

- **一个核心，三种用法**：原生类 / `<gorgeous-theme-switch>` Web Component / React / Vue 适配层。
- **尺寸、速度可调**：`size` 12–320 px（预设 22–110），`speed` 0.25×–4×，所有关键帧与 CSS 过渡同步缩放。
- **真实页面接入**：`syncDocument` 自动维护 `data-theme`、`color-scheme`、暗色 class 和 `<meta name="theme-color">`；支持 localStorage 持久化、系统主题和跨标签页同步。
- **可自定义配色**：15 套内置 `palette` 预设，配合逐项 `colors` 覆盖和完整的 `--gts-*` CSS 变量。
- **完整交互语义**：`role="switch"`、`aria-checked`、空格/回车、焦点环、`prefers-reduced-motion`。
- **仍然保留原始细节**：66 → 63 的回弹、月亮滑入、云层二次回弹、5 颗星依次闪烁，以及自动折叠的 `42 / 41 / −59` 几何参数。

## 色系

核心内置 15 套配色，通过 `palette` 选项调用；`colors` 可以逐项覆盖预设。

```js
const theme = new GorgeousThemeSwitch('#theme', {
  palette: 'navy',
  colors: { sun: '#ffcc00' }, // 覆盖预设的太阳色
});
```

| 分组 | 预设 ID |
| --- | --- |
| 经典 | `classic`、`tiffany`、`bordeaux`、`navy`、`forest`、`champagne`、`bauhaus`、`monochrome` |
| 风格 | `klein`、`hermes`、`morandi`、`sage`、`cyber` |
| 氛围 | `midnight`、`ember` |

Playground 的“配色”下拉框按同样顺序分组展示。优先级：**CSS 默认值 < `palette` < `colors`**。注册表也导出为 `COLOR_PRESETS`（以及 `PALETTE_GROUPS`），可自行构建选择器。

![色系](screenshots/palettes.png)

## 在线体验

打开 **[在线 Playground](https://shihaogit2004.github.io/GorgeousThemeSwitch/?v=20261207)**，无需安装。可以直接调整尺寸、速度、自动折叠、文字、配色、页面主题同步和持久化，并复制生成的代码片段。

## 快速开始

### 1. 原生 / script 标签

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
    labels: { off: '切换深色', on: '切换浅色' },
    syncDocument: true,
    persist: true,
    ariaLabel: '昼夜主题开关',
    onChange: (night) => console.log(night ? 'dark' : 'light'),
  });
</script>
```

IIFE 构建会自动注册 `<gorgeous-theme-switch>`：

```html
<gorgeous-theme-switch
  size="96"
  auto-fold
  show-label
  label-on="切换浅色"
  label-off="切换深色"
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

在 ESM 环境中使用自定义元素时，调用一次 `GorgeousThemeSwitch.defineElement()`。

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
      labels={{ off: '切换深色', on: '切换浅色' }}
      ariaLabel="昼夜主题开关"
    />
  );
}
```

`useGorgeousTheme` 返回 `{ night, isDark, theme, setNight, setTheme, toggle, switchProps }`。
把 `switchProps` 绑给多个开关即可共享同一份页面主题。

也可以完全受控地使用组件本身：

```jsx
const [dark, setDark] = useState(false);
<GorgeousThemeSwitch checked={dark} onChange={setDark} size={64} />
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
    :labels="{ off: '切换深色', on: '切换浅色' }"
  />
</template>
```

也支持 `v-model`：

```vue
<GorgeousThemeSwitch v-model="dark" :size="64" />
```

Vue 的 `useGorgeousTheme` 返回 `{ isDark, theme, setTheme, toggle, switchProps }`（`isDark` 是 `ref`）。

## Options

| 选项 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `size` | number \| preset | `'md'` (40) | 组件高度（px），或 `xs` 22 / `sm` 32 / `md` 40 / `lg` 64 / `xl` 96 / `hero` 110。内部按 100 × 40 设计坐标缩放。 |
| `speed` | number | `1` | 动画速度倍率，限制在 0.25–4。 |
| `animate` | boolean | `true` | `false` 时立即切换，不播放关键帧。 |
| `respectReducedMotion` | boolean | `true` | 是否遵守 `prefers-reduced-motion`；设为 `false` 可强制播放。 |
| `autoFold` | boolean | `false` | 指针离开后折叠为圆钮，移入展开。 |
| `autoFoldDelay` | number | `0` | 离开后延迟多少毫秒折叠。 |
| `hover` | boolean | `true` | 太阳悬停旋转 + 高光。 |
| `disabled` | boolean | `false` | 禁用交互并降低不透明度。 |
| `showLabel` | boolean | `false` | 显示右侧/左侧文字。 |
| `label` | boolean \| string | — | `true` 使用 `labels`；传字符串则显示固定文案。 |
| `labels` | `{ on, off }` | `{ on: 'Switch to light', off: 'Switch to dark' }` | 选中/未选中时的文字。 |
| `labelPosition` | `'right' \| 'left'` | `'right'` | 文字位置。 |
| `labelSize` | number | 自动 | 文字字号；默认 `clamp(11px, size × 0.36, 48px)`。 |
| `labelGap` | number | 自动 | 文字与开关的间距；默认 `size × 0.3`。 |
| `labelWeight` | number \| string | `500` | 文字字重。 |
| `labelColor` | string | `inherit` | 文字颜色。 |
| `checked` | boolean | — | React/Vue 封装中的受控值；原生核心中作为初始值，之后用 `setChecked` / `setOptions` 更新。 |
| `defaultChecked` | boolean | `false` | 非受控初始状态。 |
| `initialTheme` | `'light' \| 'dark' \| 'system'` | — | 初始主题；优先于 `defaultChecked`。 |
| `system` | boolean | `false` | 初始跟随 `prefers-color-scheme`。 |
| `followSystem` | boolean | `false` | 在用户手动操作前持续跟随系统主题变化。 |
| `palette` | string | — | 内置配色 ID，如 `navy`、`tiffany`、`klein`，见[色系](#色系)。 |
| `colors` | object | — | 逐项覆盖颜色，优先级高于 `palette`；见下方颜色变量。 |
| `className` | string | — | 附加到内部 `<button class="gts">`。 |
| `style` | object \| string | — | 附加到内部按钮的内联样式。 |
| `id` | string | — | 内部按钮 id。 |
| `ariaLabel` | string | `'Theme switch'` | 开关的无障碍名称。 |
| `syncDocument` | boolean | `false` | 同步页面主题。 |
| `themeTarget` | Element \| selector | `<html>` | 同步目标。 |
| `themeAttribute` | string | `'data-theme'` | 同步到的属性，传空字符串可关闭。 |
| `darkClass` / `lightClass` | string | — | 可选地给目标加/移除 class。 |
| `colorScheme` | boolean | `true` | 同步目标元素的 `color-scheme`。 |
| `metaThemeColor` | boolean \| `{ light, dark }` | `false` | 更新 `<meta name="theme-color">`。 |
| `persist` | boolean | `false` | 使用 localStorage 记忆主题。 |
| `storageKey` | string | `'gorgeous-theme'` | localStorage key。 |
| `syncTabs` | boolean | `true` | 开启持久化时，跨标签页同步。 |
| `onChange` | `(night, api) => void` | — | 状态变化。 |
| `onBeforeChange` | `(next, api) => boolean \| void` | — | 返回 `false` 可阻止本次变化（受控封装使用）。 |
| `onFoldChange` | `(collapsed, api) => void` | — | 折叠/展开。 |
| `onReady` | `(api) => void` | — | 初始化完成。 |

预设尺寸：`xs` 22、`sm` 32、`md` 40、`lg` 64、`xl` 96、`hero` 110。数字尺寸会被限制在 12–320。

初始状态按以下顺序解析：显式 `checked` → 已持久化的值 → `initialTheme` → 系统主题 → `defaultChecked` → 浅色。

完整英文文档见 [`README.md`](README.md)。

## 方法与事件

实例方法：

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
theme.element; // 内部 button
```

DOM 事件：

- `change`（内部 button 上，冒泡）：`event.detail = { checked, theme, instance, source }`
- `foldchange`（内部 button 上，冒泡）：`{ collapsed, instance }`
- `gorgeousthemechange`（document 上，仅 `syncDocument` 生效时）：`{ theme, night }`

React ref / Vue expose 提供相同的方法；React 还可以直接拿到 `ref.current.instance`。

## 页面主题接入

组件只负责日月场景，页面颜色仍然由你的 CSS 控制。推荐：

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

打开 `syncDocument: true` 后，开关会维护 `html[data-theme]` 和 `color-scheme`；页面只需要响应属性即可。
如果希望用 class 而不是属性，传 `themeAttribute: ''` + `darkClass: 'dark'`；如果只想同步某个局部容器，传 `themeTarget: '#app'`。

持久化与系统主题：

```js
new GorgeousThemeSwitch('#theme', {
  syncDocument: true,
  persist: true,
  storageKey: 'my-app-theme',
  system: true,        // 没有存储时跟随系统
  followSystem: true,  // 用户手动操作前持续跟随系统
  metaThemeColor: { light: '#ffffff', dark: '#141414' },
});
```

## 颜色变量

`colors` 的 key 和 CSS 变量一一对应：

| key | CSS 变量 | 默认值 |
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

也可以直接在自己的 CSS 中覆盖：

```css
.my-theme .gts {
  --gts-night-sky: #0b1020;
  --gts-sun: #ffd166;
}
```

## 自定义元素属性

`<gorgeous-theme-switch>` 支持：

`checked`、`default-checked`、`size`、`speed`、`auto-fold`、`auto-fold-delay`、`show-label`、`label`、`label-on`、`label-off`、`label-left`、`sync-document`、`persist`、`storage-key`、`disabled`、`animate`、`hover` / `no-hover`、`aria-label`、`theme-attribute`、`dark-class`、`light-class`、`meta-theme-color`、`initial-theme` / `theme`、`palette`、`colors`（JSON 字符串）。

属性变化会通过 `setOptions` 应用到已有实例；`checked` 属性会随内部状态反射。复杂配置建议使用 JS 类或 React/Vue 封装。

## 演示与示例

打开[在线 Playground](https://shihaogit2004.github.io/GorgeousThemeSwitch/?v=20261207)，或直接打开仓库根目录的 `index.html` 运行完整演示页（截图：[白天整页](screenshots/day-page.png) / [夜间整页](screenshots/night-page.png)）。


真实页面示例：

```bash
# React
cd examples/react
npm install
npm run dev

# Vue（另开一个终端）
cd examples/vue
npm install
npm run dev
```

示例通过 `file:../..` 使用本地构建，先确保根目录的 `dist/` 是最新的。

## 构建与文件

```bash
npm install
npm run build
```

会生成：

```
dist/gts.iife.js    # script 标签 / 自定义元素，全局 GorgeousThemeSwitch
dist/gts.esm.js     # ESM 核心
dist/gts.cjs        # CJS 核心
dist/react.js       # React 封装（external: react）
dist/vue.js         # Vue 封装（external: vue）
dist/gts.css        # 组件样式
```

源码：

```
src/core/gts-core.js      # 核心类、选项、页面主题、自定义元素
src/core/palettes.js    # 内置色系预设
src/core/scene.js         # 从 XAML 转写的 SVG 场景
src/core/gts-core.css     # 组件样式（gts- 前缀，无全局污染）
src/react/GorgeousThemeSwitch.jsx
src/vue/GorgeousThemeSwitch.js
src/browser.js            # IIFE 入口
build.mjs                 # esbuild 构建脚本
index.html / styles.css / app.js  # 演示页
examples/                 # React / Vue 真实页面示例
```

演示页直接打开 `index.html` 即可（file:// 也能运行）；也可以 `npx serve .`。
支持 Query 参数：`?theme=night`、`?autofold=1`、`?persist=1`、`?palette=navy`（可用色系表中的任意 ID）。

## 可访问性

- `role="switch"` + `aria-checked`，内部是原生 `<button>`。
- 空格 / 回车切换；键盘聚焦时不会因自动折叠而看不到开关。
- 可见焦点环；`aria-label` 可配置。
- 默认遵守 `prefers-reduced-motion`，也可以在组件级别覆盖。
- 颜色对比度可随页面主题由使用方控制；组件本身只负责场景。

## 复刻说明

- 几何：设计坐标 100 × 40，太阳/月亮 33 × 33，thumb 初始 X=4，行程 4 → 66 → 63。
- 关键帧：天空 0.6 s、月亮 0.6–1.3 s、云层回弹最长 3.6 s、五颗星依次闪烁至 3.6 s。
- 自动折叠：宽度 42 / 41，场景偏移 −59，0.5 s。
- 原仓库 2024-06 的「性能改进」把日月高光从「实色 + BlurEffect」改成了「渐变 Path + 无模糊」；README 的演示图对应更早的柔和版本。本项目以演示图的柔和边缘光为准，用贴边渐变描边 + 模糊重建高光/阴影，并把场景参数全部暴露为选项。

## Credits

- 原控件与全部矢量路径：[SunnyDesignor / WpfGorgeousThemeSwitch](https://github.com/SunnyDesignor/WpfGorgeousThemeSwitch)（MIT）。
- 本项目为 Web 重制与抽象层封装。
- 真实页面示例见 [`examples/`](examples/README.md)。

## License

MIT
