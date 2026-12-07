var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// src/vue/index.js
var vue_exports = {};
__export(vue_exports, {
  GorgeousThemeSwitch: () => GorgeousThemeSwitch2,
  default: () => GorgeousThemeSwitch2,
  useGorgeousTheme: () => useGorgeousTheme
});
module.exports = __toCommonJS(vue_exports);

// src/vue/GorgeousThemeSwitch.js
var import_vue = require("vue");

// src/core/scene.js
var SCENE_TEMPLATE = '<span class="gts__viewport">\n      <span class="gts__frame">\n        <svg class="gts__art" viewBox="0 0 100 40" aria-hidden="true" focusable="false">\n          <defs>\n            <linearGradient id="__UID__sun-gloss" x1="0" y1="0" x2="1" y2="1">\n              <stop offset="0" stop-color="#ffffff" stop-opacity=".435" />\n              <stop offset="1" stop-color="#ffffff" stop-opacity="0" />\n            </linearGradient>\n            <linearGradient id="__UID__sun-rim" x1="0" y1="0" x2="1" y2="1">\n              <stop class="gts__sun-stop-hi" offset="0" stop-opacity="1" />\n              <stop class="gts__sun-stop-hi" offset=".22" stop-opacity=".9" />\n              <stop class="gts__sun-stop-hi" offset=".42" stop-opacity="0" />\n              <stop class="gts__sun-stop-shade" offset=".62" stop-opacity="0" />\n              <stop class="gts__sun-stop-shade" offset=".8" stop-opacity=".55" />\n              <stop class="gts__sun-stop-shade" offset="1" stop-opacity=".95" />\n            </linearGradient>\n            <linearGradient id="__UID__moon-rim" x1="0" y1="0" x2="1" y2="1">\n              <stop class="gts__moon-stop-hi" offset="0" stop-opacity=".85" />\n              <stop class="gts__moon-stop-hi" offset=".2" stop-opacity=".28" />\n              <stop class="gts__moon-stop-hi" offset=".45" stop-opacity="0" />\n              <stop class="gts__moon-stop-shade" offset=".65" stop-opacity="0" />\n              <stop class="gts__moon-stop-shade" offset=".84" stop-opacity=".2" />\n              <stop class="gts__moon-stop-shade" offset="1" stop-opacity=".55" />\n            </linearGradient>\n            <clipPath id="__UID__sun-clip">\n              <circle cx="16.5" cy="20" r="16.5" />\n            </clipPath>\n            <filter id="__UID__rim-blur" x="-50%" y="-50%" width="200%" height="200%">\n              <feGaussianBlur stdDeviation=".5" />\n            </filter>\n            <filter id="__UID__sun-shadow" x="-60%" y="-60%" width="220%" height="220%">\n              <feDropShadow class="gts__sun-shadow-stop" dx="1.2" dy="1.5" stdDeviation="3.2" flood-opacity=".62" />\n            </filter>\n            <filter id="__UID__moon-shadow" x="-60%" y="-60%" width="220%" height="220%">\n              <feDropShadow class="gts__moon-shadow-stop" dx="1.2" dy="1.5" stdDeviation="2.5" flood-opacity=".5" />\n            </filter>\n            <path id="__UID__star" class="gts__star-shape" d="M100,50 C72.38589,50 50,72.38589 50,100 C50,72.38589 27.61411,50 0,50 C27.61411,50 50,27.61411 50,0 C50,27.61411 72.38589,50 100,50 z" />\n          </defs>\n\n          <g class="gts__stars" data-stars>\n            <g class="gts__star" style="transform-origin:14px 29px"><use href="#__UID__star" transform="translate(11.5 26.5) scale(.05)" /></g>\n            <g class="gts__star" data-star="3" style="transform-origin:27.135px 29px"><use href="#__UID__star" transform="translate(24.635 26.5) scale(.05)" /></g>\n            <g class="gts__star" data-star="5" style="transform-origin:47px 32px"><use href="#__UID__star" transform="translate(44.5 29.5) scale(.05)" /></g>\n            <g class="gts__star" data-star="1" style="transform-origin:24.135px 9px"><use href="#__UID__star" transform="translate(20.635 5.5) scale(.07)" /></g>\n            <g class="gts__star" data-star="2" style="transform-origin:52px 13.5px"><use href="#__UID__star" transform="translate(48.5 10) scale(.07)" /></g>\n            <g class="gts__star" style="transform-origin:33.815px 14px"><use href="#__UID__star" transform="translate(32.315 12.5) scale(.03)" /></g>\n            <g class="gts__star" style="transform-origin:25.135px 19.5px"><use href="#__UID__star" transform="translate(23.635 18) scale(.03)" /></g>\n            <g class="gts__star" style="transform-origin:35.499px 25.5px"><use href="#__UID__star" transform="translate(33.999 24) scale(.03)" /></g>\n            <g class="gts__star" style="transform-origin:48.5px 24px"><use href="#__UID__star" transform="translate(47 22.5) scale(.03)" /></g>\n            <g class="gts__star" style="transform-origin:40.981px 9.497px"><use href="#__UID__star" transform="translate(39.481 7.997) scale(.03)" /></g>\n            <g class="gts__star" data-star="4" style="transform-origin:11.5px 12.5px"><use href="#__UID__star" transform="translate(10 11) scale(.03)" /></g>\n          </g>\n\n          <g class="gts__cloud" data-cloud="1">\n            <svg x="2" y="2" width="101" height="47" viewBox="154.99571 288.94564 371.80959 176.73615" preserveAspectRatio="xMidYMid slice" overflow="hidden">\n              <path d="M158.99223,453.55724 C169.78284,423.31232 203.15378,392.41965 241.59875,404.12313 261.99875,383.72313 299.3,391.57463 305.3,392.77701 330.15525,362.39707 353.16314,370.00505 368.58869,378.91567 370.80287,377.8725 376.53823,377.01298 381.06677,376.82559 387.43795,354.90123 410.63981,354.27147 420.4351,355.75324 432.85079,341.48144 440.27525,342.83843 451.87985,342.32945 457.75133,307.27233 472.82215,288.94564 509.06064,292.16184 512.31051,292.45027 525.93938,292.61638 525.93938,292.61638 525.90428,295.34879 526.73875,460.86787 526.8053,465.68179 L154.99571,465.6552 z" class="gts__cloud-soft" />\n            </svg>\n          </g>\n          <g class="gts__cloud" data-cloud="2">\n            <svg x="2" y="8" width="100" height="40" viewBox="154.99571 288.94564 371.80959 176.73615" preserveAspectRatio="xMidYMid slice" overflow="hidden">\n              <path d="M158.99223,453.55724 C169.78284,423.31232 203.15378,392.41965 241.59875,404.12313 261.99875,383.72313 299.3,391.57463 305.3,392.77701 337.22357,353.75764 390.50003,373.43798 398.90003,384.97667 412.50003,378.21261 430.04088,381.41688 430.04088,381.41688 436.82018,362.13027 456.18064,352.96024 465.00342,351.59457 460.57167,304.02021 510.55723,292.35177 521.33687,292.25901 530.92623,292.1765 525.93938,292.61638 525.93938,292.61638 525.90428,295.34879 526.73875,460.86787 526.8053,465.68179 L154.99571,465.6552 z" class="gts__cloud-solid" />\n            </svg>\n          </g>\n\n          <circle class="gts__glow gts__glow-1" data-glow="1" cx="39.5" cy="20" r="39.5" />\n          <circle class="gts__glow gts__glow-2" data-glow="2" cx="33.5" cy="20" r="33.5" />\n          <circle class="gts__glow gts__glow-3" data-glow="3" cx="27.5" cy="20" r="27.5" />\n\n          <g class="gts__thumb" data-thumb>\n            <g class="gts__sun" data-sun>\n              <g filter="url(#__UID__sun-shadow)">\n                <g clip-path="url(#__UID__sun-clip)">\n                  <circle class="gts__sun-base" cx="16.5" cy="20" r="16.5" />\n                  <circle class="gts__sun-rim" cx="16.5" cy="20" r="15.1" fill="none" stroke="url(#__UID__sun-rim)" stroke-width="3.4" filter="url(#__UID__rim-blur)" />\n                  <ellipse class="gts__gloss" data-gloss cx="16.5" cy="20" rx="16.5" ry="16.5" fill="url(#__UID__sun-gloss)" />\n\n                  <g class="gts__moon" data-moon>\n                    <g filter="url(#__UID__moon-shadow)">\n                      <circle class="gts__moon-base" cx="16.5" cy="20" r="16.5" />\n                      <circle cx="10" cy="23.5" r="5" class="gts__crater" />\n                      <circle cx="15" cy="11.5" r="3" class="gts__crater" />\n                      <circle cx="23.5" cy="25" r="3.5" class="gts__crater" />\n                      <circle class="gts__moon-rim" cx="16.5" cy="20" r="15.2" fill="none" stroke="url(#__UID__moon-rim)" stroke-width="2.6" filter="url(#__UID__rim-blur)" />\n                    </g>\n                  </g>\n                </g>\n              </g>\n            </g>\n          </g>\n        </svg>\n        <span class="gts__rim" aria-hidden="true"></span>\n      </span>\n    </span>';

