<script setup>
import { ref } from 'vue';
import GorgeousThemeSwitch, { useGorgeousTheme } from 'gorgeous-theme-switch/vue';
import 'gorgeous-theme-switch/style.css';

const { switchProps, theme, toggle } = useGorgeousTheme({
  persist: true,
  system: true,
  syncDocument: true,
  metaThemeColor: true,
});

const size = ref(96);
const autoFold = ref(true);
const showLabel = ref(true);
const labels = { off: '切换深色', on: '切换浅色' };
</script>

<template>
  <div class="page">
    <header class="bar">
      <span class="brand">Acme / appearance</span>
      <span class="status">{{ theme === 'dark' ? 'Night' : 'Day' }} mode</span>
    </header>

    <main class="layout">
      <section class="card hero">
        <p class="kicker">REAL PAGE · THEME SWITCH</p>
        <h1>让页面跟着你的作息切换</h1>
        <p class="lead">
          开关只负责日月场景，页面的背景、文字和卡片颜色继续由 CSS 变量控制。
        </p>

        <div class="switch-stage">
          <GorgeousThemeSwitch
            v-bind="switchProps"
            :size="size"
            :auto-fold="autoFold"
            :show-label="showLabel"
            :labels="labels"
            :label-gap="size * 0.3"
            aria-label="昼夜主题开关"
          />
        </div>

        <p class="hint">
          点击开关，或使用下面的按钮直接切换：页面当前是 <b>{{ theme }}</b>。
        </p>
        <button class="ghost-button" type="button" @click="toggle">
          切换到 {{ theme === 'dark' ? '浅色' : '深色' }}
        </button>
      </section>

      <aside class="card settings">
        <h2>设置</h2>

        <label class="control">
          <span>尺寸 <code>{{ size }}px</code></span>
          <input v-model.number="size" type="range" min="32" max="128" step="4" />
        </label>

        <label class="toggle">
          <input v-model="autoFold" type="checkbox" />
          <span>自动折叠</span>
        </label>

        <label class="toggle">
          <input v-model="showLabel" type="checkbox" />
          <span>显示文字</span>
        </label>

        <p class="note">
          `useGorgeousTheme` 负责持久化、系统主题和 `data-theme` 同步；把
          `switchProps` 绑给任意数量的开关即可共享状态。
        </p>
      </aside>
    </main>
  </div>
</template>
