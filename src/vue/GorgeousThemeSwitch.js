import {
  computed,
  defineComponent,
  h,
  onBeforeUnmount,
  onMounted,
  onScopeDispose,
  ref,
  useAttrs,
  watch,
  watchEffect,
} from 'vue';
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

const commonProps = {
  size: { type: [Number, String], default: undefined },
  speed: { type: Number, default: undefined },
  animate: { type: Boolean, default: true },
  respectReducedMotion: { type: Boolean, default: true },
  autoFold: { type: Boolean, default: false },
  autoFoldDelay: { type: Number, default: undefined },
  hover: { type: Boolean, default: true },
  disabled: { type: Boolean, default: false },
  showLabel: { type: Boolean, default: false },
  label: { type: [Boolean, String], default: undefined },
  labels: { type: Object, default: undefined },
  labelPosition: { type: String, default: undefined },
  labelSize: { type: Number, default: undefined },
  labelGap: { type: Number, default: undefined },
  labelWeight: { type: [Number, String], default: undefined },
  labelColor: { type: String, default: undefined },
  colors: { type: Object, default: undefined },
  palette: { type: String, default: undefined },
  id: { type: String, default: undefined },
  ariaLabel: { type: String, default: undefined },
  syncDocument: { type: Boolean, default: false },
  themeTarget: { type: [Object, String], default: undefined },
  themeAttribute: { type: String, default: undefined },
  darkClass: { type: String, default: undefined },
  lightClass: { type: String, default: undefined },
  colorScheme: { type: Boolean, default: true },
  metaThemeColor: { type: [Boolean, Object], default: false },
  persist: { type: Boolean, default: false },
  storageKey: { type: String, default: undefined },
  syncTabs: { type: Boolean, default: false },
  initialTheme: { type: String, default: undefined },
  system: { type: Boolean, default: false },
  followSystem: { type: Boolean, default: false },
};

function classToString(value) {
  if (!value) return '';
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) return value.map(classToString).filter(Boolean).join(' ');
  if (typeof value === 'object') {
    return Object.keys(value)
      .filter((key) => value[key])
      .join(' ');
  }
  return '';
}

function pickOptions(props) {
  const options = {};
  OPTION_KEYS.forEach((key) => {
    if (props[key] !== undefined) options[key] = props[key];
  });
  return options;
}

/**
 * Vue 3 wrapper (render-function component; no SFC compiler required).
 *
 * v-model:   <GorgeousThemeSwitch v-model="dark" />
 * uncontrolled: <GorgeousThemeSwitch :default-checked="true" auto-fold />
 */