// src/core/palettes.js
var COLOR_PRESETS = {
  classic: {
    label: "Classic",
    labelZh: "\u7ECF\u5178",
    group: "classic",
    colors: {
      daySky: "#4685c0",
      nightSky: "#171e33",
      sun: "#f3c62b",
      moon: "#c4c9d4",
      crater: "#9a9fb2",
      star: "#ffffff",
      cloud: "#ffffff",
      cloudSoft: "rgba(255, 255, 255, 0.533)",
      glow: "#ffffff",
      sunHighlight: "#fff5ce",
      sunShade: "#4d3a00",
      moonHighlight: "#ffffff",
      moonShade: "#c9ae6a",
      sunShadow: "rgba(19, 27, 38, 0.62)",
      moonShadow: "rgba(42, 47, 58, 0.50)",
      shadow: "rgba(16, 26, 43, 0.55)",
      rimLine: "rgba(92, 97, 112, 0.32)",
      focus: "#8a6c00"
    }
  },
  tiffany: {
    label: "Tiffany Blue",
    labelZh: "\u8482\u8299\u5C3C\u84DD",
    group: "classic",
    colors: {
      daySky: "#0abab5",
      nightSky: "#073b3a",
      sun: "#f4e1b5",
      moon: "#ddf3ee",
      crater: "#9ccbc3",
      star: "#f7fffd",
      cloud: "#f4fffc",
      cloudSoft: "rgba(244, 255, 252, 0.55)",
      glow: "#f7fffd",
      sunHighlight: "#fff8e1",
      sunShade: "#6a5218",
      moonHighlight: "#ffffff",
      moonShade: "#8fbfb7",
      sunShadow: "rgba(0, 40, 40, 0.55)",
      moonShadow: "rgba(0, 40, 40, 0.50)",
      shadow: "rgba(0, 60, 60, 0.40)",
      rimLine: "rgba(255, 255, 255, 0.30)",
      focus: "#007c78"
    }
  },
  bordeaux: {
    label: "Bordeaux",
    labelZh: "\u6CE2\u5C14\u591A\u7EA2",
    group: "classic",
    colors: {
      daySky: "#6d071a",
      nightSky: "#24040b",
      sun: "#e8c77a",
      moon: "#f0d9d1",
      crater: "#c08f86",
      star: "#fff1ea",
      cloud: "#f7e9e2",
      cloudSoft: "rgba(247, 233, 226, 0.52)",
      glow: "#fff1ea",
      sunHighlight: "#f7e4b0",
      sunShade: "#6b4a00",
      moonHighlight: "#fff8f4",
      moonShade: "#c08a6b",
      sunShadow: "rgba(30, 0, 8, 0.70)",
      moonShadow: "rgba(30, 0, 8, 0.55)",
      shadow: "rgba(40, 0, 10, 0.50)",
      rimLine: "rgba(255, 230, 220, 0.25)",
      focus: "#a33a4a"
    }
  },
  navy: {
    label: "Navy",
    labelZh: "\u6D77\u519B\u84DD",
    group: "classic",
    colors: {
      daySky: "#001f3f",
      nightSky: "#020c1b",
      sun: "#f2c14e",
      moon: "#e6e8ef",
      crater: "#9ba7c4",
      star: "#ffffff",
      cloud: "#f5f7fa",
      cloudSoft: "rgba(245, 247, 250, 0.50)",
      glow: "#ffffff",
      sunHighlight: "#fff1c2",
      sunShade: "#574300",
      moonHighlight: "#ffffff",
      moonShade: "#8c9ab8",
      sunShadow: "rgba(0, 10, 30, 0.72)",
      moonShadow: "rgba(0, 10, 30, 0.55)",
      shadow: "rgba(0, 10, 30, 0.50)",
      rimLine: "rgba(255, 255, 255, 0.20)",
      focus: "#4b6a8a"
    }
  },
  forest: {
    label: "Forest",
    labelZh: "\u68EE\u6797\u7EFF",
    group: "classic",
    colors: {
      daySky: "#014421",
      nightSky: "#0b1a12",
      sun: "#e6c77a",
      moon: "#dde6da",
      crater: "#a3b5a0",
      star: "#f7fff4",
      cloud: "#f2f7f0",
      cloudSoft: "rgba(242, 247, 240, 0.50)",
      glow: "#f7fff4",
      sunHighlight: "#f8ebc4",
      sunShade: "#5e4a18",
      moonHighlight: "#ffffff",
      moonShade: "#8fa98a",
      sunShadow: "rgba(0, 20, 10, 0.65)",
      moonShadow: "rgba(0, 20, 10, 0.50)",
      shadow: "rgba(0, 30, 15, 0.45)",
      rimLine: "rgba(255, 255, 255, 0.22)",
      focus: "#4c7a5a"
    }
  },
  champagne: {
    label: "Champagne",
    labelZh: "\u9999\u69DF\u91D1",
    group: "classic",
    colors: {
      daySky: "#d8c6a4",
      nightSky: "#2b241b",
      sun: "#c9a24a",
      moon: "#f4e8d0",
      crater: "#c7b08c",
      star: "#fff8e6",
      cloud: "#fff9ed",
      cloudSoft: "rgba(255, 249, 237, 0.55)",
      glow: "#fff8e6",
      sunHighlight: "#f4e3b2",
      sunShade: "#5a3f00",
      moonHighlight: "#fffdf7",
      moonShade: "#c2a676",
      sunShadow: "rgba(50, 35, 10, 0.50)",
      moonShadow: "rgba(50, 35, 10, 0.50)",
      shadow: "rgba(50, 35, 10, 0.40)",
      rimLine: "rgba(255, 255, 255, 0.35)",
      focus: "#8a6a1e"
    }
  },
  bauhaus: {
    label: "Bauhaus",
    labelZh: "\u5305\u8C6A\u65AF",
    group: "classic",
    colors: {
      daySky: "#e63946",
      nightSky: "#1d3557",
      sun: "#f4d35e",
      moon: "#f1faee",
      crater: "#a8dadc",
      star: "#f4d35e",
      cloud: "#f7f3e8",
      cloudSoft: "rgba(247, 243, 232, 0.55)",
      glow: "#f1faee",
      sunHighlight: "#fff3b0",
      sunShade: "#7a1f1f",
      moonHighlight: "#ffffff",
      moonShade: "#a8dadc",
      sunShadow: "rgba(80, 0, 0, 0.55)",
      moonShadow: "rgba(10, 30, 60, 0.55)",
      shadow: "rgba(30, 20, 50, 0.45)",
      rimLine: "rgba(255, 255, 255, 0.30)",
      focus: "#1d3557"
    }
  },
  monochrome: {
    label: "Monochrome",
    labelZh: "\u9ED1\u767D",
    group: "classic",
    colors: {
      daySky: "#dadada",
      nightSky: "#111111",
      sun: "#1a1a1a",
      moon: "#f5f5f5",
      crater: "#bdbdbd",
      star: "#ffffff",
      cloud: "#fafafa",
      cloudSoft: "rgba(250, 250, 250, 0.60)",
      glow: "#ffffff",
      sunHighlight: "#555555",
      sunShade: "#000000",
      moonHighlight: "#ffffff",
      moonShade: "#999999",
      sunShadow: "rgba(0, 0, 0, 0.55)",
      moonShadow: "rgba(0, 0, 0, 0.45)",
      shadow: "rgba(0, 0, 0, 0.35)",
      rimLine: "rgba(0, 0, 0, 0.18)",
      focus: "#000000"
    }
  },
  klein: {
    label: "Klein Blue",
    labelZh: "\u514B\u83B1\u56E0\u84DD",
    group: "signature",
    colors: {
      daySky: "#002fa7",
      nightSky: "#050a2b",
      sun: "#f6c945",
      moon: "#e6e9f5",
      crater: "#9aa5c8",
      star: "#ffffff",
      cloud: "#ffffff",
      cloudSoft: "rgba(255, 255, 255, 0.55)",
      glow: "#ffffff",
      sunHighlight: "#fff2b8",
      sunShade: "#5a4000",
      moonHighlight: "#ffffff",
      moonShade: "#8b9bc9",
      sunShadow: "rgba(0, 5, 40, 0.72)",
      moonShadow: "rgba(10, 15, 50, 0.60)",
      shadow: "rgba(0, 10, 60, 0.50)",
      rimLine: "rgba(255, 255, 255, 0.26)",
      focus: "#5b8cff"
    }
  },
  hermes: {
    label: "Herm\xE8s Orange",
    labelZh: "\u7231\u9A6C\u4ED5\u6A59",
    group: "signature",
    colors: {
      daySky: "#f37021",
      nightSky: "#2a160e",
      sun: "#ffd36e",
      moon: "#f2ded1",
      crater: "#c49a85",
      star: "#fff6e8",
      cloud: "#fff6ec",
      cloudSoft: "rgba(255, 246, 236, 0.52)",
      glow: "#fff6e8",
      sunHighlight: "#fff0c8",
      sunShade: "#6b3a00",
      moonHighlight: "#fff8f2",
      moonShade: "#c08b63",
      sunShadow: "rgba(70, 20, 0, 0.60)",
      moonShadow: "rgba(50, 20, 10, 0.55)",
      shadow: "rgba(60, 20, 0, 0.45)",
      rimLine: "rgba(255, 230, 200, 0.30)",
      focus: "#8a4100"
    }
  },
  morandi: {
    label: "Morandi",
    labelZh: "\u83AB\u5170\u8FEA",
    group: "signature",
    colors: {
      daySky: "#93a1a1",
      nightSky: "#3c4242",
      sun: "#d9c3a5",
      moon: "#d9d4cb",
      crater: "#aba39a",
      star: "#f7f2e9",
      cloud: "#efeae2",
      cloudSoft: "rgba(239, 234, 226, 0.55)",
      glow: "#f7f2e9",
      sunHighlight: "#f0e3d0",
      sunShade: "#86705c",
      moonHighlight: "#f4f0e9",
      moonShade: "#a79c8e",
      sunShadow: "rgba(60, 50, 40, 0.50)",
      moonShadow: "rgba(50, 45, 40, 0.50)",
      shadow: "rgba(45, 40, 35, 0.40)",
      rimLine: "rgba(255, 255, 255, 0.24)",
      focus: "#6f6458"
    }
  },
  sage: {
    label: "Sage",
    labelZh: "\u9F20\u5C3E\u8349",
    group: "signature",
    colors: {
      daySky: "#9caf88",
      nightSky: "#2f3a2f",
      sun: "#e8d5a3",
      moon: "#dde6d5",
      crater: "#a9bba0",
      star: "#f8fbf3",
      cloud: "#f3f6ec",
      cloudSoft: "rgba(243, 246, 236, 0.55)",
      glow: "#f8fbf3",
      sunHighlight: "#f7edc7",
      sunShade: "#6a5830",
      moonHighlight: "#f7faf1",
      moonShade: "#a8be9a",
      sunShadow: "rgba(30, 40, 25, 0.55)",
      moonShadow: "rgba(35, 50, 35, 0.50)",
      shadow: "rgba(25, 35, 25, 0.40)",
      rimLine: "rgba(255, 255, 255, 0.26)",
      focus: "#5c704f"
    }
  },
  cyber: {
    label: "Cyber",
    labelZh: "\u8D5B\u535A",
    group: "signature",
    colors: {
      daySky: "#00c2ff",
      nightSky: "#08051f",
      sun: "#ff2e9a",
      moon: "#c9a7ff",
      crater: "#7a5cff",
      star: "#9dfff9",
      cloud: "#e8fdff",
      cloudSoft: "rgba(125, 249, 255, 0.45)",
      glow: "#7df9ff",
      sunHighlight: "#ffd1ec",
      sunShade: "#5a0030",
      moonHighlight: "#f1e8ff",
      moonShade: "#ff4fd8",
      sunShadow: "rgba(255, 0, 140, 0.50)",
      moonShadow: "rgba(120, 0, 255, 0.55)",
      shadow: "rgba(0, 20, 80, 0.50)",
      rimLine: "rgba(125, 249, 255, 0.38)",
      focus: "#00d5e8"
    }
  },
  midnight: {
    label: "Midnight",
    labelZh: "\u5348\u591C",
    group: "mood",
    colors: {
      daySky: "#3c6e9f",
      nightSky: "#0b1020",
      sun: "#f6c945",
      moon: "#dde4f2",
      crater: "#a9b1c7",
      star: "#ffffff",
      cloud: "#ffffff",
      cloudSoft: "rgba(255, 255, 255, 0.533)",
      glow: "#ffffff",
      sunHighlight: "#fff4cc",
      sunShade: "#3a2a00",
      moonHighlight: "#ffffff",
      moonShade: "#c9b17a",
      sunShadow: "rgba(6, 10, 20, 0.72)",
      moonShadow: "rgba(20, 25, 40, 0.55)",
      shadow: "rgba(0, 0, 0, 0.55)",
      rimLine: "rgba(255, 255, 255, 0.20)",
      focus: "#6f8fd1"
    }
  },
  ember: {
    label: "Ember",
    labelZh: "\u4F59\u70EC",
    group: "mood",
    colors: {
      daySky: "#b9684a",
      nightSky: "#221622",
      sun: "#ffd36b",
      moon: "#f0d9cf",
      crater: "#b98f83",
      star: "#fff7f0",
      cloud: "#fff7f0",
      cloudSoft: "rgba(255, 247, 240, 0.533)",
      glow: "#fff7f0",
      sunHighlight: "#fff0c8",
      sunShade: "#3b2400",
      moonHighlight: "#ffffff",
      moonShade: "#d1a88a",
      sunShadow: "rgba(40, 15, 10, 0.65)",
      moonShadow: "rgba(40, 25, 30, 0.55)",
      shadow: "rgba(30, 10, 10, 0.50)",
      rimLine: "rgba(255, 230, 210, 0.25)",
      focus: "#a0522d"
    }
  }
};
var PALETTE_IDS = Object.keys(COLOR_PRESETS);

