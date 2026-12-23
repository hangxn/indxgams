/* indxgams — tema Material 3.
   Dimuat di <head> sebelum CSS agar tema tersimpan terpasang sebelum
   paint pertama (tanpa inline script, CSP tetap script-src 'self').
   Palet diturunkan dari satu seed color; primary digeser otomatis
   sampai kontras teksnya >= 4,9:1, jadi warna custom apa pun tetap
   terbaca (AA) di mode terang maupun gelap. */
(function () {
  "use strict";

  var SEEDS = {
    merah: "#e50914",
    ungu: "#7b1fa2",
    biru: "#1565c0",
    teal: "#00897b",
    hijau: "#2e7d32",
    oranye: "#e65100",
    pink: "#c2185b"
  };
  var MODES = ["terang", "gelap", "sistem"];
  var KEY = "indxgams-theme";
  var DEFAULTS = { seed: "merah", custom: "", mode: "gelap" };

  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }

  function hexToHsl(hex) {
    var r = parseInt(hex.slice(1, 3), 16) / 255;
    var g = parseInt(hex.slice(3, 5), 16) / 255;
    var b = parseInt(hex.slice(5, 7), 16) / 255;
    var max = Math.max(r, g, b), min = Math.min(r, g, b);
    var l = (max + min) / 2, h = 0, s = 0, d = max - min;
    if (d) {
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
      else if (max === g) h = ((b - r) / d + 2) * 60;
      else h = ((r - g) / d + 4) * 60;
    }
    return [h, s, l];
  }

  function hslToRgb(h, s, l) {
    h = ((h % 360) + 360) % 360 / 360;
    if (!s) return [l, l, l];
    var q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    var p = 2 * l - q;
    function hue(t) {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    }
    return [hue(h + 1 / 3), hue(h), hue(h - 1 / 3)];
  }

  function luminance(rgb) {
    function f(c) { return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
    return 0.2126 * f(rgb[0]) + 0.7152 * f(rgb[1]) + 0.0722 * f(rgb[2]);
  }

  function contrast(a, b) {
    var la = luminance(a), lb = luminance(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  }

  function css(h, s, l) {
    return "hsl(" + Math.round(h) + " " + Math.round(clamp(s, 0, 1) * 100) + "% " +
      Math.round(clamp(l, 0, 1) * 100) + "%)";
  }

  function hexOf(h, s, l) {
    return "#" + hslToRgb(h, s, l).map(function (c) {
      return ("0" + Math.round(clamp(c, 0, 1) * 255).toString(16)).slice(-2);
    }).join("");
  }

  /* Turunkan token Material 3 lengkap dari seed + mode ter-resolve. */
  function palette(seedHex, dark) {
    var hsl = hexToHsl(seedHex);
    var h = hsl[0];
    var s = hsl[1] < 0.12 ? hsl[1] : clamp(hsl[1], 0.45, 0.92);
    var vars = {}, pl, i;
    if (dark) {
      var surface = hslToRgb(h, s * 0.18, 0.07);
      var onPrimary = hslToRgb(h, s, 0.12);
      pl = 0.70;
      while (pl < 0.92 &&
          (contrast(onPrimary, hslToRgb(h, s, pl)) < 4.9 ||
           contrast(surface, hslToRgb(h, s, pl)) < 4.9)) pl += 0.02;
      vars = {
        "--primary": css(h, s, pl),
        "--on-primary": css(h, s, 0.12),
        "--primary-container": css(h, s * 0.7, 0.23),
        "--on-primary-container": css(h, s * 0.55, 0.92),
        "--secondary-container": css(h, s * 0.35, 0.24),
        "--on-secondary-container": css(h, s * 0.4, 0.88),
        "--surface": css(h, s * 0.18, 0.07),
        "--surface-low": css(h, s * 0.16, 0.10),
        "--surface-container": css(h, s * 0.15, 0.13),
        "--surface-high": css(h, s * 0.14, 0.17),
        "--surface-highest": css(h, s * 0.13, 0.21),
        "--on-surface": css(h, s * 0.15, 0.92),
        "--on-surface-variant": css(h, s * 0.12, 0.78),
        "--outline": css(h, s * 0.1, 0.55),
        "--outline-variant": css(h, s * 0.12, 0.28),
        "--inverse-surface": css(h, s * 0.2, 0.90),
        "--inverse-on-surface": css(h, s * 0.3, 0.15),
        "--error": "#ffb4ab",
        "--on-error": "#690005",
        "--star": "#ffb300"
      };
      vars._surfaceHex = hexOf(h, s * 0.18, 0.07);
    } else {
      pl = 0.38;
      while (pl > 0.08 && contrast([1, 1, 1], hslToRgb(h, s, pl)) < 4.9) pl -= 0.02;
      vars = {
        "--primary": css(h, s, pl),
        "--on-primary": "#ffffff",
        "--primary-container": css(h, s * 0.75, 0.90),
        "--on-primary-container": css(h, s, 0.22),
        "--secondary-container": css(h, s * 0.4, 0.88),
        "--on-secondary-container": css(h, s * 0.5, 0.25),
        "--surface": css(h, s * 0.25, 0.985),
        "--surface-low": css(h, s * 0.22, 0.96),
        "--surface-container": css(h, s * 0.2, 0.94),
        "--surface-high": css(h, s * 0.18, 0.92),
        "--surface-highest": css(h, s * 0.16, 0.90),
        "--on-surface": css(h, s * 0.2, 0.12),
        "--on-surface-variant": css(h, s * 0.15, 0.32),
        "--outline": css(h, s * 0.1, 0.48),
        "--outline-variant": css(h, s * 0.15, 0.80),
        "--inverse-surface": css(h, s * 0.25, 0.18),
        "--inverse-on-surface": css(h, s * 0.2, 0.94),
        "--error": "#ba1a1a",
        "--on-error": "#ffffff",
        "--star": "#e65100"
      };
      vars._surfaceHex = hexOf(h, s * 0.25, 0.985);
    }
    /* Aksen hero: hero kini permukaan tonal tema (primary-container).
       Geser aksen dari primary sampai kontrasnya vs container >= 4,9:1
       di kedua mode, untuk seed/custom apa pun. */
    var container = dark ? hslToRgb(h, s * 0.7, 0.23) : hslToRgb(h, s * 0.75, 0.90);
    var al = pl;
    if (dark) {
      while (al < 0.95 && contrast(container, hslToRgb(h, s, al)) < 4.9) al += 0.02;
    } else {
      while (al > 0.05 && contrast(container, hslToRgb(h, s, al)) < 4.9) al -= 0.02;
    }
    vars["--hero-accent"] = css(h, s, al);
    return vars;
  }

  function validHex(v) { return typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v); }

  function load() {
    var state = { seed: DEFAULTS.seed, custom: DEFAULTS.custom, mode: DEFAULTS.mode };
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || "null");
      if (raw && typeof raw === "object") {
        if (raw.seed === "custom" && validHex(raw.custom)) {
          state.seed = "custom";
          state.custom = raw.custom.toLowerCase();
        } else if (Object.prototype.hasOwnProperty.call(SEEDS, raw.seed)) {
          state.seed = raw.seed;
        }
        if (MODES.indexOf(raw.mode) !== -1) state.mode = raw.mode;
      }
    } catch (err) { /* storage rusak: pakai default */ }
    return state;
  }

  function save(state) {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (err) {}
  }

  var systemDark = window.matchMedia("(prefers-color-scheme: dark)");
  var current = load();

  function apply(state) {
    current = state;
    var dark = state.mode === "gelap" || (state.mode === "sistem" && systemDark.matches);
    var seedHex = state.seed === "custom" ? state.custom : SEEDS[state.seed];
    var vars = palette(seedHex, dark);
    var root = document.documentElement;
    root.setAttribute("data-mode", dark ? "dark" : "light");
    root.setAttribute("data-mode-choice", state.mode);
    root.setAttribute("data-seed", state.seed);
    for (var name in vars) {
      if (name.charAt(0) === "-") root.style.setProperty(name, vars[name]);
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", vars._surfaceHex);
    return dark;
  }

  if (systemDark.addEventListener) {
    systemDark.addEventListener("change", function () {
      if (current.mode === "sistem") apply(current);
    });
  }

  window.IndxTheme = {
    SEEDS: SEEDS,
    apply: apply,
    save: save,
    load: load,
    validHex: validHex,
    current: function () { return current; }
  };

  apply(current);
})();
