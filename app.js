/* ==========================================================================
   Demo wiring: the library does the heavy lifting; this file only controls
   the playground and keeps the two switch instances in sync.
   ========================================================================== */

(function () {
  'use strict';

  if (typeof window.GorgeousThemeSwitch !== 'function') return;

  const GorgeousThemeSwitch = window.GorgeousThemeSwitch;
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

  const palettes = {
    classic: {},
    klein: {
      daySky: '#002FA7',
      nightSky: '#050A2B',
      sun: '#F6C945',
      moon: '#E6E9F5',
      crater: '#9AA5C8',
      star: '#FFFFFF',
      cloud: '#FFFFFF',
      cloudSoft: 'rgba(255, 255, 255, 0.55)',
      glow: '#FFFFFF',
      sunHighlight: '#FFF2B8',
      sunShade: '#5A4000',
      moonHighlight: '#FFFFFF',
      moonShade: '#8B9BC9',
      sunShadow: 'rgba(0, 5, 40, 0.72)',
      moonShadow: 'rgba(10, 15, 50, 0.60)',
      shadow: 'rgba(0, 10, 60, 0.50)',
      rimLine: 'rgba(255, 255, 255, 0.26)',
      focus: '#5B8CFF',
    },
    hermes: {
      daySky: '#F37021',
      nightSky: '#2A160E',
      sun: '#FFD36E',
      moon: '#F2DED1',
      crater: '#C49A85',
      star: '#FFF6E8',
      cloud: '#FFF6EC',
      cloudSoft: 'rgba(255, 246, 236, 0.52)',
      glow: '#FFF6E8',
      sunHighlight: '#FFF0C8',
      sunShade: '#6B3A00',
      moonHighlight: '#FFF8F2',
      moonShade: '#C08B63',
      sunShadow: 'rgba(70, 20, 0, 0.60)',
      moonShadow: 'rgba(50, 20, 10, 0.55)',
      shadow: 'rgba(60, 20, 0, 0.45)',
      rimLine: 'rgba(255, 230, 200, 0.30)',
      focus: '#8A4100',
    },
    morandi: {
      daySky: '#93A1A1',
      nightSky: '#3C4242',
      sun: '#D9C3A5',
      moon: '#D9D4CB',
      crater: '#ABA39A',
      star: '#F7F2E9',
      cloud: '#EFEAE2',
      cloudSoft: 'rgba(239, 234, 226, 0.55)',
      glow: '#F7F2E9',
      sunHighlight: '#F0E3D0',
      sunShade: '#86705C',
      moonHighlight: '#F4F0E9',
      moonShade: '#A79C8E',
      sunShadow: 'rgba(60, 50, 40, 0.50)',
      moonShadow: 'rgba(50, 45, 40, 0.50)',
      shadow: 'rgba(45, 40, 35, 0.40)',
      rimLine: 'rgba(255, 255, 255, 0.24)',
      focus: '#6F6458',
    },
    sage: {
      daySky: '#9CAF88',
      nightSky: '#2F3A2F',
      sun: '#E8D5A3',
      moon: '#DDE6D5',
      crater: '#A9BBA0',
      star: '#F8FBF3',
      cloud: '#F3F6EC',
      cloudSoft: 'rgba(243, 246, 236, 0.55)',
      glow: '#F8FBF3',
      sunHighlight: '#F7EDC7',
      sunShade: '#6A5830',
      moonHighlight: '#F7FAF1',
      moonShade: '#A8BE9A',
      sunShadow: 'rgba(30, 40, 25, 0.55)',
      moonShadow: 'rgba(35, 50, 35, 0.50)',
      shadow: 'rgba(25, 35, 25, 0.40)',
      rimLine: 'rgba(255, 255, 255, 0.26)',
      focus: '#5C704F',
    },
    cyber: {
      daySky: '#00C2FF',
      nightSky: '#08051F',
      sun: '#FF2E9A',
      moon: '#C9A7FF',
      crater: '#7A5CFF',
      star: '#9DFFF9',
      cloud: '#E8FDFF',
      cloudSoft: 'rgba(125, 249, 255, 0.45)',
      glow: '#7DF9FF',
      sunHighlight: '#FFD1EC',
      sunShade: '#5A0030',
      moonHighlight: '#F1E8FF',
      moonShade: '#FF4FD8',
      sunShadow: 'rgba(255, 0, 140, 0.50)',
      moonShadow: 'rgba(120, 0, 255, 0.55)',
      shadow: 'rgba(0, 20, 80, 0.50)',
      rimLine: 'rgba(125, 249, 255, 0.38)',
      focus: '#00D5E8',
    },
    midnight: {
      daySky: '#3c6e9f',
      nightSky: '#0b1020',
      sun: '#f6c945',
      moon: '#dde4f2',
      crater: '#a9b1c7',
      cloud: '#ffffff',
      star: '#ffffff',
      glow: '#ffffff',
      sunHighlight: '#fff4cc',
      sunShade: '#3a2a00',
      moonHighlight: '#ffffff',
      moonShade: '#c9b17a',
      sunShadow: 'rgba(6, 10, 20, 0.72)',
      moonShadow: 'rgba(20, 25, 40, 0.55)',
      shadow: 'rgba(0, 0, 0, 0.55)',
    },
    ember: {
      daySky: '#b9684a',
      nightSky: '#221622',
      sun: '#ffd36b',
      moon: '#f0d9cf',
      crater: '#b98f83',
      cloud: '#fff7f0',
      star: '#fff7f0',
      glow: '#fff7f0',
      sunHighlight: '#fff0c8',
      sunShade: '#3b2400',
      moonHighlight: '#ffffff',
      moonShade: '#d1a88a',
      sunShadow: 'rgba(40, 15, 10, 0.65)',
      moonShadow: 'rgba(40, 25, 30, 0.55)',
      shadow: 'rgba(30, 10, 10, 0.5)',
    },
  };

  const requestedPalette = params.get('palette');
  const initialPalette =
    requestedPalette && palettes[requestedPalette] ? requestedPalette : 'classic';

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
    palette = paletteInput.value;
    const colors = palettes[palette] || {};
    hero.setColors(colors);
    mini?.setColors(colors);
    updateSnippet();
  });

  function applyPalette(name) {
    palette = name;
    paletteInput.value = name;
    const colors = palettes[name] || {};
    hero.setColors(colors);
    mini?.setColors(colors);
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

  applyPalette(initialPalette);
  updateHint();
  updateSnippet();
})();