// src/core/gts-core.js
var EASE_IN_OUT = "cubic-bezier(0.455, 0.03, 0.515, 0.955)";
var EASE_OUT = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";
var TWINKLES = {
  1: [1300, 1900, 2500],
  2: [1600, 2200, 2800],
  3: [2e3, 2500, 3100],
  4: [2200, 2700, 3300],
  5: [2600, 3e3, 3600]
};
var GLOW_CHECK = [23, 35, 47];
var GLOW_SETTLE = [21, 33, 45];
var CLOUD_CHECK = [34, 26];
var CLOUD_DAY = [
  [
    [0.1667, -6],
    [0.6667, 4]
  ],
  [
    [0.2143, -4],
    [0.6429, 3]
  ]
];
var SIZE_PRESETS = {
  xs: 22,
  sm: 32,
  md: 40,
  lg: 64,
  xl: 96,
  hero: 110
};
var DEFAULT_LABELS = {
  off: "Switch to dark",
  on: "Switch to light"
};
var DEFAULTS = {
  size: "md",
  speed: 1,
  animate: true,
  respectReducedMotion: true,
  autoFold: false,
  autoFoldDelay: 0,
  hover: true,
  disabled: false,
  showLabel: false,
  label: void 0,
  labels: DEFAULT_LABELS,
  labelPosition: "right",
  labelSize: void 0,
  labelGap: void 0,
  labelWeight: void 0,
  labelColor: void 0,
  checked: void 0,
  defaultChecked: false,
  initialTheme: void 0,
  system: false,
  followSystem: false,
  colors: void 0,
  palette: void 0,
  className: "",
  style: void 0,
  id: "",
  ariaLabel: "Theme switch",
  syncDocument: false,
  themeTarget: null,
  themeAttribute: "data-theme",
  darkClass: "",
  lightClass: "",
  colorScheme: true,
  metaThemeColor: false,
  persist: false,
  storageKey: "gorgeous-theme",
  syncTabs: true,
  onChange: null,
  onBeforeChange: null,
  onFoldChange: null,
  onReady: null
};
var COLOR_VARS = {
  daySky: "--gts-day-sky",
  nightSky: "--gts-night-sky",
  sun: "--gts-sun",
  moon: "--gts-moon",
  crater: "--gts-crater",
  star: "--gts-star",
  cloud: "--gts-cloud",
  cloudSoft: "--gts-cloud-soft",
  glow: "--gts-glow",
  sunHighlight: "--gts-sun-hi",
  sunShade: "--gts-sun-shade",
  moonHighlight: "--gts-moon-hi",
  moonShade: "--gts-moon-shade",
  sunShadow: "--gts-sun-shadow",
  moonShadow: "--gts-moon-shadow",
  shadow: "--gts-shadow",
  rimLine: "--gts-rim-line",
  focus: "--gts-focus"
};
var META_DEFAULT = {
  light: "#ffffff",
  dark: "#1c1c1c"
};
var canUseDOM = typeof window !== "undefined" && typeof document !== "undefined";
var uidCounter = 0;
var clamp = (value, min, max) => Math.min(max, Math.max(min, Number(value) || 0));
var kebab = (key) => key.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
function resolveElement(target) {
  if (!canUseDOM || target == null) return null;
  if (typeof target === "string") return document.querySelector(target);
  if (target instanceof Element) return target;
  return null;
}
function normalizeSize(value) {
  if (typeof value === "string" && SIZE_PRESETS[value] != null) return SIZE_PRESETS[value];
  const size = Number(value);
  return Number.isFinite(size) && size > 0 ? clamp(size, 12, 320) : SIZE_PRESETS.md;
}
function normalizeOptions(options = {}) {
  var _a, _b;
  const labels = { ...DEFAULT_LABELS, ...options.labels || {} };
  return {
    ...DEFAULTS,
    ...options,
    labels,
    size: normalizeSize((_a = options.size) != null ? _a : DEFAULTS.size),
    speed: clamp((_b = options.speed) != null ? _b : 1, 0.25, 4)
  };
}
var storage = {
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
    }
  }
};
function prefersDark() {
  return Boolean(
    canUseDOM && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
  );
}
function reducedMotion() {
  return Boolean(
    canUseDOM && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
function storedChecked(key) {
  const value = storage.get(key);
  if (value === "dark") return true;
  if (value === "light") return false;
  return null;
}
function resolveInitialChecked(options = {}) {
  const opts = { ...DEFAULTS, ...options };
  if (typeof opts.checked === "boolean") return opts.checked;
  if (opts.persist) {
    const stored = storedChecked(opts.storageKey);
    if (stored !== null) return stored;
  }
  if (opts.initialTheme === "dark") return true;
  if (opts.initialTheme === "light") return false;
  if (opts.initialTheme === "system" || opts.system || opts.followSystem) return prefersDark();
  return Boolean(opts.defaultChecked);
}
function applyPageTheme(night, options = {}) {
  if (!canUseDOM) return night ? "dark" : "light";
  const theme = night ? "dark" : "light";
  const target = resolveElement(options.themeTarget) || document.documentElement;
  if (options.themeAttribute) {
    target.setAttribute(options.themeAttribute, theme);
  }
  if (options.darkClass) target.classList.toggle(options.darkClass, night);
  if (options.lightClass) target.classList.toggle(options.lightClass, !night);
  if (options.colorScheme !== false) {
    target.style.colorScheme = theme;
  }
  if (options.metaThemeColor) {
    const meta = options.metaThemeColor === true ? META_DEFAULT[theme] : options.metaThemeColor[theme] || META_DEFAULT[theme];
    let tag = document.querySelector('meta[name="theme-color"]');
    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute("name", "theme-color");
      document.head.appendChild(tag);
    }
    tag.setAttribute("content", meta);
  }
  document.dispatchEvent(
    new CustomEvent("gorgeousthemechange", {
      detail: { theme, night }
    })
  );
  return theme;
}
function buildButton(prefix) {
  const scene = SCENE_TEMPLATE.split("__UID__").join(prefix);
  return `<button class="gts" type="button" role="switch" aria-checked="false">${scene}<span class="gts__label" data-label></span></button>`;
}
var _GorgeousThemeSwitch = class _GorgeousThemeSwitch {
  static mount(target, options = {}) {
    return new _GorgeousThemeSwitch(target, options);
  }
  static defineElement(tag = "gorgeous-theme-switch") {
    return defineGorgeousThemeSwitch(tag);
  }
  constructor(target, options = {}) {
    var _a, _b;
    if (!canUseDOM) {
      throw new Error("GorgeousThemeSwitch can only be created in a browser.");
    }
    this.options = normalizeOptions(options);
    this.host = resolveElement(target);
    if (!this.host) {
      this.host = document.createElement("div");
      this.host.className = "gts-host";
    }
    this.uid = `gts-${++uidCounter}`;
    this.checked = resolveInitialChecked(this.options);
    this.userInteracted = typeof this.options.checked === "boolean";
    this.hovered = false;
    this.focused = false;
    this.foldTimer = null;
    this.collapsed = false;
    this.animations = /* @__PURE__ */ new Set();
    this.twinkles = [];
    this._userClasses = "";
    this._userStyleKeys = /* @__PURE__ */ new Set();
    this._colorKeys = /* @__PURE__ */ new Set();
    this._ready = false;
    this.host.insertAdjacentHTML("beforeend", buildButton(`${this.uid}-`));
    this.el = this.host.lastElementChild;
    this.scene = this.el.querySelector(".gts__art");
    this.thumb = this.el.querySelector("[data-thumb]");
    this.sun = this.el.querySelector("[data-sun]");
    this.stars = this.el.querySelector("[data-stars]");
    this.moon = this.el.querySelector("[data-moon]");
    this.gloss = this.el.querySelector("[data-gloss]");
    this.labelEl = this.el.querySelector("[data-label]");
    this.glows = Array.from(this.el.querySelectorAll("[data-glow]"));
    this.clouds = Array.from(this.el.querySelectorAll("[data-cloud]"));
    this.starEls = Array.from(this.el.querySelectorAll("[data-star]"));
    this._queryMotion();
    this._bindEvents();
    this._applyOptions({ initial: true });
    this._renderLabel();
    this._applyState(this.checked, { initial: true, silent: true, animate: false });
    this._applyFold({ initial: true });
    this._ready = true;
    (_b = (_a = this.options).onReady) == null ? void 0 : _b.call(_a, this);
  }
  /* ------------------------------------------------------------- public */
  toggle() {
    return this.setChecked(!this.checked);
  }
  setChecked(next, { animate = true, silent = false, source = "api" } = {}) {
    next = Boolean(next);
    if (next === this.checked) return this;
    if (!silent && typeof this.options.onBeforeChange === "function") {
      const allowed = this.options.onBeforeChange(next, this);
      if (allowed === false) return this;
    }
    this.userInteracted = true;
    this._applyState(next, { silent, animate, source });
    return this;
  }
  setTheme(theme) {
    return this.setChecked(theme === "dark");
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
    const hasChecked = Object.prototype.hasOwnProperty.call(next, "checked");
    this.options = merged;
    this._applyOptions({ previous });
    if (hasChecked && typeof merged.checked === "boolean" && merged.checked !== this.checked) {
      this._applyState(merged.checked, { silent: true, animate: true, source: "options" });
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
    return this.checked ? "dark" : "light";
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
      this.el.removeAttribute("id");
    }
    this.el.setAttribute("aria-label", opts.ariaLabel || "Theme switch");
    this.el.classList.toggle("gts--label-left", opts.labelPosition === "left");
    this.el.classList.toggle("gts--no-hover", !opts.hover);
    this.el.classList.toggle("gts--no-label", !this._hasLabel());
    this.el.disabled = Boolean(opts.disabled);
    this._applyUserClass();
    this._applyUserStyle(previous);
    this._applySizing();
    this._applyColors();
    this._applyMotion();
    this._renderLabel();
    if (previous && (previous.autoFold !== opts.autoFold || previous.autoFoldDelay !== opts.autoFoldDelay)) {
      this._applyFold();
    }
    if (previous && previous.syncDocument !== opts.syncDocument && opts.syncDocument) {
      this._syncPage();
    }
  }
  _hasLabel() {
    const { showLabel, label } = this.options;
    return Boolean(showLabel || label === true || typeof label === "string");
  }
  _renderLabel() {
    if (!this.labelEl) return;
    const opts = this.options;
    if (!this._hasLabel()) {
      this.labelEl.textContent = "";
      this.el.classList.add("gts--no-label");
      return;
    }
    this.el.classList.remove("gts--no-label");
    this.labelEl.textContent = typeof opts.label === "string" ? opts.label : this.checked ? opts.labels.on : opts.labels.off;
    if (opts.labelColor) {
      this.labelEl.style.color = opts.labelColor;
    } else {
      this.labelEl.style.removeProperty("color");
    }
  }
  _applyUserClass() {
    if (this._userClasses) {
      this.el.classList.remove(...this._userClasses.split(/\s+/).filter(Boolean));
    }
    this._userClasses = this.options.className || "";
    if (this._userClasses) {
      this.el.classList.add(...this._userClasses.split(/\s+/).filter(Boolean));
    }
  }
  _applyUserStyle(previous) {
    if (this._userStyleWasString) {
      this.el.style.cssText = "";
      this._userStyleWasString = false;
    }
    if (this._userStyleKeys.size) {
      this._userStyleKeys.forEach((key) => this.el.style.removeProperty(key));
      this._userStyleKeys.clear();
    }
    const style = this.options.style;
    if (!style) return;
    if (typeof style === "string") {
      this.el.style.cssText = style;
      this._userStyleWasString = true;
      return;
    }
    Object.keys(style).forEach((key) => {
      const value = style[key];
      if (value == null) return;
      const property = key.startsWith("--") ? key : kebab(key);
      this.el.style.setProperty(property, String(value));
      this._userStyleKeys.add(property);
    });
  }
  _applySizing() {
    const size = this.options.size;
    this.el.style.setProperty("--gts-size", `${size}px`);
    this.el.style.setProperty("--gts-scale", String(size / 40));
    if (this.options.labelSize) {
      this.el.style.setProperty("--gts-label-size", `${this.options.labelSize}px`);
    } else {
      this.el.style.removeProperty("--gts-label-size");
    }
    if (this.options.labelGap != null) {
      this.el.style.setProperty("--gts-label-gap", `${this.options.labelGap}px`);
    } else {
      this.el.style.removeProperty("--gts-label-gap");
    }
    if (this.options.labelWeight != null) {
      this.el.style.setProperty("--gts-label-weight", String(this.options.labelWeight));
    } else {
      this.el.style.removeProperty("--gts-label-weight");
    }
  }
  _applyColors() {
    var _a;
    this._colorKeys.forEach((key) => this.el.style.removeProperty(key));
    this._colorKeys.clear();
    const preset = (_a = COLOR_PRESETS[this.options.palette]) == null ? void 0 : _a.colors;
    const colors = { ...preset || {}, ...this.options.colors || {} };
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
      !this.options.animate || this.options.respectReducedMotion && reducedMotion()
    );
    const motion = this.noMotion ? 1e-4 : 1 / clamp(this.options.speed, 0.25, 4);
    this.el.style.setProperty("--gts-motion", String(motion));
    this.motion = motion;
  }
  _duration(ms) {
    return this.noMotion ? 1 : Math.max(1, Math.round(ms / this.options.speed));
  }
  _queryMotion() {
    var _a;
    this._reducedMotionQuery = canUseDOM && window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    this._onReducedMotion = () => {
      this._applyMotion();
    };
    if ((_a = this._reducedMotionQuery) == null ? void 0 : _a.addEventListener) {
      this._reducedMotionQuery.addEventListener("change", this._onReducedMotion);
    }
  }
  _removeMotionListeners() {
    var _a;
    if ((_a = this._reducedMotionQuery) == null ? void 0 : _a.removeEventListener) {
      this._reducedMotionQuery.removeEventListener("change", this._onReducedMotion);
    }
  }
  _bindEvents() {
    var _a;
    this._onClick = () => this.toggle();
    this.el.addEventListener("click", this._onClick);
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
        this.focused = this.el.matches(":focus-visible");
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
      if (event.key === " " || event.key === "Enter") {
        this.focused = true;
        this._scheduleFold();
      }
    };
    this.el.addEventListener("pointerenter", this._onPointerEnter);
    this.el.addEventListener("pointerleave", this._onPointerLeave);
    this.el.addEventListener("focus", this._onFocus);
    this.el.addEventListener("blur", this._onBlur);
    this.el.addEventListener("keydown", this._onKeyDown);
    this._onStorage = (event) => {
      if (!this.options.persist || !this.options.syncTabs || event.key !== this.options.storageKey) {
        return;
      }
      if (event.newValue !== "dark" && event.newValue !== "light") return;
      const next = event.newValue === "dark";
      if (next !== this.checked) {
        this._applyState(next, { silent: false, source: "storage" });
      }
    };
    window.addEventListener("storage", this._onStorage);
    this._removeStorageListener = () => window.removeEventListener("storage", this._onStorage);
    this._systemQuery = canUseDOM && window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
    this._onSystemTheme = (event) => {
      if (!this.options.followSystem || this.userInteracted) return;
      const next = event.matches;
      if (next !== this.checked) {
        this._applyState(next, { silent: false, source: "system" });
      }
    };
    if ((_a = this._systemQuery) == null ? void 0 : _a.addEventListener) {
      this._systemQuery.addEventListener("change", this._onSystemTheme);
    }
    this._removeSystemListener = () => {
      var _a2;
      if ((_a2 = this._systemQuery) == null ? void 0 : _a2.removeEventListener) {
        this._systemQuery.removeEventListener("change", this._onSystemTheme);
      }
    };
  }
  _applyFold({ initial = false } = {}) {
    const shouldCollapse = this.options.autoFold && !this.hovered && !this.focused;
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
    var _a, _b;
    if (next === this.collapsed) {
      this.el.classList.toggle("is-collapsed", next);
      return;
    }
    this.collapsed = next;
    this.el.classList.toggle("is-collapsed", next);
    if (!initial && this._ready) {
      this.el.dispatchEvent(
        new CustomEvent("foldchange", {
          bubbles: true,
          detail: { collapsed: next, instance: this }
        })
      );
      (_b = (_a = this.options).onFoldChange) == null ? void 0 : _b.call(_a, next, this);
    }
  }
  _applyState(next, { initial = false, silent = false, animate = true, source = "api" } = {}) {
    var _a, _b;
    this.checked = next;
    this.el.classList.toggle("is-night", next);
    this.el.setAttribute("aria-checked", String(next));
    this._renderLabel();
    const instant = initial || !animate || this.noMotion;
    if (instant) {
      this._jumpToState(next);
    } else {
      this._playState(next);
    }
    this._scheduleFold();
    this._syncPage();
    if (this.options.persist && !initial && source !== "system") {
      storage.set(this.options.storageKey, next ? "dark" : "light");
    }
    if (!silent) {
      const detail = { checked: next, theme: next ? "dark" : "light", instance: this, source };
      this.el.dispatchEvent(new CustomEvent("change", { bubbles: true, detail }));
      (_b = (_a = this.options).onChange) == null ? void 0 : _b.call(_a, next, this);
    }
  }
  _jumpToState(night) {
    this._cancelMain();
    this._cancelTwinkles();
    this.el.classList.add("gts--instant");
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
      star.style.transform = "";
    });
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        this.el.classList.remove("gts--instant");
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
      moon: this._matrix(this.moon).e
    };
  }
  _animateThumb(from, night) {
    const frames = night ? [
      { offset: 0, transform: `translateX(${from}px)`, easing: EASE_IN_OUT },
      { offset: 0.4, transform: "translateX(66px)", easing: EASE_OUT },
      { offset: 1, transform: "translateX(63px)" }
    ] : [
      { offset: 0, transform: `translateX(${from}px)`, easing: EASE_IN_OUT },
      { offset: 0.4615, transform: "translateX(2px)", easing: EASE_OUT },
      { offset: 1, transform: "translateX(4px)" }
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
          { offset: 1, transform: `translateX(${settle}px)` }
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
            { offset: 1, transform: `translateY(${CLOUD_CHECK[index]}px)` }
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
          { offset: 1, transform: "translateY(0px)" }
        ],
        index === 0 ? 3600 : 2800
      );
    });
  }
  _animateStars(from, night) {
    const frames = night ? [
      { offset: 0, transform: `translateY(${from}px)`, easing: EASE_IN_OUT },
      { offset: 0.4615, transform: "translateY(3px)", easing: EASE_OUT },
      { offset: 1, transform: "translateY(0px)" }
    ] : [
      { offset: 0, transform: `translateY(${from}px)`, easing: EASE_IN_OUT },
      { offset: 1, transform: "translateY(-36px)" }
    ];
    this._animate(this.stars, frames, night ? 1300 : 600);
  }
  _animateMoon(from, night) {
    const frames = night ? [
      { offset: 0, transform: `translateX(${from}px)`, easing: EASE_IN_OUT },
      { offset: 0.4615, transform: "translateX(-1px)", easing: EASE_OUT },
      { offset: 1, transform: "translateX(0px)" }
    ] : [
      { offset: 0, transform: `translateX(${from}px)`, easing: EASE_IN_OUT },
      { offset: 1, transform: "translateX(34px)" }
    ];
    this._animate(this.moon, frames, night ? 1300 : 600);
  }
  _startTwinkles() {
    this._cancelTwinkles();
    if (this.noMotion) return;
    this.starEls.forEach((el) => {
      const config = TWINKLES[el.getAttribute("data-star")];
      if (!config) return;
      const [hold, blink, end] = config;
      const frames = [
        { offset: 0, transform: "scaleX(1)" },
        { offset: hold / end, transform: "scaleX(1)" },
        { offset: blink / end, transform: "scaleX(0)" },
        { offset: 1, transform: "scaleX(1)" }
      ];
      this.twinkles.push(
        el.animate(frames, { duration: this._duration(end), fill: "both" })
      );
    });
  }
  _animate(el, frames, duration) {
    if (!el) return null;
    const animation = el.animate(frames, {
      duration: this._duration(duration),
      fill: "both"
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
    if (!value || value === "none") return new DOMMatrixReadOnly();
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
};
__publicField(_GorgeousThemeSwitch, "defaults", DEFAULTS);
var GorgeousThemeSwitch = _GorgeousThemeSwitch;
function readElementOptions(element) {
  const options = {};
  const bool = (name) => element.hasAttribute(name) && element.getAttribute(name) !== "false";
  const str = (name) => element.getAttribute(name);
  const num = (name) => str(name) == null ? void 0 : Number(str(name));
  if (str("size") != null) options.size = str("size");
  if (num("speed") != null) options.speed = num("speed");
  if (element.hasAttribute("auto-fold")) options.autoFold = true;
  if (num("auto-fold-delay") != null) options.autoFoldDelay = num("auto-fold-delay");
  if (bool("show-label")) options.showLabel = true;
  if (str("label") != null) options.label = str("label");
  if (str("label-on") != null || str("label-off") != null) {
    options.labels = {
      ...DEFAULT_LABELS,
      ...str("label-on") != null ? { on: str("label-on") } : {},
      ...str("label-off") != null ? { off: str("label-off") } : {}
    };
  }
  if (bool("label-left")) options.labelPosition = "left";
  if (bool("checked")) options.checked = true;
  if (bool("default-checked")) options.defaultChecked = true;
  if (bool("sync-document")) options.syncDocument = true;
  if (bool("persist")) options.persist = true;
  if (str("storage-key") != null) options.storageKey = str("storage-key");
  if (bool("disabled")) options.disabled = true;
  if (element.hasAttribute("animate")) options.animate = bool("animate");
  if (element.hasAttribute("hover")) options.hover = bool("hover");
  if (bool("no-hover")) options.hover = false;
  if (str("aria-label") != null) options.ariaLabel = str("aria-label");
  if (str("theme-attribute") != null) options.themeAttribute = str("theme-attribute");
  if (str("dark-class") != null) options.darkClass = str("dark-class");
  if (str("light-class") != null) options.lightClass = str("light-class");
  if (bool("meta-theme-color")) options.metaThemeColor = true;
  if (str("initial-theme") != null) options.initialTheme = str("initial-theme");
  if (str("theme") != null) options.initialTheme = str("theme");
  if (str("palette") != null) options.palette = str("palette");
  if (str("colors") != null) {
    try {
      options.colors = JSON.parse(str("colors"));
    } catch (error) {
    }
  }
  return options;
}
function defineGorgeousThemeSwitch(tag = "gorgeous-theme-switch") {
  if (!canUseDOM || typeof customElements === "undefined") return null;
  if (customElements.get(tag)) return customElements.get(tag);
  class GorgeousThemeSwitchElement extends HTMLElement {
    static get observedAttributes() {
      return [
        "checked",
        "default-checked",
        "size",
        "speed",
        "auto-fold",
        "auto-fold-delay",
        "show-label",
        "label",
        "label-on",
        "label-off",
        "label-left",
        "sync-document",
        "persist",
        "storage-key",
        "disabled",
        "animate",
        "hover",
        "no-hover",
        "aria-label",
        "theme-attribute",
        "dark-class",
        "light-class",
        "meta-theme-color",
        "initial-theme",
        "theme",
        "palette",
        "colors"
      ];
    }
    connectedCallback() {
      if (this._instance) return;
      this._instance = new GorgeousThemeSwitch(this, readElementOptions(this));
      this._onChange = (event) => {
        if (!event.detail || event.detail.instance !== this._instance) return;
        this.toggleAttribute("checked", event.detail.checked);
      };
      this._instance.el.addEventListener("change", this._onChange);
    }
    disconnectedCallback() {
      if (this._instance) {
        this._instance.el.removeEventListener("change", this._onChange);
        this._instance.destroy();
        this._instance = null;
      }
    }
    attributeChangedCallback(name, oldValue, newValue) {
      if (!this._instance || oldValue === newValue) return;
      const options = readElementOptions(this);
      if (name === "checked") {
        const next = this.hasAttribute("checked");
        if (next !== this._instance.checked) {
          this._instance.setChecked(next, { silent: true });
        }
        return;
      }
      this._instance.setOptions(options);
    }
    get checked() {
      var _a;
      return Boolean((_a = this._instance) == null ? void 0 : _a.checked);
    }
    set checked(value) {
      var _a;
      this.toggleAttribute("checked", Boolean(value));
      (_a = this._instance) == null ? void 0 : _a.setChecked(Boolean(value));
    }
    get instance() {
      return this._instance;
    }
    toggle() {
      var _a;
      (_a = this._instance) == null ? void 0 : _a.toggle();
    }
    setChecked(value, options) {
      var _a;
      (_a = this._instance) == null ? void 0 : _a.setChecked(value, options);
    }
    setSize(value) {
      var _a;
      (_a = this._instance) == null ? void 0 : _a.setSize(value);
    }
    setPalette(value) {
      var _a;
      (_a = this._instance) == null ? void 0 : _a.setPalette(value);
    }
    setSpeed(value) {
      var _a;
      (_a = this._instance) == null ? void 0 : _a.setSpeed(value);
    }
  }
  customElements.define(tag, GorgeousThemeSwitchElement);
  return GorgeousThemeSwitchElement;
}

// src/vue/GorgeousThemeSwitch.js
var OPTION_KEYS = [
  "size",
  "speed",
  "animate",
  "respectReducedMotion",
  "autoFold",
  "autoFoldDelay",
  "hover",
  "disabled",
  "showLabel",
  "label",
  "labels",
  "labelPosition",
  "labelSize",
  "labelGap",
  "labelWeight",
  "labelColor",
  "colors",
  "palette",
  "id",
  "ariaLabel",
  "syncDocument",
  "themeTarget",
  "themeAttribute",
  "darkClass",
  "lightClass",
  "colorScheme",
  "metaThemeColor",
  "persist",
  "storageKey",
  "syncTabs",
  "initialTheme",
  "system",
  "followSystem"
];
var commonProps = {
  size: { type: [Number, String], default: void 0 },
  speed: { type: Number, default: void 0 },
  animate: { type: Boolean, default: true },
  respectReducedMotion: { type: Boolean, default: true },
  autoFold: { type: Boolean, default: false },
  autoFoldDelay: { type: Number, default: void 0 },
  hover: { type: Boolean, default: true },
  disabled: { type: Boolean, default: false },
  showLabel: { type: Boolean, default: false },
  label: { type: [Boolean, String], default: void 0 },
  labels: { type: Object, default: void 0 },
  labelPosition: { type: String, default: void 0 },
  labelSize: { type: Number, default: void 0 },
  labelGap: { type: Number, default: void 0 },
  labelWeight: { type: [Number, String], default: void 0 },
  labelColor: { type: String, default: void 0 },
  colors: { type: Object, default: void 0 },
  palette: { type: String, default: void 0 },
  id: { type: String, default: void 0 },
  ariaLabel: { type: String, default: void 0 },
  syncDocument: { type: Boolean, default: false },
  themeTarget: { type: [Object, String], default: void 0 },
  themeAttribute: { type: String, default: void 0 },
  darkClass: { type: String, default: void 0 },
  lightClass: { type: String, default: void 0 },
  colorScheme: { type: Boolean, default: true },
  metaThemeColor: { type: [Boolean, Object], default: false },
  persist: { type: Boolean, default: false },
  storageKey: { type: String, default: void 0 },
  syncTabs: { type: Boolean, default: false },
  initialTheme: { type: String, default: void 0 },
  system: { type: Boolean, default: false },
  followSystem: { type: Boolean, default: false }
};
function classToString(value) {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.map(classToString).filter(Boolean).join(" ");
  if (typeof value === "object") {
    return Object.keys(value).filter((key) => value[key]).join(" ");
  }
  return "";
}
function pickOptions(props) {
  const options = {};
  OPTION_KEYS.forEach((key) => {
    if (props[key] !== void 0) options[key] = props[key];
  });
  return options;
}
var GorgeousThemeSwitch2 = (0, import_vue.defineComponent)({
  name: "GorgeousThemeSwitch",
  inheritAttrs: false,
  props: {
    modelValue: { type: Boolean, default: void 0 },
    defaultChecked: { type: Boolean, default: false },
    ...commonProps
  },
  emits: ["update:modelValue", "change", "fold-change", "ready"],
  setup(props, { emit, expose }) {
    const attrs = (0, import_vue.useAttrs)();
    const host = (0, import_vue.ref)(null);
    const instance = (0, import_vue.ref)(null);
    let core = null;
    const isControlled = () => props.modelValue !== void 0;
    const buildOptions = () => {
      const options = pickOptions(props);
      const className = classToString(attrs.class);
      if (className) options.className = className;
      if (attrs.style !== void 0) options.style = attrs.style;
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
    (0, import_vue.onMounted)(() => {
      core = new GorgeousThemeSwitch(host.value, {
        ...buildInitialOptions(),
        onChange: (next, api) => {
          emit("update:modelValue", next);
          if (!isControlled()) emit("change", next, api);
        },
        onBeforeChange: (next, api) => {
          if (isControlled()) {
            emit("update:modelValue", next);
            emit("change", next, api);
            return false;
          }
          return void 0;
        },
        onFoldChange: (collapsed, api) => emit("fold-change", collapsed, api),
        onReady: (api) => emit("ready", api)
      });
      instance.value = core;
      core.setOptions(buildOptions());
    });
    (0, import_vue.watchEffect)(() => {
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
    (0, import_vue.watch)(
      () => props.modelValue,
      (value) => {
        if (value !== void 0 && core && core.checked !== value) {
          core.setChecked(value, { silent: true });
        }
      }
    );
    (0, import_vue.onBeforeUnmount)(() => {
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
        return core == null ? void 0 : core.element;
      },
      toggle: () => core == null ? void 0 : core.toggle(),
      setChecked: (value, options) => core == null ? void 0 : core.setChecked(value, options),
      setTheme: (theme) => core == null ? void 0 : core.setTheme(theme),
      setSize: (value) => core == null ? void 0 : core.setSize(value),
      setSpeed: (value) => core == null ? void 0 : core.setSpeed(value),
      setAutoFold: (value, delay) => core == null ? void 0 : core.setAutoFold(value, delay),
      setDisabled: (value) => core == null ? void 0 : core.setDisabled(value),
      setColors: (value) => core == null ? void 0 : core.setColors(value),
      setPalette: (value) => core == null ? void 0 : core.setPalette(value),
      setOptions: (value) => core == null ? void 0 : core.setOptions(value)
    });
    return () => (0, import_vue.h)("div", { ref: host, style: { display: "contents" } });
  }
});
function useGorgeousTheme(options = {}) {
  const {
    defaultTheme = "light",
    system = false,
    followSystem = false,
    persist = false,
    storageKey = "gorgeous-theme",
    syncDocument = true,
    themeTarget,
    themeAttribute = "data-theme",
    darkClass = "",
    lightClass = "",
    colorScheme = true,
    metaThemeColor = false,
    onChange
  } = options;
  const isDark = (0, import_vue.ref)(
    resolveInitialChecked({
      initialTheme: defaultTheme,
      persist,
      storageKey,
      system,
      followSystem
    })
  );
  const theme = (0, import_vue.computed)(() => isDark.value ? "dark" : "light");
  (0, import_vue.watch)(
    isDark,
    (value) => {
      if (syncDocument) {
        applyPageTheme(value, {
          themeTarget,
          themeAttribute,
          darkClass,
          lightClass,
          colorScheme,
          metaThemeColor
        });
      }
      if (persist) {
        try {
          window.localStorage.setItem(storageKey, value ? "dark" : "light");
        } catch (error) {
        }
      }
      onChange == null ? void 0 : onChange(value);
    },
    { immediate: true }
  );
  if (persist && typeof window !== "undefined") {
    const onStorage = (event) => {
      if (event.key !== storageKey) return;
      if (event.newValue !== "dark" && event.newValue !== "light") return;
      isDark.value = event.newValue === "dark";
    };
    window.addEventListener("storage", onStorage);
    (0, import_vue.onScopeDispose)(() => window.removeEventListener("storage", onStorage));
  }
  const setTheme = (value) => {
    isDark.value = value === "dark" || value === true;
  };
  const toggle = () => {
    isDark.value = !isDark.value;
  };
  const switchProps = (0, import_vue.computed)(() => ({
    modelValue: isDark.value,
    "onUpdate:modelValue": (value) => {
      isDark.value = Boolean(value);
    },
    syncDocument: false,
    persist: false
  }));
  return {
    isDark,
    theme,
    setTheme,
    toggle,
    switchProps
  };
}
