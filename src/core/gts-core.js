/* ==========================================================================
   GorgeousThemeSwitch — framework-agnostic core
   A web reproduction of SunnyDesignor/WpfGorgeousThemeSwitch.
   ========================================================================== */

import { SCENE_TEMPLATE } from './scene.js';
import { COLOR_PRESETS, PALETTE_GROUPS, PALETTE_IDS } from './palettes.js';

export { COLOR_PRESETS, PALETTE_GROUPS, PALETTE_IDS };

const EASE_IN_OUT = 'cubic-bezier(0.455, 0.03, 0.515, 0.955)';
const EASE_OUT = 'cubic-bezier(0.25, 0.46, 0.45, 0.94)';

const TWINKLES = {
  1: [1300, 1900, 2500],
  2: [1600, 2200, 2800],
  3: [2000, 2500, 3100],
  4: [2200, 2700, 3300],
  5: [2600, 3000, 3600],
};

const GLOW_CHECK = [23, 35, 47];
const GLOW_SETTLE = [21, 33, 45];
const CLOUD_CHECK = [34, 26];
const CLOUD_DAY = [
  [
    [0.1667, -6],
    [0.6667, 4],
  ],
  [
    [0.2143, -4],
    [0.6429, 3],
  ],
];

export const SIZE_PRESETS = {
  xs: 22,
  sm: 32,
  md: 40,
  lg: 64,
  xl: 96,
  hero: 110,
};

export const DEFAULT_LABELS = {
  off: 'Switch to dark',
  on: 'Switch to light',
};

const DEFAULTS = {
  size: 'md',
  speed: 1,
  animate: true,
  respectReducedMotion: true,
  autoFold: false,
  autoFoldDelay: 0,
  hover: true,
  disabled: false,

  showLabel: false,
  label: undefined,
  labels: DEFAULT_LABELS,
  labelPosition: 'right',
  labelSize: undefined,
  labelGap: undefined,
  labelWeight: undefined,
  labelColor: undefined,

  checked: undefined,
  defaultChecked: false,
  initialTheme: undefined,
  system: false,
  followSystem: false,

  colors: undefined,
  palette: undefined,
  className: '',
  style: undefined,
  id: '',
  ariaLabel: 'Theme switch',

  syncDocument: false,
  themeTarget: null,
  themeAttribute: 'data-theme',
  darkClass: '',
  lightClass: '',
  colorScheme: true,
  metaThemeColor: false,

  persist: false,
  storageKey: 'gorgeous-theme',
  syncTabs: true,

  onChange: null,
  onBeforeChange: null,
  onFoldChange: null,
  onReady: null,
};

const COLOR_VARS = {
  daySky: '--gts-day-sky',
  nightSky: '--gts-night-sky',
  sun: '--gts-sun',
  moon: '--gts-moon',
  crater: '--gts-crater',
  star: '--gts-star',
  cloud: '--gts-cloud',
  cloudSoft: '--gts-cloud-soft',
  glow: '--gts-glow',
  sunHighlight: '--gts-sun-hi',
  sunShade: '--gts-sun-shade',
  moonHighlight: '--gts-moon-hi',
  moonShade: '--gts-moon-shade',
  sunShadow: '--gts-sun-shadow',
  moonShadow: '--gts-moon-shadow',
  shadow: '--gts-shadow',
  rimLine: '--gts-rim-line',
  focus: '--gts-focus',
};

const META_DEFAULT = {
  light: '#ffffff',
  dark: '#1c1c1c',
};

const canUseDOM = typeof window !== 'undefined' && typeof document !== 'undefined';

let uidCounter = 0;

/* ------------------------------------------------------------------ utils */

const clamp = (value, min, max) => Math.min(max, Math.max(min, Number(value) || 0));

const kebab = (key) => key.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);

function resolveElement(target) {
  if (!canUseDOM || target == null) return null;
  if (typeof target === 'string') return document.querySelector(target);
  if (target instanceof Element) return target;
  return null;
}

function normalizeSize(value) {
  if (typeof value === 'string' && SIZE_PRESETS[value] != null) return SIZE_PRESETS[value];
  const size = Number(value);
  return Number.isFinite(size) && size > 0 ? clamp(size, 12, 320) : SIZE_PRESETS.md;
}

