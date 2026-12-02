# Examples

两个真实页面示例，都通过本地包 `file:../..` 使用构建好的 `dist/`。

## React

```bash
cd examples/react
npm install
npm run dev
```

`src/App.jsx` 使用 `useGorgeousTheme` 管理页面主题、持久化和系统主题，并配了尺寸、自动折叠、显示文字三个控件。

## Vue

```bash
cd examples/vue
npm install
npm run dev
```

`src/App.vue` 使用同一套 `useGorgeousTheme` / `switchProps` 组合式 API，页面样式在 `src/page.css`。

> 如果修改了根目录的 `src/`，先在根目录执行 `npm run build` 重新生成 `dist/`；示例依赖的是 `dist/`。