export const GorgeousThemeSwitch = defineComponent({
  name: 'GorgeousThemeSwitch',
  inheritAttrs: false,
  props: {
    modelValue: { type: Boolean, default: undefined },
    defaultChecked: { type: Boolean, default: false },
    ...commonProps,
  },
  emits: ['update:modelValue', 'change', 'fold-change', 'ready'],
  setup(props, { emit, expose }) {
    const attrs = useAttrs();
    const host = ref(null);
    const instance = ref(null);
    let core = null;

    const isControlled = () => props.modelValue !== undefined;

    const buildOptions = () => {
      const options = pickOptions(props);
      const className = classToString(attrs.class);
      if (className) options.className = className;
      if (attrs.style !== undefined) options.style = attrs.style;
      return options;
    };

    const buildInitialOptions = () => {
      const options = buildOptions();
      if (isControlled()) {
        options.checked = props.modelValue;
        delete options.defaultChecked;
      } else {
        options.defaultChecked = props.defaultChecked;
        delete options.checked;
      }
      return options;
    };

    onMounted(() => {
      core = new GorgeousThemeSwitchCore(host.value, {
        ...buildInitialOptions(),
        onChange: (next, api) => {
          emit('update:modelValue', next);
          if (!isControlled()) emit('change', next, api);
        },
        onBeforeChange: (next, api) => {
          if (isControlled()) {
            emit('update:modelValue', next);
            emit('change', next, api);
            return false;
          }
          return undefined;
        },
        onFoldChange: (collapsed, api) => emit('fold-change', collapsed, api),
        onReady: (api) => emit('ready', api),
      });
      instance.value = core;
      core.setOptions(buildOptions());
    });

    watchEffect(() => {
      // track the reactive inputs; update after mount
      void props.size;
      void props.speed;
      void props.animate;
      void props.autoFold;
      void props.autoFoldDelay;
      void props.hover;
      void props.disabled;
      void props.showLabel;
      void props.label;
      void props.labels;
      void props.labelPosition;
      void props.labelSize;
      void props.labelGap;
      void props.labelWeight;
      void props.labelColor;
      void props.colors;
      void props.palette;
      void props.id;
      void props.ariaLabel;
      void props.syncDocument;
      void props.themeTarget;
      void props.themeAttribute;
      void props.darkClass;
      void props.lightClass;
      void props.colorScheme;
      void props.metaThemeColor;
      void props.persist;
      void props.storageKey;
      void props.syncTabs;
      void attrs.class;
      void attrs.style;
      if (core) core.setOptions(buildOptions());
    });

    watch(
      () => props.modelValue,
      (value) => {
        if (value !== undefined && core && core.checked !== value) {
          core.setChecked(value, { silent: true });
        }
      }
    );

    onBeforeUnmount(() => {
      if (core) {
        core.destroy();
        core = null;
      }
      instance.value = null;
    });

    expose({
      get instance() {
        return core;
      },
      get element() {
        return core?.element;
      },
      toggle: () => core?.toggle(),
      setChecked: (value, options) => core?.setChecked(value, options),
      setTheme: (theme) => core?.setTheme(theme),
      setSize: (value) => core?.setSize(value),
      setSpeed: (value) => core?.setSpeed(value),
      setAutoFold: (value, delay) => core?.setAutoFold(value, delay),
      setDisabled: (value) => core?.setDisabled(value),
      setColors: (value) => core?.setColors(value),
      setPalette: (value) => core?.setPalette(value),
      setOptions: (value) => core?.setOptions(value),
    });

    return () => h('div', { ref: host, style: { display: 'contents' } });
  },
});

/**
 * Vue composable for a single shared page theme.
 * Use one instance at the app root and bind `switchProps` to every switch.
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

  const isDark = ref(
    resolveInitialChecked({
      initialTheme: defaultTheme,
      persist,
      storageKey,
      system,
      followSystem,
    })
  );

  const theme = computed(() => (isDark.value ? 'dark' : 'light'));

  watch(
    isDark,
    (value) => {
      if (syncDocument) {
        applyPageTheme(value, {
          themeTarget,
          themeAttribute,
          darkClass,
          lightClass,
          colorScheme,
          metaThemeColor,
        });
      }
      if (persist) {
        try {
          window.localStorage.setItem(storageKey, value ? 'dark' : 'light');
        } catch (error) {
          /* ignored */
        }
      }
      onChange?.(value);
    },
    { immediate: true }
  );

  if (persist && typeof window !== 'undefined') {
    const onStorage = (event) => {
      if (event.key !== storageKey) return;
      if (event.newValue !== 'dark' && event.newValue !== 'light') return;
      isDark.value = event.newValue === 'dark';
    };
    window.addEventListener('storage', onStorage);
    onScopeDispose(() => window.removeEventListener('storage', onStorage));
  }

  const setTheme = (value) => {
    isDark.value = value === 'dark' || value === true;
  };

  const toggle = () => {
    isDark.value = !isDark.value;
  };

  const switchProps = computed(() => ({
    modelValue: isDark.value,
    'onUpdate:modelValue': (value) => {
      isDark.value = Boolean(value);
    },
    syncDocument: false,
    persist: false,
  }));

  return {
    isDark,
    theme,
    setTheme,
    toggle,
    switchProps,
  };
}

export default GorgeousThemeSwitch;