function normalizeOptions(options = {}) {
  const labels = { ...DEFAULT_LABELS, ...(options.labels || {}) };
  return {
    ...DEFAULTS,
    ...options,
    labels,
    size: normalizeSize(options.size ?? DEFAULTS.size),
    speed: clamp(options.speed ?? 1, 0.25, 4),
  };
}

const storage = {
  get(key) {
    if (!canUseDOM) return null;
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  },
  set(key, value) {
    if (!canUseDOM) return;
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      /* ignored */
    }
  },
};

function prefersDark() {
  return Boolean(
    canUseDOM &&
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
  );
}

function reducedMotion() {
  return Boolean(
    canUseDOM &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function storedChecked(key) {
  const value = storage.get(key);
  if (value === 'dark') return true;
  if (value === 'light') return false;
  return null;
}

export function resolveInitialChecked(options = {}) {
  const opts = { ...DEFAULTS, ...options };
  if (typeof opts.checked === 'boolean') return opts.checked;
  if (opts.persist) {
    const stored = storedChecked(opts.storageKey);
    if (stored !== null) return stored;
  }
  if (opts.initialTheme === 'dark') return true;
  if (opts.initialTheme === 'light') return false;
  if (opts.initialTheme === 'system' || opts.system || opts.followSystem) return prefersDark();
  return Boolean(opts.defaultChecked);
}

/* ------------------------------------------------------------ page theme */

/**
 * Apply the theme to a page element (documentElement by default).
 * This is intentionally separate from the switch so it can also be used
 * by a theme provider/hook when no switch is mounted yet.
 */
export function applyPageTheme(night, options = {}) {
  if (!canUseDOM) return night ? 'dark' : 'light';

  const theme = night ? 'dark' : 'light';
  const target =
    resolveElement(options.themeTarget) || document.documentElement;

  if (options.themeAttribute) {
    target.setAttribute(options.themeAttribute, theme);
  }

  if (options.darkClass) target.classList.toggle(options.darkClass, night);
  if (options.lightClass) target.classList.toggle(options.lightClass, !night);

  if (options.colorScheme !== false) {
    target.style.colorScheme = theme;
  }

  if (options.metaThemeColor) {
    const meta =
      options.metaThemeColor === true
        ? META_DEFAULT[theme]
        : options.metaThemeColor[theme] || META_DEFAULT[theme];
    let tag = document.querySelector('meta[name="theme-color"]');
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute('name', 'theme-color');
      document.head.appendChild(tag);
    }
    tag.setAttribute('content', meta);
  }

  document.dispatchEvent(
    new CustomEvent('gorgeousthemechange', {
      detail: { theme, night },
    })
  );

  return theme;
}

/* --------------------------------------------------------------- markup */

function buildButton(prefix) {
  const scene = SCENE_TEMPLATE.split('__UID__').join(prefix);
  return `<button class="gts" type="button" role="switch" aria-checked="false">${scene}<span class="gts__label" data-label></span></button>`;
}

/* ------------------------------------------------------------- component */

export class GorgeousThemeSwitch {
  static defaults = DEFAULTS;

  static mount(target, options = {}) {
    return new GorgeousThemeSwitch(target, options);
  }

  static defineElement(tag = 'gorgeous-theme-switch') {
    return defineGorgeousThemeSwitch(tag);
  }

  constructor(target, options = {}) {
    if (!canUseDOM) {
      throw new Error('GorgeousThemeSwitch can only be created in a browser.');
    }

    this.options = normalizeOptions(options);
    this.host = resolveElement(target);
    if (!this.host) {
      this.host = document.createElement('div');
      this.host.className = 'gts-host';
    }

    this.uid = `gts-${++uidCounter}`;
    this.checked = resolveInitialChecked(this.options);
    this.userInteracted = typeof this.options.checked === 'boolean';
    this.hovered = false;
    this.focused = false;
    this.foldTimer = null;
    this.collapsed = false;
    this.animations = new Set();
    this.twinkles = [];
    this._userClasses = '';
    this._userStyleKeys = new Set();
    this._colorKeys = new Set();
    this._ready = false;

    this.host.insertAdjacentHTML('beforeend', buildButton(`${this.uid}-`));
    this.el = this.host.lastElementChild;

    this.scene = this.el.querySelector('.gts__art');
    this.thumb = this.el.querySelector('[data-thumb]');
    this.sun = this.el.querySelector('[data-sun]');
    this.stars = this.el.querySelector('[data-stars]');
    this.moon = this.el.querySelector('[data-moon]');
    this.gloss = this.el.querySelector('[data-gloss]');
    this.labelEl = this.el.querySelector('[data-label]');
    this.glows = Array.from(this.el.querySelectorAll('[data-glow]'));
    this.clouds = Array.from(this.el.querySelectorAll('[data-cloud]'));
    this.starEls = Array.from(this.el.querySelectorAll('[data-star]'));

    this._queryMotion();
    this._bindEvents();
    this._applyOptions({ initial: true });
    this._renderLabel();
    this._applyState(this.checked, { initial: true, silent: true, animate: false });
    this._applyFold({ initial: true });
    this._ready = true;
    this.options.onReady?.(this);
  }

  /* ------------------------------------------------------------- public */

  toggle() {
    return this.setChecked(!this.checked);
  }

  setChecked(next, { animate = true, silent = false, source = 'api' } = {}) {
    next = Boolean(next);
    if (next === this.checked) return this;

    if (!silent && typeof this.options.onBeforeChange === 'function') {
      const allowed = this.options.onBeforeChange(next, this);
      if (allowed === false) return this;
    }

    this.userInteracted = true;
    this._applyState(next, { silent, animate, source });
    return this;
  }

  setTheme(theme) {
    return this.setChecked(theme === 'dark');
  }

  setSize(size) {
    this.options.size = normalizeSize(size);
    this._applySizing();
    return this;
  }

  setSpeed(speed) {
    this.options.speed = clamp(speed, 0.25, 4);
    this._queryMotion();
    this._applyMotion();
    return this;
  }

  setAutoFold(enabled, delay = this.options.autoFoldDelay) {
    this.options.autoFold = Boolean(enabled);
    if (delay != null) this.options.autoFoldDelay = Math.max(0, Number(delay) || 0);
    this._applyFold();
    return this;
  }

  setDisabled(disabled) {
    this.options.disabled = Boolean(disabled);
    this.el.disabled = this.options.disabled;
    return this;
  }

  setColors(colors = {}) {
    this.options.colors = { ...colors };
    this._applyColors();
    return this;
  }

  setPalette(palette) {
    return this.setOptions({ palette });
  }

  setOptions(next = {}) {
    const previous = this.options;
    const merged = normalizeOptions({ ...previous, ...next });

    // A controlled `checked` may be passed by wrappers.
    const hasChecked = Object.prototype.hasOwnProperty.call(next, 'checked');

    this.options = merged;
    this._applyOptions({ previous });

    if (hasChecked && typeof merged.checked === 'boolean' && merged.checked !== this.checked) {
      this._applyState(merged.checked, { silent: true, animate: true, source: 'options' });
    }

    return this;
  }

  destroy() {
    this._cancelMain();
    this._cancelTwinkles();
    if (this._foldTimer) clearTimeout(this._foldTimer);
    if (this._removeMotionListeners) this._removeMotionListeners();
    if (this._removeSystemListener) this._removeSystemListener();
    if (this._removeStorageListener) this._removeStorageListener();
    if (this.el && this.el.parentNode) this.el.parentNode.removeChild(this.el);
    return this;
  }

  get theme() {
    return this.checked ? 'dark' : 'light';
  }

  get element() {
    return this.el;
  }

  /* ------------------------------------------------------------ internal */

  _applyOptions({ previous } = {}) {
    const opts = this.options;

    if (opts.id) {
      this.el.id = opts.id;
    } else {
      this.el.removeAttribute('id');
    }
    this.el.setAttribute('aria-label', opts.ariaLabel || 'Theme switch');
    this.el.classList.toggle('gts--label-left', opts.labelPosition === 'left');
    this.el.classList.toggle('gts--no-hover', !opts.hover);
    this.el.classList.toggle('gts--no-label', !this._hasLabel());
    this.el.disabled = Boolean(opts.disabled);

    this._applyUserClass();
    this._applyUserStyle(previous);
    this._applySizing();
    this._applyColors();
    this._applyMotion();
    this._renderLabel();

    if (
      previous &&
      (previous.autoFold !== opts.autoFold ||
        previous.autoFoldDelay !== opts.autoFoldDelay)
    ) {
      this._applyFold();
    }

    if (previous && previous.syncDocument !== opts.syncDocument && opts.syncDocument) {
      this._syncPage();
    }
  }

  _hasLabel() {
    const { showLabel, label } = this.options;
    return Boolean(showLabel || label === true || typeof label === 'string');
  }

  _renderLabel() {
    if (!this.labelEl) return;
    const opts = this.options;
    if (!this._hasLabel()) {
      this.labelEl.textContent = '';
      this.el.classList.add('gts--no-label');
      return;
    }
    this.el.classList.remove('gts--no-label');
    this.labelEl.textContent =
      typeof opts.label === 'string'
        ? opts.label
        : this.checked
          ? opts.labels.on
          : opts.labels.off;
    if (opts.labelColor) {
      this.labelEl.style.color = opts.labelColor;
    } else {
      this.labelEl.style.removeProperty('color');
    }
  }

  _applyUserClass() {
    if (this._userClasses) {
      this.el.classList.remove(...this._userClasses.split(/\s+/).filter(Boolean));
    }
    this._userClasses = this.options.className || '';
    if (this._userClasses) {
      this.el.classList.add(...this._userClasses.split(/\s+/).filter(Boolean));
    }
  }

  _applyUserStyle(previous) {
    if (this._userStyleWasString) {
      this.el.style.cssText = '';
      this._userStyleWasString = false;
    }
    if (this._userStyleKeys.size) {
      this._userStyleKeys.forEach((key) => this.el.style.removeProperty(key));
      this._userStyleKeys.clear();
    }
    const style = this.options.style;
    if (!style) return;
    if (typeof style === 'string') {
      this.el.style.cssText = style;
      this._userStyleWasString = true;
      return;
    }
    Object.keys(style).forEach((key) => {
      const value = style[key];
      if (value == null) return;
      const property = key.startsWith('--') ? key : kebab(key);
      this.el.style.setProperty(property, String(value));
      this._userStyleKeys.add(property);
    });
  }

  _applySizing() {
    const size = this.options.size;
    this.el.style.setProperty('--gts-size', `${size}px`);
    this.el.style.setProperty('--gts-scale', String(size / 40));
    if (this.options.labelSize) {
      this.el.style.setProperty('--gts-label-size', `${this.options.labelSize}px`);
    } else {
      this.el.style.removeProperty('--gts-label-size');
    }
    if (this.options.labelGap != null) {
      this.el.style.setProperty('--gts-label-gap', `${this.options.labelGap}px`);
    } else {
      this.el.style.removeProperty('--gts-label-gap');
    }
    if (this.options.labelWeight != null) {
      this.el.style.setProperty('--gts-label-weight', String(this.options.labelWeight));
    } else {
      this.el.style.removeProperty('--gts-label-weight');
    }
  }

  _applyColors() {
    this._colorKeys.forEach((key) => this.el.style.removeProperty(key));
    this._colorKeys.clear();

    const preset = COLOR_PRESETS[this.options.palette]?.colors;
    const colors = { ...(preset || {}), ...(this.options.colors || {}) };
    if (!Object.keys(colors).length) return;

    Object.entries(colors).forEach(([key, value]) => {
      const cssVar = COLOR_VARS[key];
      if (!cssVar || value == null) return;
      this.el.style.setProperty(cssVar, String(value));
      this._colorKeys.add(cssVar);
    });
  }

  _applyMotion() {
    this.noMotion = Boolean(
      !this.options.animate ||
        (this.options.respectReducedMotion && reducedMotion())
    );
    const motion = this.noMotion
      ? 0.0001
      : 1 / clamp(this.options.speed, 0.25, 4);
    this.el.style.setProperty('--gts-motion', String(motion));
    this.motion = motion;
  }

  _duration(ms) {
    return this.noMotion ? 1 : Math.max(1, Math.round(ms / this.options.speed));
  }

  _queryMotion() {
    this._reducedMotionQuery =
      canUseDOM && window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    this._onReducedMotion = () => {
      this._applyMotion();
    };
    if (this._reducedMotionQuery?.addEventListener) {
      this._reducedMotionQuery.addEventListener('change', this._onReducedMotion);
    }
  }

  _removeMotionListeners() {
    if (this._reducedMotionQuery?.removeEventListener) {
      this._reducedMotionQuery.removeEventListener('change', this._onReducedMotion);
    }
  }

  _bindEvents() {
    this._onClick = () => this.toggle();
    this.el.addEventListener('click', this._onClick);

    this._onPointerEnter = () => {
      this.hovered = true;
      this._scheduleFold();
    };
    this._onPointerLeave = () => {
      this.hovered = false;
      this._scheduleFold();
    };
    this._onFocus = () => {
      try {
        this.focused = this.el.matches(':focus-visible');
      } catch (error) {
        this.focused = true;
      }
      this._scheduleFold();
    };
    this._onBlur = () => {
      this.focused = false;
      this._scheduleFold();
    };
    this._onKeyDown = (event) => {
      if (event.key === ' ' || event.key === 'Enter') {
        this.focused = true;
        this._scheduleFold();
      }
    };

    this.el.addEventListener('pointerenter', this._onPointerEnter);
    this.el.addEventListener('pointerleave', this._onPointerLeave);
    this.el.addEventListener('focus', this._onFocus);
    this.el.addEventListener('blur', this._onBlur);
    this.el.addEventListener('keydown', this._onKeyDown);

    this._onStorage = (event) => {
      if (
        !this.options.persist ||
        !this.options.syncTabs ||
        event.key !== this.options.storageKey
      ) {
        return;
      }
      if (event.newValue !== 'dark' && event.newValue !== 'light') return;
      const next = event.newValue === 'dark';
      if (next !== this.checked) {
        this._applyState(next, { silent: false, source: 'storage' });
      }
    };
    window.addEventListener('storage', this._onStorage);
    this._removeStorageListener = () =>
      window.removeEventListener('storage', this._onStorage);

    this._systemQuery =
      canUseDOM && window.matchMedia
        ? window.matchMedia('(prefers-color-scheme: dark)')
        : null;
    this._onSystemTheme = (event) => {
      if (!this.options.followSystem || this.userInteracted) return;
      const next = event.matches;
      if (next !== this.checked) {
        this._applyState(next, { silent: false, source: 'system' });
      }
    };
    if (this._systemQuery?.addEventListener) {
      this._systemQuery.addEventListener('change', this._onSystemTheme);
    }
    this._removeSystemListener = () => {
      if (this._systemQuery?.removeEventListener) {
        this._systemQuery.removeEventListener('change', this._onSystemTheme);
      }
    };
  }

  _applyFold({ initial = false } = {}) {
    const shouldCollapse =
      this.options.autoFold && !this.hovered && !this.focused;
    this._setCollapsed(shouldCollapse, { initial });
  }

  _scheduleFold() {
    if (this._foldTimer) {
      clearTimeout(this._foldTimer);
      this._foldTimer = null;
    }
    if (!this.options.autoFold || this.hovered || this.focused) {
      this._setCollapsed(false);
      return;
    }
    const delay = Math.max(0, Number(this.options.autoFoldDelay) || 0);
    if (delay > 0) {
      this._foldTimer = setTimeout(() => {
        this._foldTimer = null;
        this._applyFold();
      }, delay);
    } else {
      this._applyFold();
    }
  }

  _setCollapsed(next, { initial = false } = {}) {
    if (next === this.collapsed) {
      this.el.classList.toggle('is-collapsed', next);
      return;
    }
    this.collapsed = next;
    this.el.classList.toggle('is-collapsed', next);
    if (!initial && this._ready) {
      this.el.dispatchEvent(
        new CustomEvent('foldchange', {
          bubbles: true,
          detail: { collapsed: next, instance: this },
        })
      );
      this.options.onFoldChange?.(next, this);
    }
  }

  _applyState(next, { initial = false, silent = false, animate = true, source = 'api' } = {}) {
    this.checked = next;
    this.el.classList.toggle('is-night', next);
    this.el.setAttribute('aria-checked', String(next));
    this._renderLabel();

    const instant = initial || !animate || this.noMotion;
    if (instant) {
      this._jumpToState(next);
    } else {
      this._playState(next);
    }

    this._scheduleFold();
    this._syncPage();

    if (this.options.persist && !initial && source !== 'system') {
      storage.set(this.options.storageKey, next ? 'dark' : 'light');
    }

    if (!silent) {
      const detail = { checked: next, theme: next ? 'dark' : 'light', instance: this, source };
      this.el.dispatchEvent(new CustomEvent('change', { bubbles: true, detail }));
      this.options.onChange?.(next, this);
    }
  }

  _jumpToState(night) {
    this._cancelMain();
    this._cancelTwinkles();
    this.el.classList.add('gts--instant');

    const tx = night ? 63 : 4;
    this._setTransform(this.thumb, `translateX(${tx}px)`);
    this._setTransform(this.moon, `translateX(${night ? 0 : 34}px)`);
    this._setTransform(this.stars, `translateY(${night ? 0 : -36}px)`);

    this.glows.forEach((glow, index) => {
      const value = night ? GLOW_SETTLE[index] : 0;
      this._setTransform(glow, `translateX(${value}px)`);
    });

    this.clouds.forEach((cloud, index) => {
      const value = night ? CLOUD_CHECK[index] : 0;
      this._setTransform(cloud, `translateY(${value}px)`);
    });

    this.starEls.forEach((star) => {
      star.style.transform = '';
    });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        this.el.classList.remove('gts--instant');
      });
    });
  }

  _playState(night) {
    const start = this._readStartValues();
    this._cancelMain();

    this._animateThumb(start.thumb, night);
    this._animateGlows(start.glows, night);
    this._animateClouds(start.clouds, night);
    this._animateStars(start.stars, night);
    this._animateMoon(start.moon, night);

    if (night) this._startTwinkles();
  }

  _setTransform(el, value) {
    if (!el) return;
    el.style.transform = value;
  }

  _readStartValues() {
    return {
      thumb: this._matrix(this.thumb).e,
      glows: this.glows.map((el) => this._matrix(el).e),
      clouds: this.clouds.map((el) => this._matrix(el).f),
      stars: this._matrix(this.stars).f,
      moon: this._matrix(this.moon).e,
    };
  }

  _animateThumb(from, night) {
    const frames = night
      ? [
          { offset: 0, transform: `translateX(${from}px)`, easing: EASE_IN_OUT },
          { offset: 0.4, transform: 'translateX(66px)', easing: EASE_OUT },
          { offset: 1, transform: 'translateX(63px)' },
        ]
      : [
          { offset: 0, transform: `translateX(${from}px)`, easing: EASE_IN_OUT },
          { offset: 0.4615, transform: 'translateX(2px)', easing: EASE_OUT },
          { offset: 1, transform: 'translateX(4px)' },
        ];
    this._animate(this.thumb, frames, night ? 1500 : 1300);
  }

  _animateGlows(fromValues, night) {
    this.glows.forEach((el, index) => {
      const from = fromValues[index] || 0;
      const target = night ? GLOW_CHECK[index] : -2;
      const settle = night ? GLOW_SETTLE[index] : 0;
      this._animate(
        el,
        [
          { offset: 0, transform: `translateX(${from}px)`, easing: EASE_IN_OUT },
          { offset: 0.4615, transform: `translateX(${target}px)`, easing: EASE_OUT },
          { offset: 1, transform: `translateX(${settle}px)` },
        ],
        1300
      );
    });
  }

  _animateClouds(fromValues, night) {
    this.clouds.forEach((el, index) => {
      const from = fromValues[index] || 0;
      if (night) {
        this._animate(
          el,
          [
            { offset: 0, transform: `translateY(${from}px)`, easing: EASE_IN_OUT },
            { offset: 1, transform: `translateY(${CLOUD_CHECK[index]}px)` },
          ],
          600
        );
        return;
      }
      const [peak, settle] = CLOUD_DAY[index];
      this._animate(
        el,
        [
          { offset: 0, transform: `translateY(${from}px)`, easing: EASE_IN_OUT },
          { offset: peak[0], transform: `translateY(${peak[1]}px)`, easing: EASE_IN_OUT },
          { offset: settle[0], transform: `translateY(${settle[1]}px)`, easing: EASE_IN_OUT },
          { offset: 1, transform: 'translateY(0px)' },
        ],
        index === 0 ? 3600 : 2800
      );
    });
  }

  _animateStars(from, night) {
    const frames = night
      ? [
          { offset: 0, transform: `translateY(${from}px)`, easing: EASE_IN_OUT },
          { offset: 0.4615, transform: 'translateY(3px)', easing: EASE_OUT },
          { offset: 1, transform: 'translateY(0px)' },
        ]
      : [
          { offset: 0, transform: `translateY(${from}px)`, easing: EASE_IN_OUT },
          { offset: 1, transform: 'translateY(-36px)' },
        ];
    this._animate(this.stars, frames, night ? 1300 : 600);
  }

  _animateMoon(from, night) {
    const frames = night
      ? [
          { offset: 0, transform: `translateX(${from}px)`, easing: EASE_IN_OUT },
          { offset: 0.4615, transform: 'translateX(-1px)', easing: EASE_OUT },
          { offset: 1, transform: 'translateX(0px)' },
        ]
      : [
          { offset: 0, transform: `translateX(${from}px)`, easing: EASE_IN_OUT },
          { offset: 1, transform: 'translateX(34px)' },
        ];
    this._animate(this.moon, frames, night ? 1300 : 600);
  }

  _startTwinkles() {
    this._cancelTwinkles();
    if (this.noMotion) return;
    this.starEls.forEach((el) => {
      const config = TWINKLES[el.getAttribute('data-star')];
      if (!config) return;
      const [hold, blink, end] = config;
      const frames = [
        { offset: 0, transform: 'scaleX(1)' },
        { offset: hold / end, transform: 'scaleX(1)' },
        { offset: blink / end, transform: 'scaleX(0)' },
        { offset: 1, transform: 'scaleX(1)' },
      ];
      this.twinkles.push(
        el.animate(frames, { duration: this._duration(end), fill: 'both' })
      );
    });
  }

  _animate(el, frames, duration) {
    if (!el) return null;
    const animation = el.animate(frames, {
      duration: this._duration(duration),
      fill: 'both',
    });
    this.animations.add(animation);
    return animation;
  }

  _cancelMain() {
    this.animations.forEach((animation) => animation.cancel());
    this.animations.clear();
  }

  _cancelTwinkles() {
    this.twinkles.forEach((animation) => animation.cancel());
    this.twinkles = [];
  }

  _matrix(el) {
    if (!el) return new DOMMatrixReadOnly();
    const value = getComputedStyle(el).transform;
    if (!value || value === 'none') return new DOMMatrixReadOnly();
    try {
      return new DOMMatrixReadOnly(value);
    } catch (error) {
      return new DOMMatrixReadOnly();
    }
  }

  _syncPage() {
    if (!this.options.syncDocument) return;
    applyPageTheme(this.checked, this.options);
  }
}

