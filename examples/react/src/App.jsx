import { useState } from 'react';
import GorgeousThemeSwitch, { useGorgeousTheme } from 'gorgeous-theme-switch/react';
import 'gorgeous-theme-switch/style.css';

const LABELS = { off: '切换深色', on: '切换浅色' };

export default function App() {
  const { switchProps, theme, setTheme } = useGorgeousTheme({
    persist: true,
    system: true,
    syncDocument: true,
    metaThemeColor: true,
  });
  const [size, setSize] = useState(96);
  const [autoFold, setAutoFold] = useState(true);
  const [showLabel, setShowLabel] = useState(true);

  return (
    <div className="page">
      <header className="bar">
        <span className="brand">Acme / appearance</span>
        <span className="status">
          {theme === 'dark' ? 'Night' : 'Day'} mode
        </span>
      </header>

      <main className="layout">
        <section className="card hero">
          <p className="kicker">REAL PAGE · THEME SWITCH</p>
          <h1>让页面跟着你的作息切换</h1>
          <p className="lead">
            开关只负责日月场景，页面的背景、文字和卡片颜色继续由 CSS 变量控制。
          </p>

          <div className="switch-stage">
            <GorgeousThemeSwitch
              {...switchProps}
              size={size}
              autoFold={autoFold}
              showLabel={showLabel}
              labels={LABELS}
              labelGap={size * 0.3}
              ariaLabel="昼夜主题开关"
            />
          </div>

          <p className="hint">
            点击开关，或使用下面的按钮直接切换：页面当前是 <b>{theme}</b>。
          </p>
          <button
            className="ghost-button"
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            切换到 {theme === 'dark' ? '浅色' : '深色'}
          </button>
        </section>

        <aside className="card settings">
          <h2>设置</h2>

          <label className="control">
            <span>尺寸 <code>{size}px</code></span>
            <input
              type="range"
              min="32"
              max="128"
              step="4"
              value={size}
              onChange={(event) => setSize(Number(event.target.value))}
            />
          </label>

          <label className="toggle">
            <input
              type="checkbox"
              checked={autoFold}
              onChange={(event) => setAutoFold(event.target.checked)}
            />
            <span>自动折叠</span>
          </label>

          <label className="toggle">
            <input
              type="checkbox"
              checked={showLabel}
              onChange={(event) => setShowLabel(event.target.checked)}
            />
            <span>显示文字</span>
          </label>

          <p className="note">
            `useGorgeousTheme` 负责持久化、系统主题和 `data-theme` 同步；把这个 hook
            放在应用根部，把 `switchProps` 传给任意数量的开关。
          </p>
        </aside>
      </main>
    </div>
  );
}
