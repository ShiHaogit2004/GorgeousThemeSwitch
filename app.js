/* ==========================================================================
   Demo wiring: the library does the heavy lifting; this file only controls
   the playground and keeps the two switch instances in sync.
   ========================================================================== */

(function () {
  'use strict';

  if (typeof window.GorgeousThemeSwitch !== 'function') return;

  const GorgeousThemeSwitch = window.GorgeousThemeSwitch;
  const COLOR_PRESETS = GorgeousThemeSwitch.COLOR_PRESETS || {};
  const PALETTE_GROUPS = GorgeousThemeSwitch.PALETTE_GROUPS || {};
  const params = new URLSearchParams(window.location.search);
  const storeKey = 'gts-demo';
  const persistFlagKey = 'gts-demo-persist';

  const widthQueries = {
    mobile: window.matchMedia('(max-width: 640px)'),
    tablet: window.matchMedia('(max-width: 900px)'),
  };

  const responsiveSize = () =>
    widthQueries.mobile.matches ? 60 : widthQueries.tablet.matches ? 80 : 96;

  const readFlag = (key, fallback = false) => {
    try {
      const value = window.localStorage.getItem(key);
      return value == null ? fallback : value === '1';
    } catch (error) {
      return fallback;
    }
  };

  const writeFlag = (key, value) => {
    try {
      window.localStorage.setItem(key, value ? '1' : '0');
    } catch (error) {
      /* ignored */
    }
  };

  const initialPersist = readFlag(persistFlagKey, params.get('persist') === '1');
  const initialAutoFold = params.get('autofold') === '1';
  const initialNight = params.get('theme') === 'night';
  let initialSize = responsiveSize();
  let sizeTouched = false;

  const heroHost = document.getElementById('hero-switch');
  const miniHost = document.getElementById('mini-switch');
  const hint = document.querySelector('[data-hint]');
  const sizeInput = document.getElementById('size');
  const sizeOutput = document.getElementById('size-value');
  const speedInput = document.getElementById('speed');
  const speedOutput = document.getElementById('speed-value');
  const autoFoldInput = document.getElementById('autofold');
  const showLabelInput = document.getElementById('showlabel');
  const syncPageInput = document.getElementById('syncpage');
  const persistInput = document.getElementById('persist');
  const animateInput = document.getElementById('animate');
  const paletteInput = document.getElementById('palette');
  const snippet = document.getElementById('snippet');
  const copyButton = document.getElementById('copy-code');

  const requestedPalette = params.get('palette');
  const initialPalette =
    requestedPalette && COLOR_PRESETS[requestedPalette] ? requestedPalette : 'classic';

  let mini = null;
  let palette = initialPalette;

  const hero = new GorgeousThemeSwitch(heroHost, {
    size: initialSize,
    showLabel: true,
    labels: { off: '切换深色', on: '切换浅色' },
    autoFold: initialAutoFold,
    initialTheme: initialNight ? 'dark' : 'light',
    syncDocument: true,
    persist: initialPersist,
    palette: initialPalette,
    storageKey: storeKey,
    metaThemeColor: true,
    ariaLabel: '昼夜主题开关',
    onChange: (night, instance) => {
      if (mini && mini.checked !== night) mini.setChecked(night);
      updateHint();
      updateSnippet();
    },
  });

  mini = new GorgeousThemeSwitch(miniHost, {
    size: 22,
    defaultChecked: hero.checked,
    syncDocument: false,
    palette: initialPalette,
    persist: false,
    ariaLabel: '预览开关',
    onChange: (night) => {
      if (hero.checked !== night) hero.setChecked(night);
    },
  });

  if (initialPersist) {
    writeFlag(persistFlagKey, true);
  }

  /* ------------------------------------------------------------- controls */

  sizeInput.value = String(initialSize);
  sizeOutput.textContent = `${initialSize} px`;
  autoFoldInput.checked = initialAutoFold;
  showLabelInput.checked = true;
  syncPageInput.checked = true;
  persistInput.checked = initialPersist;
  animateInput.checked = true;

  function updateHint() {
    if (!hint) return;
    const synced = hero.options.syncDocument;
    const night = hero.checked;
    if (!synced) {
      hint.textContent = night
        ? '现在是黑夜 · 只切换开关，页面主题未同步'
        : '现在是白天 · 只切换开关，页面主题未同步';
      return;
    }
    hint.textContent = night
      ? '星光已经浮现 · 页面主题已同步'
      : '点击开关切换昼夜 · 页面主题会一起变化';
  }

  function updateSnippet() {
    if (!snippet) return;
    const size = sizeTouched ? Number(sizeInput.value) : initialSize;
    const speed = Number(speedInput.value);
    const autoFold = autoFoldInput.checked;
    const showLabel = showLabelInput.checked;
    const syncDocument = syncPageInput.checked;
    const persist = persistInput.checked;
    const animate = animateInput.checked;

    const lines = [
      "const theme = new GorgeousThemeSwitch('#theme', {",
      `  size: ${size},`,
      `  speed: ${Number(speed.toFixed(2))},`,
      `  autoFold: ${autoFold},`,
      `  showLabel: ${showLabel},`,
      `  palette: '${palette}',`,
    ];
    if (showLabel) {
      lines.push("  labels: { off: '切换深色', on: '切换浅色' },");
    }
    lines.push(`  syncDocument: ${syncDocument},`);
    lines.push(`  persist: ${persist},`);
    if (!animate) lines.push('  animate: false,');
    lines.push("  onChange: (night) => console.log(night),");
    lines.push('});');
    snippet.textContent = lines.join('\n');
  }

  sizeInput.addEventListener('input', () => {
    sizeTouched = true;
    const size = Number(sizeInput.value);
    hero.setSize(size);
    sizeOutput.textContent = `${size} px`;
    updateSnippet();
  });

  speedInput.addEventListener('input', () => {
    const speed = Number(speedInput.value);
    hero.setSpeed(speed);
    mini?.setSpeed(speed);
    speedOutput.textContent = `${speed.toFixed(2).replace(/0$/, '')}×`;
    updateSnippet();
  });

  autoFoldInput.addEventListener('change', () => {
    hero.setAutoFold(autoFoldInput.checked);
    updateSnippet();
  });

  showLabelInput.addEventListener('change', () => {
    hero.setOptions({ showLabel: showLabelInput.checked });
    updateSnippet();
  });

  syncPageInput.addEventListener('change', () => {
    hero.setOptions({ syncDocument: syncPageInput.checked });
    updateHint();
    updateSnippet();
  });

  persistInput.addEventListener('change', () => {
    const enabled = persistInput.checked;
    writeFlag(persistFlagKey, enabled);
    hero.setOptions({ persist: enabled, storageKey: storeKey });
    if (enabled) {
      try {
        window.localStorage.setItem(storeKey, hero.checked ? 'dark' : 'light');
      } catch (error) {
        /* ignored */
      }
    }
    updateSnippet();
  });

  animateInput.addEventListener('change', () => {
    hero.setOptions({ animate: animateInput.checked });
    mini?.setOptions({ animate: animateInput.checked });
    updateSnippet();
  });

  paletteInput.addEventListener('change', () => {
    applyPalette(paletteInput.value);
  });

  function buildPaletteSelect() {
    const groups = new Map();
    Object.entries(COLOR_PRESETS).forEach(([id, preset]) => {
      if (!preset || !preset.colors) return;
      let group = groups.get(preset.group);
      if (!group) {
        const meta = PALETTE_GROUPS[preset.group];
        group = document.createElement('optgroup');
        group.label = meta ? `${meta.labelZh} / ${meta.label}` : preset.group;
        paletteInput.appendChild(group);
        groups.set(preset.group, group);
      }
      const option = document.createElement('option');
      option.value = id;
      option.textContent = `${preset.labelZh} / ${preset.label}`;
      group.appendChild(option);
    });
  }

  function applyPalette(name) {
    if (!COLOR_PRESETS[name]) return;
    palette = name;
    paletteInput.value = name;
    hero.setOptions({ palette: name });
    mini?.setOptions({ palette: name });
    updateSnippet();
  }

  copyButton?.addEventListener('click', async () => {
    const text = snippet?.textContent || '';
    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch (error) {
      try {
        const area = document.createElement('textarea');
        area.value = text;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        copied = document.execCommand('copy');
        document.body.removeChild(area);
      } catch (fallbackError) {
        copied = false;
      }
    }
    if (copyButton) {
      const previous = copyButton.textContent;
      copyButton.textContent = copied ? '已复制' : '请手动复制';
      window.setTimeout(() => {
        copyButton.textContent = previous;
      }, 1200);
    }
  });

  function applyResponsiveSize() {
    if (sizeTouched) return;
    const size = responsiveSize();
    initialSize = size;
    hero.setSize(size);
    sizeInput.value = String(size);
    sizeOutput.textContent = `${size} px`;
    updateSnippet();
  }

  widthQueries.mobile.addEventListener?.('change', applyResponsiveSize);
  widthQueries.tablet.addEventListener?.('change', applyResponsiveSize);

  buildPaletteSelect();
  applyPalette(initialPalette);
  updateHint();
  updateSnippet();
})();