/* ------------------------------------------------------- custom element */

const ELEMENT_DEFAULTS = {
  size: undefined,
  speed: undefined,
  autoFold: undefined,
  showLabel: undefined,
  label: undefined,
  labelOn: undefined,
  labelOff: undefined,
  labelLeft: false,
  syncDocument: undefined,
  persist: undefined,
  storageKey: undefined,
  disabled: undefined,
  animate: undefined,
  hover: undefined,
  ariaLabel: undefined,
  themeAttribute: undefined,
  darkClass: undefined,
  lightClass: undefined,
  metaThemeColor: undefined,
  initialTheme: undefined,
  defaultChecked: undefined,
  colors: undefined,
  palette: undefined,
};

function readElementOptions(element) {
  const options = {};
  const bool = (name) =>
    element.hasAttribute(name) && element.getAttribute(name) !== 'false';
  const str = (name) => element.getAttribute(name);
  const num = (name) => (str(name) == null ? undefined : Number(str(name)));

  if (str('size') != null) options.size = str('size');
  if (num('speed') != null) options.speed = num('speed');
  if (element.hasAttribute('auto-fold')) options.autoFold = true;
  if (num('auto-fold-delay') != null) options.autoFoldDelay = num('auto-fold-delay');
  if (bool('show-label')) options.showLabel = true;
  if (str('label') != null) options.label = str('label');
  if (str('label-on') != null || str('label-off') != null) {
    options.labels = {
      ...DEFAULT_LABELS,
      ...(str('label-on') != null ? { on: str('label-on') } : {}),
      ...(str('label-off') != null ? { off: str('label-off') } : {}),
    };
  }
  if (bool('label-left')) options.labelPosition = 'left';
  if (bool('checked')) options.checked = true;
  if (bool('default-checked')) options.defaultChecked = true;
  if (bool('sync-document')) options.syncDocument = true;
  if (bool('persist')) options.persist = true;
  if (str('storage-key') != null) options.storageKey = str('storage-key');
  if (bool('disabled')) options.disabled = true;
  if (element.hasAttribute('animate')) options.animate = bool('animate');
  if (element.hasAttribute('hover')) options.hover = bool('hover');
  if (bool('no-hover')) options.hover = false;
  if (str('aria-label') != null) options.ariaLabel = str('aria-label');
  if (str('theme-attribute') != null) options.themeAttribute = str('theme-attribute');
  if (str('dark-class') != null) options.darkClass = str('dark-class');
  if (str('light-class') != null) options.lightClass = str('light-class');
  if (bool('meta-theme-color')) options.metaThemeColor = true;
  if (str('initial-theme') != null) options.initialTheme = str('initial-theme');
  if (str('theme') != null) options.initialTheme = str('theme');
  if (str('palette') != null) options.palette = str('palette');
  if (str('colors') != null) {
    try {
      options.colors = JSON.parse(str('colors'));
    } catch (error) {
      /* ignored */
    }
  }
  return options;
}

