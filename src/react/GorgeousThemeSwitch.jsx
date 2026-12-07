import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  GorgeousThemeSwitch as GorgeousThemeSwitchCore,
  applyPageTheme,
  resolveInitialChecked,
} from '../core/gts-core.js';

const OPTION_KEYS = [
  'size',
  'speed',
  'animate',
  'respectReducedMotion',
  'autoFold',
  'autoFoldDelay',
  'hover',
  'disabled',
  'showLabel',
  'label',
  'labels',
  'labelPosition',
  'labelSize',
  'labelGap',
  'labelWeight',
  'labelColor',
  'colors',
  'palette',
  'className',
  'style',
  'id',
  'ariaLabel',
  'syncDocument',
  'themeTarget',
  'themeAttribute',
  'darkClass',
  'lightClass',
  'colorScheme',
  'metaThemeColor',
  'persist',
  'storageKey',
  'syncTabs',
  'initialTheme',
  'system',
  'followSystem',
];

function pickOptions(props) {
  const options = {};
  OPTION_KEYS.forEach((key) => {
    if (props[key] !== undefined) options[key] = props[key];
  });
  return options;
}

/**
 * React wrapper around the framework-agnostic GorgeousThemeSwitch core.
 *
 * Controlled:   <GorgeousThemeSwitch checked={dark} onChange={setDark} />
 * Uncontrolled: <GorgeousThemeSwitch defaultChecked autoFold />
 */
export const GorgeousThemeSwitch = forwardRef(function GorgeousThemeSwitch(props, ref) {
  const hostRef = useRef(null);
  const instanceRef = useRef(null);
  const controlledRef = useRef(props.checked !== undefined);
  const callbacks = useRef({});
  callbacks.current = {
    onChange: props.onChange,
    onFoldChange: props.onFoldChange,
    onReady: props.onReady,
  };
  controlledRef.current = props.checked !== undefined;

  useEffect(() => {
    const options = pickOptions(props);
    if (controlledRef.current) {
      options.checked = props.checked;
    } else {
      options.defaultChecked = Boolean(props.defaultChecked);
      delete options.checked;
    }

    const instance = new GorgeousThemeSwitchCore(hostRef.current, {
      ...options,
      onChange: (next, api) => {
        if (!controlledRef.current) callbacks.current.onChange?.(next, api);
      },
      onBeforeChange: (next, api) => {
        if (controlledRef.current) {
          callbacks.current.onChange?.(next, api);
          return false;
        }
        return undefined;
      },
      onFoldChange: (collapsed, api) => callbacks.current.onFoldChange?.(collapsed, api),
      onReady: (api) => callbacks.current.onReady?.(api),
    });

    instanceRef.current = instance;
    return () => {
      if (instanceRef.current === instance) instanceRef.current = null;
      instance.destroy();
    };
    // The instance is intentionally created once; later props go through setOptions.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const instance = instanceRef.current;
    if (!instance) return;
    const options = pickOptions(props);
    delete options.checked;
    instance.setOptions(options);
  });

  useEffect(() => {
    const instance = instanceRef.current;
    if (!instance) return;
    if (props.checked !== undefined && instance.checked !== props.checked) {
      instance.setChecked(props.checked, { silent: true });
    }
  }, [props.checked]);

  useImperativeHandle(
    ref,
    () => ({
      get instance() {
        return instanceRef.current;
      },
      get element() {
        return instanceRef.current?.element;
      },
      toggle: () => instanceRef.current?.toggle(),
      setChecked: (next, options) => instanceRef.current?.setChecked(next, options),
      setTheme: (theme) => instanceRef.current?.setTheme(theme),
      setSize: (size) => instanceRef.current?.setSize(size),
      setSpeed: (speed) => instanceRef.current?.setSpeed(speed),
      setAutoFold: (enabled, delay) => instanceRef.current?.setAutoFold(enabled, delay),
      setDisabled: (disabled) => instanceRef.current?.setDisabled(disabled),
      setColors: (colors) => instanceRef.current?.setColors(colors),
      setPalette: (palette) => instanceRef.current?.setPalette(palette),
      setOptions: (options) => instanceRef.current?.setOptions(options),
    }),
    []
  );

  return <div ref={hostRef} style={{ display: 'contents' }} />;
});

GorgeousThemeSwitch.displayName = 'GorgeousThemeSwitch';

/**
 * Optional page-level controller. Use this when several switches should share
 * one theme and the page should follow it.
 */
export function useGorgeousTheme(options = {}) {
  const {
    defaultTheme = 'light',
    system = false,
    followSystem = false,
    persist = false,
    storageKey = 'gorgeous-theme',
    syncDocument = true,
    themeTarget,
    themeAttribute = 'data-theme',
    darkClass = '',
    lightClass = '',
    colorScheme = true,
    metaThemeColor = false,
    onChange,
  } = options;

  const [night, setNight] = useState(() =>
    resolveInitialChecked({
      initialTheme: defaultTheme,
      persist,
      storageKey,
      system,
      followSystem,
    })
  );

  useEffect(() => {
    if (!syncDocument) return;
    applyPageTheme(night, {
      themeTarget,
      themeAttribute,
      darkClass,
      lightClass,
      colorScheme,
      metaThemeColor,
    });
  }, [night, syncDocument, themeTarget, themeAttribute, darkClass, lightClass, colorScheme, metaThemeColor]);

  useEffect(() => {
    if (!persist) return;
    try {
      window.localStorage.setItem(storageKey, night ? 'dark' : 'light');
    } catch (error) {
      /* ignored */
    }
  }, [night, persist, storageKey]);

  useEffect(() => {
    if (!persist || !syncDocument) return undefined;
    const onStorage = (event) => {
      if (event.key !== storageKey) return;
      if (event.newValue !== 'dark' && event.newValue !== 'light') return;
      setNight(event.newValue === 'dark');
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [persist, syncDocument, storageKey]);

  const setTheme = useCallback(
    (theme) => {
      const next = theme === 'dark' || theme === true;
      setNight(next);
      onChange?.(next);
    },
    [onChange]
  );

  const toggle = useCallback(() => {
    const next = !night;
    setNight(next);
    onChange?.(next);
  }, [night, onChange]);

  const switchProps = useMemo(
    () => ({
      checked: night,
      onChange: (next) => setTheme(next ? 'dark' : 'light'),
      syncDocument: false,
      persist: false,
    }),
    [night, setTheme]
  );

  return {
    night,
    isDark: night,
    theme: night ? 'dark' : 'light',
    setNight,
    setTheme,
    toggle,
    switchProps,
  };
}

export default GorgeousThemeSwitch;