export function defineGorgeousThemeSwitch(tag = 'gorgeous-theme-switch') {
  if (!canUseDOM || typeof customElements === 'undefined') return null;
  if (customElements.get(tag)) return customElements.get(tag);

  class GorgeousThemeSwitchElement extends HTMLElement {
    static get observedAttributes() {
      return [
        'checked',
        'default-checked',
        'size',
        'speed',
        'auto-fold',
        'auto-fold-delay',
        'show-label',
        'label',
        'label-on',
        'label-off',
        'label-left',
        'sync-document',
        'persist',
        'storage-key',
        'disabled',
        'animate',
        'hover',
        'no-hover',
        'aria-label',
        'theme-attribute',
        'dark-class',
        'light-class',
        'meta-theme-color',
        'initial-theme',
        'theme',
        'palette',
        'colors',
      ];
    }

    connectedCallback() {
      if (this._instance) return;
      this._instance = new GorgeousThemeSwitch(this, readElementOptions(this));
      this._onChange = (event) => {
        if (!event.detail || event.detail.instance !== this._instance) return;
        this.toggleAttribute('checked', event.detail.checked);
      };
      this._instance.el.addEventListener('change', this._onChange);
    }

    disconnectedCallback() {
      if (this._instance) {
        this._instance.el.removeEventListener('change', this._onChange);
        this._instance.destroy();
        this._instance = null;
      }
    }

    attributeChangedCallback(name, oldValue, newValue) {
      if (!this._instance || oldValue === newValue) return;
      const options = readElementOptions(this);
      if (name === 'checked') {
        // Reflect the attribute only when it disagrees with the core.
        const next = this.hasAttribute('checked');
        if (next !== this._instance.checked) {
          this._instance.setChecked(next, { silent: true });
        }
        return;
      }
      this._instance.setOptions(options);
    }

    get checked() {
      return Boolean(this._instance?.checked);
    }

    set checked(value) {
      this.toggleAttribute('checked', Boolean(value));
      this._instance?.setChecked(Boolean(value));
    }

    get instance() {
      return this._instance;
    }

    toggle() {
      this._instance?.toggle();
    }

    setChecked(value, options) {
      this._instance?.setChecked(value, options);
    }

    setSize(value) {
      this._instance?.setSize(value);
    }

    setPalette(value) {
      this._instance?.setPalette(value);
    }

    setSpeed(value) {
      this._instance?.setSpeed(value);
    }
  }

  customElements.define(tag, GorgeousThemeSwitchElement);
  return GorgeousThemeSwitchElement;
}

export default GorgeousThemeSwitch;
