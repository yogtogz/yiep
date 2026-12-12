"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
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
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// node_modules/color-name/index.js
var require_color_name = __commonJS({
  "node_modules/color-name/index.js"(exports2, module2) {
    "use strict";
    module2.exports = {
      "aliceblue": [240, 248, 255],
      "antiquewhite": [250, 235, 215],
      "aqua": [0, 255, 255],
      "aquamarine": [127, 255, 212],
      "azure": [240, 255, 255],
      "beige": [245, 245, 220],
      "bisque": [255, 228, 196],
      "black": [0, 0, 0],
      "blanchedalmond": [255, 235, 205],
      "blue": [0, 0, 255],
      "blueviolet": [138, 43, 226],
      "brown": [165, 42, 42],
      "burlywood": [222, 184, 135],
      "cadetblue": [95, 158, 160],
      "chartreuse": [127, 255, 0],
      "chocolate": [210, 105, 30],
      "coral": [255, 127, 80],
      "cornflowerblue": [100, 149, 237],
      "cornsilk": [255, 248, 220],
      "crimson": [220, 20, 60],
      "cyan": [0, 255, 255],
      "darkblue": [0, 0, 139],
      "darkcyan": [0, 139, 139],
      "darkgoldenrod": [184, 134, 11],
      "darkgray": [169, 169, 169],
      "darkgreen": [0, 100, 0],
      "darkgrey": [169, 169, 169],
      "darkkhaki": [189, 183, 107],
      "darkmagenta": [139, 0, 139],
      "darkolivegreen": [85, 107, 47],
      "darkorange": [255, 140, 0],
      "darkorchid": [153, 50, 204],
      "darkred": [139, 0, 0],
      "darksalmon": [233, 150, 122],
      "darkseagreen": [143, 188, 143],
      "darkslateblue": [72, 61, 139],
      "darkslategray": [47, 79, 79],
      "darkslategrey": [47, 79, 79],
      "darkturquoise": [0, 206, 209],
      "darkviolet": [148, 0, 211],
      "deeppink": [255, 20, 147],
      "deepskyblue": [0, 191, 255],
      "dimgray": [105, 105, 105],
      "dimgrey": [105, 105, 105],
      "dodgerblue": [30, 144, 255],
      "firebrick": [178, 34, 34],
      "floralwhite": [255, 250, 240],
      "forestgreen": [34, 139, 34],
      "fuchsia": [255, 0, 255],
      "gainsboro": [220, 220, 220],
      "ghostwhite": [248, 248, 255],
      "gold": [255, 215, 0],
      "goldenrod": [218, 165, 32],
      "gray": [128, 128, 128],
      "green": [0, 128, 0],
      "greenyellow": [173, 255, 47],
      "grey": [128, 128, 128],
      "honeydew": [240, 255, 240],
      "hotpink": [255, 105, 180],
      "indianred": [205, 92, 92],
      "indigo": [75, 0, 130],
      "ivory": [255, 255, 240],
      "khaki": [240, 230, 140],
      "lavender": [230, 230, 250],
      "lavenderblush": [255, 240, 245],
      "lawngreen": [124, 252, 0],
      "lemonchiffon": [255, 250, 205],
      "lightblue": [173, 216, 230],
      "lightcoral": [240, 128, 128],
      "lightcyan": [224, 255, 255],
      "lightgoldenrodyellow": [250, 250, 210],
      "lightgray": [211, 211, 211],
      "lightgreen": [144, 238, 144],
      "lightgrey": [211, 211, 211],
      "lightpink": [255, 182, 193],
      "lightsalmon": [255, 160, 122],
      "lightseagreen": [32, 178, 170],
      "lightskyblue": [135, 206, 250],
      "lightslategray": [119, 136, 153],
      "lightslategrey": [119, 136, 153],
      "lightsteelblue": [176, 196, 222],
      "lightyellow": [255, 255, 224],
      "lime": [0, 255, 0],
      "limegreen": [50, 205, 50],
      "linen": [250, 240, 230],
      "magenta": [255, 0, 255],
      "maroon": [128, 0, 0],
      "mediumaquamarine": [102, 205, 170],
      "mediumblue": [0, 0, 205],
      "mediumorchid": [186, 85, 211],
      "mediumpurple": [147, 112, 219],
      "mediumseagreen": [60, 179, 113],
      "mediumslateblue": [123, 104, 238],
      "mediumspringgreen": [0, 250, 154],
      "mediumturquoise": [72, 209, 204],
      "mediumvioletred": [199, 21, 133],
      "midnightblue": [25, 25, 112],
      "mintcream": [245, 255, 250],
      "mistyrose": [255, 228, 225],
      "moccasin": [255, 228, 181],
      "navajowhite": [255, 222, 173],
      "navy": [0, 0, 128],
      "oldlace": [253, 245, 230],
      "olive": [128, 128, 0],
      "olivedrab": [107, 142, 35],
      "orange": [255, 165, 0],
      "orangered": [255, 69, 0],
      "orchid": [218, 112, 214],
      "palegoldenrod": [238, 232, 170],
      "palegreen": [152, 251, 152],
      "paleturquoise": [175, 238, 238],
      "palevioletred": [219, 112, 147],
      "papayawhip": [255, 239, 213],
      "peachpuff": [255, 218, 185],
      "peru": [205, 133, 63],
      "pink": [255, 192, 203],
      "plum": [221, 160, 221],
      "powderblue": [176, 224, 230],
      "purple": [128, 0, 128],
      "rebeccapurple": [102, 51, 153],
      "red": [255, 0, 0],
      "rosybrown": [188, 143, 143],
      "royalblue": [65, 105, 225],
      "saddlebrown": [139, 69, 19],
      "salmon": [250, 128, 114],
      "sandybrown": [244, 164, 96],
      "seagreen": [46, 139, 87],
      "seashell": [255, 245, 238],
      "sienna": [160, 82, 45],
      "silver": [192, 192, 192],
      "skyblue": [135, 206, 235],
      "slateblue": [106, 90, 205],
      "slategray": [112, 128, 144],
      "slategrey": [112, 128, 144],
      "snow": [255, 250, 250],
      "springgreen": [0, 255, 127],
      "steelblue": [70, 130, 180],
      "tan": [210, 180, 140],
      "teal": [0, 128, 128],
      "thistle": [216, 191, 216],
      "tomato": [255, 99, 71],
      "turquoise": [64, 224, 208],
      "violet": [238, 130, 238],
      "wheat": [245, 222, 179],
      "white": [255, 255, 255],
      "whitesmoke": [245, 245, 245],
      "yellow": [255, 255, 0],
      "yellowgreen": [154, 205, 50]
    };
  }
});

// node_modules/color-convert/conversions.js
var require_conversions = __commonJS({
  "node_modules/color-convert/conversions.js"(exports2, module2) {
    var cssKeywords = require_color_name();
    var reverseKeywords = {};
    for (const key of Object.keys(cssKeywords)) {
      reverseKeywords[cssKeywords[key]] = key;
    }
    var convert = {
      rgb: { channels: 3, labels: "rgb" },
      hsl: { channels: 3, labels: "hsl" },
      hsv: { channels: 3, labels: "hsv" },
      hwb: { channels: 3, labels: "hwb" },
      cmyk: { channels: 4, labels: "cmyk" },
      xyz: { channels: 3, labels: "xyz" },
      lab: { channels: 3, labels: "lab" },
      lch: { channels: 3, labels: "lch" },
      hex: { channels: 1, labels: ["hex"] },
      keyword: { channels: 1, labels: ["keyword"] },
      ansi16: { channels: 1, labels: ["ansi16"] },
      ansi256: { channels: 1, labels: ["ansi256"] },
      hcg: { channels: 3, labels: ["h", "c", "g"] },
      apple: { channels: 3, labels: ["r16", "g16", "b16"] },
      gray: { channels: 1, labels: ["gray"] }
    };
    module2.exports = convert;
    for (const model of Object.keys(convert)) {
      if (!("channels" in convert[model])) {
        throw new Error("missing channels property: " + model);
      }
      if (!("labels" in convert[model])) {
        throw new Error("missing channel labels property: " + model);
      }
      if (convert[model].labels.length !== convert[model].channels) {
        throw new Error("channel and label counts mismatch: " + model);
      }
      const { channels, labels } = convert[model];
      delete convert[model].channels;
      delete convert[model].labels;
      Object.defineProperty(convert[model], "channels", { value: channels });
      Object.defineProperty(convert[model], "labels", { value: labels });
    }
    convert.rgb.hsl = function(rgb) {
      const r = rgb[0] / 255;
      const g = rgb[1] / 255;
      const b = rgb[2] / 255;
      const min = Math.min(r, g, b);
      const max = Math.max(r, g, b);
      const delta = max - min;
      let h;
      let s;
      if (max === min) {
        h = 0;
      } else if (r === max) {
        h = (g - b) / delta;
      } else if (g === max) {
        h = 2 + (b - r) / delta;
      } else if (b === max) {
        h = 4 + (r - g) / delta;
      }
      h = Math.min(h * 60, 360);
      if (h < 0) {
        h += 360;
      }
      const l = (min + max) / 2;
      if (max === min) {
        s = 0;
      } else if (l <= 0.5) {
        s = delta / (max + min);
      } else {
        s = delta / (2 - max - min);
      }
      return [h, s * 100, l * 100];
    };
    convert.rgb.hsv = function(rgb) {
      let rdif;
      let gdif;
      let bdif;
      let h;
      let s;
      const r = rgb[0] / 255;
      const g = rgb[1] / 255;
      const b = rgb[2] / 255;
      const v = Math.max(r, g, b);
      const diff = v - Math.min(r, g, b);
      const diffc = function(c) {
        return (v - c) / 6 / diff + 1 / 2;
      };
      if (diff === 0) {
        h = 0;
        s = 0;
      } else {
        s = diff / v;
        rdif = diffc(r);
        gdif = diffc(g);
        bdif = diffc(b);
        if (r === v) {
          h = bdif - gdif;
        } else if (g === v) {
          h = 1 / 3 + rdif - bdif;
        } else if (b === v) {
          h = 2 / 3 + gdif - rdif;
        }
        if (h < 0) {
          h += 1;
        } else if (h > 1) {
          h -= 1;
        }
      }
      return [
        h * 360,
        s * 100,
        v * 100
      ];
    };
    convert.rgb.hwb = function(rgb) {
      const r = rgb[0];
      const g = rgb[1];
      let b = rgb[2];
      const h = convert.rgb.hsl(rgb)[0];
      const w = 1 / 255 * Math.min(r, Math.min(g, b));
      b = 1 - 1 / 255 * Math.max(r, Math.max(g, b));
      return [h, w * 100, b * 100];
    };
    convert.rgb.cmyk = function(rgb) {
      const r = rgb[0] / 255;
      const g = rgb[1] / 255;
      const b = rgb[2] / 255;
      const k = Math.min(1 - r, 1 - g, 1 - b);
      const c = (1 - r - k) / (1 - k) || 0;
      const m = (1 - g - k) / (1 - k) || 0;
      const y = (1 - b - k) / (1 - k) || 0;
      return [c * 100, m * 100, y * 100, k * 100];
    };
    function comparativeDistance(x, y) {
      return (x[0] - y[0]) ** 2 + (x[1] - y[1]) ** 2 + (x[2] - y[2]) ** 2;
    }
    convert.rgb.keyword = function(rgb) {
      const reversed = reverseKeywords[rgb];
      if (reversed) {
        return reversed;
      }
      let currentClosestDistance = Infinity;
      let currentClosestKeyword;
      for (const keyword of Object.keys(cssKeywords)) {
        const value = cssKeywords[keyword];
        const distance = comparativeDistance(rgb, value);
        if (distance < currentClosestDistance) {
          currentClosestDistance = distance;
          currentClosestKeyword = keyword;
        }
      }
      return currentClosestKeyword;
    };
    convert.keyword.rgb = function(keyword) {
      return cssKeywords[keyword];
    };
    convert.rgb.xyz = function(rgb) {
      let r = rgb[0] / 255;
      let g = rgb[1] / 255;
      let b = rgb[2] / 255;
      r = r > 0.04045 ? ((r + 0.055) / 1.055) ** 2.4 : r / 12.92;
      g = g > 0.04045 ? ((g + 0.055) / 1.055) ** 2.4 : g / 12.92;
      b = b > 0.04045 ? ((b + 0.055) / 1.055) ** 2.4 : b / 12.92;
      const x = r * 0.4124 + g * 0.3576 + b * 0.1805;
      const y = r * 0.2126 + g * 0.7152 + b * 0.0722;
      const z = r * 0.0193 + g * 0.1192 + b * 0.9505;
      return [x * 100, y * 100, z * 100];
    };
    convert.rgb.lab = function(rgb) {
      const xyz = convert.rgb.xyz(rgb);
      let x = xyz[0];
      let y = xyz[1];
      let z = xyz[2];
      x /= 95.047;
      y /= 100;
      z /= 108.883;
      x = x > 8856e-6 ? x ** (1 / 3) : 7.787 * x + 16 / 116;
      y = y > 8856e-6 ? y ** (1 / 3) : 7.787 * y + 16 / 116;
      z = z > 8856e-6 ? z ** (1 / 3) : 7.787 * z + 16 / 116;
      const l = 116 * y - 16;
      const a = 500 * (x - y);
      const b = 200 * (y - z);
      return [l, a, b];
    };
    convert.hsl.rgb = function(hsl) {
      const h = hsl[0] / 360;
      const s = hsl[1] / 100;
      const l = hsl[2] / 100;
      let t2;
      let t3;
      let val;
      if (s === 0) {
        val = l * 255;
        return [val, val, val];
      }
      if (l < 0.5) {
        t2 = l * (1 + s);
      } else {
        t2 = l + s - l * s;
      }
      const t1 = 2 * l - t2;
      const rgb = [0, 0, 0];
      for (let i = 0; i < 3; i++) {
        t3 = h + 1 / 3 * -(i - 1);
        if (t3 < 0) {
          t3++;
        }
        if (t3 > 1) {
          t3--;
        }
        if (6 * t3 < 1) {
          val = t1 + (t2 - t1) * 6 * t3;
        } else if (2 * t3 < 1) {
          val = t2;
        } else if (3 * t3 < 2) {
          val = t1 + (t2 - t1) * (2 / 3 - t3) * 6;
        } else {
          val = t1;
        }
        rgb[i] = val * 255;
      }
      return rgb;
    };
    convert.hsl.hsv = function(hsl) {
      const h = hsl[0];
      let s = hsl[1] / 100;
      let l = hsl[2] / 100;
      let smin = s;
      const lmin = Math.max(l, 0.01);
      l *= 2;
      s *= l <= 1 ? l : 2 - l;
      smin *= lmin <= 1 ? lmin : 2 - lmin;
      const v = (l + s) / 2;
      const sv = l === 0 ? 2 * smin / (lmin + smin) : 2 * s / (l + s);
      return [h, sv * 100, v * 100];
    };
    convert.hsv.rgb = function(hsv) {
      const h = hsv[0] / 60;
      const s = hsv[1] / 100;
      let v = hsv[2] / 100;
      const hi = Math.floor(h) % 6;
      const f = h - Math.floor(h);
      const p = 255 * v * (1 - s);
      const q = 255 * v * (1 - s * f);
      const t = 255 * v * (1 - s * (1 - f));
      v *= 255;
      switch (hi) {
        case 0:
          return [v, t, p];
        case 1:
          return [q, v, p];
        case 2:
          return [p, v, t];
        case 3:
          return [p, q, v];
        case 4:
          return [t, p, v];
        case 5:
          return [v, p, q];
      }
    };
    convert.hsv.hsl = function(hsv) {
      const h = hsv[0];
      const s = hsv[1] / 100;
      const v = hsv[2] / 100;
      const vmin = Math.max(v, 0.01);
      let sl;
      let l;
      l = (2 - s) * v;
      const lmin = (2 - s) * vmin;
      sl = s * vmin;
      sl /= lmin <= 1 ? lmin : 2 - lmin;
      sl = sl || 0;
      l /= 2;
      return [h, sl * 100, l * 100];
    };
    convert.hwb.rgb = function(hwb) {
      const h = hwb[0] / 360;
      let wh = hwb[1] / 100;
      let bl = hwb[2] / 100;
      const ratio = wh + bl;
      let f;
      if (ratio > 1) {
        wh /= ratio;
        bl /= ratio;
      }
      const i = Math.floor(6 * h);
      const v = 1 - bl;
      f = 6 * h - i;
      if ((i & 1) !== 0) {
        f = 1 - f;
      }
      const n = wh + f * (v - wh);
      let r;
      let g;
      let b;
      switch (i) {
        default:
        case 6:
        case 0:
          r = v;
          g = n;
          b = wh;
          break;
        case 1:
          r = n;
          g = v;
          b = wh;
          break;
        case 2:
          r = wh;
          g = v;
          b = n;
          break;
        case 3:
          r = wh;
          g = n;
          b = v;
          break;
        case 4:
          r = n;
          g = wh;
          b = v;
          break;
        case 5:
          r = v;
          g = wh;
          b = n;
          break;
      }
      return [r * 255, g * 255, b * 255];
    };
    convert.cmyk.rgb = function(cmyk) {
      const c = cmyk[0] / 100;
      const m = cmyk[1] / 100;
      const y = cmyk[2] / 100;
      const k = cmyk[3] / 100;
      const r = 1 - Math.min(1, c * (1 - k) + k);
      const g = 1 - Math.min(1, m * (1 - k) + k);
      const b = 1 - Math.min(1, y * (1 - k) + k);
      return [r * 255, g * 255, b * 255];
    };
    convert.xyz.rgb = function(xyz) {
      const x = xyz[0] / 100;
      const y = xyz[1] / 100;
      const z = xyz[2] / 100;
      let r;
      let g;
      let b;
      r = x * 3.2406 + y * -1.5372 + z * -0.4986;
      g = x * -0.9689 + y * 1.8758 + z * 0.0415;
      b = x * 0.0557 + y * -0.204 + z * 1.057;
      r = r > 31308e-7 ? 1.055 * r ** (1 / 2.4) - 0.055 : r * 12.92;
      g = g > 31308e-7 ? 1.055 * g ** (1 / 2.4) - 0.055 : g * 12.92;
      b = b > 31308e-7 ? 1.055 * b ** (1 / 2.4) - 0.055 : b * 12.92;
      r = Math.min(Math.max(0, r), 1);
      g = Math.min(Math.max(0, g), 1);
      b = Math.min(Math.max(0, b), 1);
      return [r * 255, g * 255, b * 255];
    };
    convert.xyz.lab = function(xyz) {
      let x = xyz[0];
      let y = xyz[1];
      let z = xyz[2];
      x /= 95.047;
      y /= 100;
      z /= 108.883;
      x = x > 8856e-6 ? x ** (1 / 3) : 7.787 * x + 16 / 116;
      y = y > 8856e-6 ? y ** (1 / 3) : 7.787 * y + 16 / 116;
      z = z > 8856e-6 ? z ** (1 / 3) : 7.787 * z + 16 / 116;
      const l = 116 * y - 16;
      const a = 500 * (x - y);
      const b = 200 * (y - z);
      return [l, a, b];
    };
    convert.lab.xyz = function(lab) {
      const l = lab[0];
      const a = lab[1];
      const b = lab[2];
      let x;
      let y;
      let z;
      y = (l + 16) / 116;
      x = a / 500 + y;
      z = y - b / 200;
      const y2 = y ** 3;
      const x2 = x ** 3;
      const z2 = z ** 3;
      y = y2 > 8856e-6 ? y2 : (y - 16 / 116) / 7.787;
      x = x2 > 8856e-6 ? x2 : (x - 16 / 116) / 7.787;
      z = z2 > 8856e-6 ? z2 : (z - 16 / 116) / 7.787;
      x *= 95.047;
      y *= 100;
      z *= 108.883;
      return [x, y, z];
    };
    convert.lab.lch = function(lab) {
      const l = lab[0];
      const a = lab[1];
      const b = lab[2];
      let h;
      const hr = Math.atan2(b, a);
      h = hr * 360 / 2 / Math.PI;
      if (h < 0) {
        h += 360;
      }
      const c = Math.sqrt(a * a + b * b);
      return [l, c, h];
    };
    convert.lch.lab = function(lch) {
      const l = lch[0];
      const c = lch[1];
      const h = lch[2];
      const hr = h / 360 * 2 * Math.PI;
      const a = c * Math.cos(hr);
      const b = c * Math.sin(hr);
      return [l, a, b];
    };
    convert.rgb.ansi16 = function(args, saturation = null) {
      const [r, g, b] = args;
      let value = saturation === null ? convert.rgb.hsv(args)[2] : saturation;
      value = Math.round(value / 50);
      if (value === 0) {
        return 30;
      }
      let ansi = 30 + (Math.round(b / 255) << 2 | Math.round(g / 255) << 1 | Math.round(r / 255));
      if (value === 2) {
        ansi += 60;
      }
      return ansi;
    };
    convert.hsv.ansi16 = function(args) {
      return convert.rgb.ansi16(convert.hsv.rgb(args), args[2]);
    };
    convert.rgb.ansi256 = function(args) {
      const r = args[0];
      const g = args[1];
      const b = args[2];
      if (r === g && g === b) {
        if (r < 8) {
          return 16;
        }
        if (r > 248) {
          return 231;
        }
        return Math.round((r - 8) / 247 * 24) + 232;
      }
      const ansi = 16 + 36 * Math.round(r / 255 * 5) + 6 * Math.round(g / 255 * 5) + Math.round(b / 255 * 5);
      return ansi;
    };
    convert.ansi16.rgb = function(args) {
      let color = args % 10;
      if (color === 0 || color === 7) {
        if (args > 50) {
          color += 3.5;
        }
        color = color / 10.5 * 255;
        return [color, color, color];
      }
      const mult = (~~(args > 50) + 1) * 0.5;
      const r = (color & 1) * mult * 255;
      const g = (color >> 1 & 1) * mult * 255;
      const b = (color >> 2 & 1) * mult * 255;
      return [r, g, b];
    };
    convert.ansi256.rgb = function(args) {
      if (args >= 232) {
        const c = (args - 232) * 10 + 8;
        return [c, c, c];
      }
      args -= 16;
      let rem;
      const r = Math.floor(args / 36) / 5 * 255;
      const g = Math.floor((rem = args % 36) / 6) / 5 * 255;
      const b = rem % 6 / 5 * 255;
      return [r, g, b];
    };
    convert.rgb.hex = function(args) {
      const integer = ((Math.round(args[0]) & 255) << 16) + ((Math.round(args[1]) & 255) << 8) + (Math.round(args[2]) & 255);
      const string = integer.toString(16).toUpperCase();
      return "000000".substring(string.length) + string;
    };
    convert.hex.rgb = function(args) {
      const match = args.toString(16).match(/[a-f0-9]{6}|[a-f0-9]{3}/i);
      if (!match) {
        return [0, 0, 0];
      }
      let colorString = match[0];
      if (match[0].length === 3) {
        colorString = colorString.split("").map((char) => {
          return char + char;
        }).join("");
      }
      const integer = parseInt(colorString, 16);
      const r = integer >> 16 & 255;
      const g = integer >> 8 & 255;
      const b = integer & 255;
      return [r, g, b];
    };
    convert.rgb.hcg = function(rgb) {
      const r = rgb[0] / 255;
      const g = rgb[1] / 255;
      const b = rgb[2] / 255;
      const max = Math.max(Math.max(r, g), b);
      const min = Math.min(Math.min(r, g), b);
      const chroma = max - min;
      let grayscale;
      let hue;
      if (chroma < 1) {
        grayscale = min / (1 - chroma);
      } else {
        grayscale = 0;
      }
      if (chroma <= 0) {
        hue = 0;
      } else if (max === r) {
        hue = (g - b) / chroma % 6;
      } else if (max === g) {
        hue = 2 + (b - r) / chroma;
      } else {
        hue = 4 + (r - g) / chroma;
      }
      hue /= 6;
      hue %= 1;
      return [hue * 360, chroma * 100, grayscale * 100];
    };
    convert.hsl.hcg = function(hsl) {
      const s = hsl[1] / 100;
      const l = hsl[2] / 100;
      const c = l < 0.5 ? 2 * s * l : 2 * s * (1 - l);
      let f = 0;
      if (c < 1) {
        f = (l - 0.5 * c) / (1 - c);
      }
      return [hsl[0], c * 100, f * 100];
    };
    convert.hsv.hcg = function(hsv) {
      const s = hsv[1] / 100;
      const v = hsv[2] / 100;
      const c = s * v;
      let f = 0;
      if (c < 1) {
        f = (v - c) / (1 - c);
      }
      return [hsv[0], c * 100, f * 100];
    };
    convert.hcg.rgb = function(hcg) {
      const h = hcg[0] / 360;
      const c = hcg[1] / 100;
      const g = hcg[2] / 100;
      if (c === 0) {
        return [g * 255, g * 255, g * 255];
      }
      const pure = [0, 0, 0];
      const hi = h % 1 * 6;
      const v = hi % 1;
      const w = 1 - v;
      let mg = 0;
      switch (Math.floor(hi)) {
        case 0:
          pure[0] = 1;
          pure[1] = v;
          pure[2] = 0;
          break;
        case 1:
          pure[0] = w;
          pure[1] = 1;
          pure[2] = 0;
          break;
        case 2:
          pure[0] = 0;
          pure[1] = 1;
          pure[2] = v;
          break;
        case 3:
          pure[0] = 0;
          pure[1] = w;
          pure[2] = 1;
          break;
        case 4:
          pure[0] = v;
          pure[1] = 0;
          pure[2] = 1;
          break;
        default:
          pure[0] = 1;
          pure[1] = 0;
          pure[2] = w;
      }
      mg = (1 - c) * g;
      return [
        (c * pure[0] + mg) * 255,
        (c * pure[1] + mg) * 255,
        (c * pure[2] + mg) * 255
      ];
    };
    convert.hcg.hsv = function(hcg) {
      const c = hcg[1] / 100;
      const g = hcg[2] / 100;
      const v = c + g * (1 - c);
      let f = 0;
      if (v > 0) {
        f = c / v;
      }
      return [hcg[0], f * 100, v * 100];
    };
    convert.hcg.hsl = function(hcg) {
      const c = hcg[1] / 100;
      const g = hcg[2] / 100;
      const l = g * (1 - c) + 0.5 * c;
      let s = 0;
      if (l > 0 && l < 0.5) {
        s = c / (2 * l);
      } else if (l >= 0.5 && l < 1) {
        s = c / (2 * (1 - l));
      }
      return [hcg[0], s * 100, l * 100];
    };
    convert.hcg.hwb = function(hcg) {
      const c = hcg[1] / 100;
      const g = hcg[2] / 100;
      const v = c + g * (1 - c);
      return [hcg[0], (v - c) * 100, (1 - v) * 100];
    };
    convert.hwb.hcg = function(hwb) {
      const w = hwb[1] / 100;
      const b = hwb[2] / 100;
      const v = 1 - b;
      const c = v - w;
      let g = 0;
      if (c < 1) {
        g = (v - c) / (1 - c);
      }
      return [hwb[0], c * 100, g * 100];
    };
    convert.apple.rgb = function(apple) {
      return [apple[0] / 65535 * 255, apple[1] / 65535 * 255, apple[2] / 65535 * 255];
    };
    convert.rgb.apple = function(rgb) {
      return [rgb[0] / 255 * 65535, rgb[1] / 255 * 65535, rgb[2] / 255 * 65535];
    };
    convert.gray.rgb = function(args) {
      return [args[0] / 100 * 255, args[0] / 100 * 255, args[0] / 100 * 255];
    };
    convert.gray.hsl = function(args) {
      return [0, 0, args[0]];
    };
    convert.gray.hsv = convert.gray.hsl;
    convert.gray.hwb = function(gray) {
      return [0, 100, gray[0]];
    };
    convert.gray.cmyk = function(gray) {
      return [0, 0, 0, gray[0]];
    };
    convert.gray.lab = function(gray) {
      return [gray[0], 0, 0];
    };
    convert.gray.hex = function(gray) {
      const val = Math.round(gray[0] / 100 * 255) & 255;
      const integer = (val << 16) + (val << 8) + val;
      const string = integer.toString(16).toUpperCase();
      return "000000".substring(string.length) + string;
    };
    convert.rgb.gray = function(rgb) {
      const val = (rgb[0] + rgb[1] + rgb[2]) / 3;
      return [val / 255 * 100];
    };
  }
});

// node_modules/color-convert/route.js
var require_route = __commonJS({
  "node_modules/color-convert/route.js"(exports2, module2) {
    var conversions = require_conversions();
    function buildGraph() {
      const graph = {};
      const models = Object.keys(conversions);
      for (let len = models.length, i = 0; i < len; i++) {
        graph[models[i]] = {
          // http://jsperf.com/1-vs-infinity
          // micro-opt, but this is simple.
          distance: -1,
          parent: null
        };
      }
      return graph;
    }
    function deriveBFS(fromModel) {
      const graph = buildGraph();
      const queue = [fromModel];
      graph[fromModel].distance = 0;
      while (queue.length) {
        const current = queue.pop();
        const adjacents = Object.keys(conversions[current]);
        for (let len = adjacents.length, i = 0; i < len; i++) {
          const adjacent = adjacents[i];
          const node = graph[adjacent];
          if (node.distance === -1) {
            node.distance = graph[current].distance + 1;
            node.parent = current;
            queue.unshift(adjacent);
          }
        }
      }
      return graph;
    }
    function link(from, to) {
      return function(args) {
        return to(from(args));
      };
    }
    function wrapConversion(toModel, graph) {
      const path = [graph[toModel].parent, toModel];
      let fn = conversions[graph[toModel].parent][toModel];
      let cur = graph[toModel].parent;
      while (graph[cur].parent) {
        path.unshift(graph[cur].parent);
        fn = link(conversions[graph[cur].parent][cur], fn);
        cur = graph[cur].parent;
      }
      fn.conversion = path;
      return fn;
    }
    module2.exports = function(fromModel) {
      const graph = deriveBFS(fromModel);
      const conversion = {};
      const models = Object.keys(graph);
      for (let len = models.length, i = 0; i < len; i++) {
        const toModel = models[i];
        const node = graph[toModel];
        if (node.parent === null) {
          continue;
        }
        conversion[toModel] = wrapConversion(toModel, graph);
      }
      return conversion;
    };
  }
});

// node_modules/color-convert/index.js
var require_color_convert = __commonJS({
  "node_modules/color-convert/index.js"(exports2, module2) {
    var conversions = require_conversions();
    var route = require_route();
    var convert = {};
    var models = Object.keys(conversions);
    function wrapRaw(fn) {
      const wrappedFn = function(...args) {
        const arg0 = args[0];
        if (arg0 === void 0 || arg0 === null) {
          return arg0;
        }
        if (arg0.length > 1) {
          args = arg0;
        }
        return fn(args);
      };
      if ("conversion" in fn) {
        wrappedFn.conversion = fn.conversion;
      }
      return wrappedFn;
    }
    function wrapRounded(fn) {
      const wrappedFn = function(...args) {
        const arg0 = args[0];
        if (arg0 === void 0 || arg0 === null) {
          return arg0;
        }
        if (arg0.length > 1) {
          args = arg0;
        }
        const result = fn(args);
        if (typeof result === "object") {
          for (let len = result.length, i = 0; i < len; i++) {
            result[i] = Math.round(result[i]);
          }
        }
        return result;
      };
      if ("conversion" in fn) {
        wrappedFn.conversion = fn.conversion;
      }
      return wrappedFn;
    }
    models.forEach((fromModel) => {
      convert[fromModel] = {};
      Object.defineProperty(convert[fromModel], "channels", { value: conversions[fromModel].channels });
      Object.defineProperty(convert[fromModel], "labels", { value: conversions[fromModel].labels });
      const routes = route(fromModel);
      const routeModels = Object.keys(routes);
      routeModels.forEach((toModel) => {
        const fn = routes[toModel];
        convert[fromModel][toModel] = wrapRounded(fn);
        convert[fromModel][toModel].raw = wrapRaw(fn);
      });
    });
    module2.exports = convert;
  }
});

// node_modules/ansi-styles/index.js
var require_ansi_styles = __commonJS({
  "node_modules/ansi-styles/index.js"(exports2, module2) {
    "use strict";
    var wrapAnsi16 = (fn, offset) => (...args) => {
      const code = fn(...args);
      return `\x1B[${code + offset}m`;
    };
    var wrapAnsi256 = (fn, offset) => (...args) => {
      const code = fn(...args);
      return `\x1B[${38 + offset};5;${code}m`;
    };
    var wrapAnsi16m = (fn, offset) => (...args) => {
      const rgb = fn(...args);
      return `\x1B[${38 + offset};2;${rgb[0]};${rgb[1]};${rgb[2]}m`;
    };
    var ansi2ansi = (n) => n;
    var rgb2rgb = (r, g, b) => [r, g, b];
    var setLazyProperty = (object, property, get) => {
      Object.defineProperty(object, property, {
        get: () => {
          const value = get();
          Object.defineProperty(object, property, {
            value,
            enumerable: true,
            configurable: true
          });
          return value;
        },
        enumerable: true,
        configurable: true
      });
    };
    var colorConvert;
    var makeDynamicStyles = (wrap, targetSpace, identity, isBackground) => {
      if (colorConvert === void 0) {
        colorConvert = require_color_convert();
      }
      const offset = isBackground ? 10 : 0;
      const styles = {};
      for (const [sourceSpace, suite] of Object.entries(colorConvert)) {
        const name = sourceSpace === "ansi16" ? "ansi" : sourceSpace;
        if (sourceSpace === targetSpace) {
          styles[name] = wrap(identity, offset);
        } else if (typeof suite === "object") {
          styles[name] = wrap(suite[targetSpace], offset);
        }
      }
      return styles;
    };
    function assembleStyles() {
      const codes = /* @__PURE__ */ new Map();
      const styles = {
        modifier: {
          reset: [0, 0],
          // 21 isn't widely supported and 22 does the same thing
          bold: [1, 22],
          dim: [2, 22],
          italic: [3, 23],
          underline: [4, 24],
          inverse: [7, 27],
          hidden: [8, 28],
          strikethrough: [9, 29]
        },
        color: {
          black: [30, 39],
          red: [31, 39],
          green: [32, 39],
          yellow: [33, 39],
          blue: [34, 39],
          magenta: [35, 39],
          cyan: [36, 39],
          white: [37, 39],
          // Bright color
          blackBright: [90, 39],
          redBright: [91, 39],
          greenBright: [92, 39],
          yellowBright: [93, 39],
          blueBright: [94, 39],
          magentaBright: [95, 39],
          cyanBright: [96, 39],
          whiteBright: [97, 39]
        },
        bgColor: {
          bgBlack: [40, 49],
          bgRed: [41, 49],
          bgGreen: [42, 49],
          bgYellow: [43, 49],
          bgBlue: [44, 49],
          bgMagenta: [45, 49],
          bgCyan: [46, 49],
          bgWhite: [47, 49],
          // Bright color
          bgBlackBright: [100, 49],
          bgRedBright: [101, 49],
          bgGreenBright: [102, 49],
          bgYellowBright: [103, 49],
          bgBlueBright: [104, 49],
          bgMagentaBright: [105, 49],
          bgCyanBright: [106, 49],
          bgWhiteBright: [107, 49]
        }
      };
      styles.color.gray = styles.color.blackBright;
      styles.bgColor.bgGray = styles.bgColor.bgBlackBright;
      styles.color.grey = styles.color.blackBright;
      styles.bgColor.bgGrey = styles.bgColor.bgBlackBright;
      for (const [groupName, group] of Object.entries(styles)) {
        for (const [styleName, style] of Object.entries(group)) {
          styles[styleName] = {
            open: `\x1B[${style[0]}m`,
            close: `\x1B[${style[1]}m`
          };
          group[styleName] = styles[styleName];
          codes.set(style[0], style[1]);
        }
        Object.defineProperty(styles, groupName, {
          value: group,
          enumerable: false
        });
      }
      Object.defineProperty(styles, "codes", {
        value: codes,
        enumerable: false
      });
      styles.color.close = "\x1B[39m";
      styles.bgColor.close = "\x1B[49m";
      setLazyProperty(styles.color, "ansi", () => makeDynamicStyles(wrapAnsi16, "ansi16", ansi2ansi, false));
      setLazyProperty(styles.color, "ansi256", () => makeDynamicStyles(wrapAnsi256, "ansi256", ansi2ansi, false));
      setLazyProperty(styles.color, "ansi16m", () => makeDynamicStyles(wrapAnsi16m, "rgb", rgb2rgb, false));
      setLazyProperty(styles.bgColor, "ansi", () => makeDynamicStyles(wrapAnsi16, "ansi16", ansi2ansi, true));
      setLazyProperty(styles.bgColor, "ansi256", () => makeDynamicStyles(wrapAnsi256, "ansi256", ansi2ansi, true));
      setLazyProperty(styles.bgColor, "ansi16m", () => makeDynamicStyles(wrapAnsi16m, "rgb", rgb2rgb, true));
      return styles;
    }
    Object.defineProperty(module2, "exports", {
      enumerable: true,
      get: assembleStyles
    });
  }
});

// node_modules/has-flag/index.js
var require_has_flag = __commonJS({
  "node_modules/has-flag/index.js"(exports2, module2) {
    "use strict";
    module2.exports = (flag, argv = process.argv) => {
      const prefix = flag.startsWith("-") ? "" : flag.length === 1 ? "-" : "--";
      const position = argv.indexOf(prefix + flag);
      const terminatorPosition = argv.indexOf("--");
      return position !== -1 && (terminatorPosition === -1 || position < terminatorPosition);
    };
  }
});

// node_modules/supports-color/index.js
var require_supports_color = __commonJS({
  "node_modules/supports-color/index.js"(exports2, module2) {
    "use strict";
    var os = require("os");
    var tty = require("tty");
    var hasFlag = require_has_flag();
    var { env } = process;
    var forceColor;
    if (hasFlag("no-color") || hasFlag("no-colors") || hasFlag("color=false") || hasFlag("color=never")) {
      forceColor = 0;
    } else if (hasFlag("color") || hasFlag("colors") || hasFlag("color=true") || hasFlag("color=always")) {
      forceColor = 1;
    }
    if ("FORCE_COLOR" in env) {
      if (env.FORCE_COLOR === "true") {
        forceColor = 1;
      } else if (env.FORCE_COLOR === "false") {
        forceColor = 0;
      } else {
        forceColor = env.FORCE_COLOR.length === 0 ? 1 : Math.min(parseInt(env.FORCE_COLOR, 10), 3);
      }
    }
    function translateLevel(level) {
      if (level === 0) {
        return false;
      }
      return {
        level,
        hasBasic: true,
        has256: level >= 2,
        has16m: level >= 3
      };
    }
    function supportsColor(haveStream, streamIsTTY) {
      if (forceColor === 0) {
        return 0;
      }
      if (hasFlag("color=16m") || hasFlag("color=full") || hasFlag("color=truecolor")) {
        return 3;
      }
      if (hasFlag("color=256")) {
        return 2;
      }
      if (haveStream && !streamIsTTY && forceColor === void 0) {
        return 0;
      }
      const min = forceColor || 0;
      if (env.TERM === "dumb") {
        return min;
      }
      if (process.platform === "win32") {
        const osRelease = os.release().split(".");
        if (Number(osRelease[0]) >= 10 && Number(osRelease[2]) >= 10586) {
          return Number(osRelease[2]) >= 14931 ? 3 : 2;
        }
        return 1;
      }
      if ("CI" in env) {
        if (["TRAVIS", "CIRCLECI", "APPVEYOR", "GITLAB_CI", "GITHUB_ACTIONS", "BUILDKITE"].some((sign) => sign in env) || env.CI_NAME === "codeship") {
          return 1;
        }
        return min;
      }
      if ("TEAMCITY_VERSION" in env) {
        return /^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(env.TEAMCITY_VERSION) ? 1 : 0;
      }
      if (env.COLORTERM === "truecolor") {
        return 3;
      }
      if ("TERM_PROGRAM" in env) {
        const version = parseInt((env.TERM_PROGRAM_VERSION || "").split(".")[0], 10);
        switch (env.TERM_PROGRAM) {
          case "iTerm.app":
            return version >= 3 ? 3 : 2;
          case "Apple_Terminal":
            return 2;
        }
      }
      if (/-256(color)?$/i.test(env.TERM)) {
        return 2;
      }
      if (/^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(env.TERM)) {
        return 1;
      }
      if ("COLORTERM" in env) {
        return 1;
      }
      return min;
    }
    function getSupportLevel(stream) {
      const level = supportsColor(stream, stream && stream.isTTY);
      return translateLevel(level);
    }
    module2.exports = {
      supportsColor: getSupportLevel,
      stdout: translateLevel(supportsColor(true, tty.isatty(1))),
      stderr: translateLevel(supportsColor(true, tty.isatty(2)))
    };
  }
});

// node_modules/chalk/source/util.js
var require_util = __commonJS({
  "node_modules/chalk/source/util.js"(exports2, module2) {
    "use strict";
    var stringReplaceAll = (string, substring, replacer) => {
      let index = string.indexOf(substring);
      if (index === -1) {
        return string;
      }
      const substringLength = substring.length;
      let endIndex = 0;
      let returnValue = "";
      do {
        returnValue += string.substr(endIndex, index - endIndex) + substring + replacer;
        endIndex = index + substringLength;
        index = string.indexOf(substring, endIndex);
      } while (index !== -1);
      returnValue += string.substr(endIndex);
      return returnValue;
    };
    var stringEncaseCRLFWithFirstIndex = (string, prefix, postfix, index) => {
      let endIndex = 0;
      let returnValue = "";
      do {
        const gotCR = string[index - 1] === "\r";
        returnValue += string.substr(endIndex, (gotCR ? index - 1 : index) - endIndex) + prefix + (gotCR ? "\r\n" : "\n") + postfix;
        endIndex = index + 1;
        index = string.indexOf("\n", endIndex);
      } while (index !== -1);
      returnValue += string.substr(endIndex);
      return returnValue;
    };
    module2.exports = {
      stringReplaceAll,
      stringEncaseCRLFWithFirstIndex
    };
  }
});

// node_modules/chalk/source/templates.js
var require_templates = __commonJS({
  "node_modules/chalk/source/templates.js"(exports2, module2) {
    "use strict";
    var TEMPLATE_REGEX = /(?:\\(u(?:[a-f\d]{4}|\{[a-f\d]{1,6}\})|x[a-f\d]{2}|.))|(?:\{(~)?(\w+(?:\([^)]*\))?(?:\.\w+(?:\([^)]*\))?)*)(?:[ \t]|(?=\r?\n)))|(\})|((?:.|[\r\n\f])+?)/gi;
    var STYLE_REGEX = /(?:^|\.)(\w+)(?:\(([^)]*)\))?/g;
    var STRING_REGEX = /^(['"])((?:\\.|(?!\1)[^\\])*)\1$/;
    var ESCAPE_REGEX = /\\(u(?:[a-f\d]{4}|{[a-f\d]{1,6}})|x[a-f\d]{2}|.)|([^\\])/gi;
    var ESCAPES = /* @__PURE__ */ new Map([
      ["n", "\n"],
      ["r", "\r"],
      ["t", "	"],
      ["b", "\b"],
      ["f", "\f"],
      ["v", "\v"],
      ["0", "\0"],
      ["\\", "\\"],
      ["e", "\x1B"],
      ["a", "\x07"]
    ]);
    function unescape(c) {
      const u = c[0] === "u";
      const bracket = c[1] === "{";
      if (u && !bracket && c.length === 5 || c[0] === "x" && c.length === 3) {
        return String.fromCharCode(parseInt(c.slice(1), 16));
      }
      if (u && bracket) {
        return String.fromCodePoint(parseInt(c.slice(2, -1), 16));
      }
      return ESCAPES.get(c) || c;
    }
    function parseArguments(name, arguments_) {
      const results = [];
      const chunks = arguments_.trim().split(/\s*,\s*/g);
      let matches;
      for (const chunk of chunks) {
        const number = Number(chunk);
        if (!Number.isNaN(number)) {
          results.push(number);
        } else if (matches = chunk.match(STRING_REGEX)) {
          results.push(matches[2].replace(ESCAPE_REGEX, (m, escape, character) => escape ? unescape(escape) : character));
        } else {
          throw new Error(`Invalid Chalk template style argument: ${chunk} (in style '${name}')`);
        }
      }
      return results;
    }
    function parseStyle(style) {
      STYLE_REGEX.lastIndex = 0;
      const results = [];
      let matches;
      while ((matches = STYLE_REGEX.exec(style)) !== null) {
        const name = matches[1];
        if (matches[2]) {
          const args = parseArguments(name, matches[2]);
          results.push([name].concat(args));
        } else {
          results.push([name]);
        }
      }
      return results;
    }
    function buildStyle(chalk2, styles) {
      const enabled = {};
      for (const layer of styles) {
        for (const style of layer.styles) {
          enabled[style[0]] = layer.inverse ? null : style.slice(1);
        }
      }
      let current = chalk2;
      for (const [styleName, styles2] of Object.entries(enabled)) {
        if (!Array.isArray(styles2)) {
          continue;
        }
        if (!(styleName in current)) {
          throw new Error(`Unknown Chalk style: ${styleName}`);
        }
        current = styles2.length > 0 ? current[styleName](...styles2) : current[styleName];
      }
      return current;
    }
    module2.exports = (chalk2, temporary) => {
      const styles = [];
      const chunks = [];
      let chunk = [];
      temporary.replace(TEMPLATE_REGEX, (m, escapeCharacter, inverse, style, close, character) => {
        if (escapeCharacter) {
          chunk.push(unescape(escapeCharacter));
        } else if (style) {
          const string = chunk.join("");
          chunk = [];
          chunks.push(styles.length === 0 ? string : buildStyle(chalk2, styles)(string));
          styles.push({ inverse, styles: parseStyle(style) });
        } else if (close) {
          if (styles.length === 0) {
            throw new Error("Found extraneous } in Chalk template literal");
          }
          chunks.push(buildStyle(chalk2, styles)(chunk.join("")));
          chunk = [];
          styles.pop();
        } else {
          chunk.push(character);
        }
      });
      chunks.push(chunk.join(""));
      if (styles.length > 0) {
        const errMessage = `Chalk template literal is missing ${styles.length} closing bracket${styles.length === 1 ? "" : "s"} (\`}\`)`;
        throw new Error(errMessage);
      }
      return chunks.join("");
    };
  }
});

// node_modules/chalk/source/index.js
var require_source = __commonJS({
  "node_modules/chalk/source/index.js"(exports2, module2) {
    "use strict";
    var ansiStyles = require_ansi_styles();
    var { stdout: stdoutColor, stderr: stderrColor } = require_supports_color();
    var {
      stringReplaceAll,
      stringEncaseCRLFWithFirstIndex
    } = require_util();
    var { isArray } = Array;
    var levelMapping = [
      "ansi",
      "ansi",
      "ansi256",
      "ansi16m"
    ];
    var styles = /* @__PURE__ */ Object.create(null);
    var applyOptions = (object, options = {}) => {
      if (options.level && !(Number.isInteger(options.level) && options.level >= 0 && options.level <= 3)) {
        throw new Error("The `level` option should be an integer from 0 to 3");
      }
      const colorLevel = stdoutColor ? stdoutColor.level : 0;
      object.level = options.level === void 0 ? colorLevel : options.level;
    };
    var ChalkClass = class {
      constructor(options) {
        return chalkFactory(options);
      }
    };
    var chalkFactory = (options) => {
      const chalk3 = {};
      applyOptions(chalk3, options);
      chalk3.template = (...arguments_) => chalkTag(chalk3.template, ...arguments_);
      Object.setPrototypeOf(chalk3, Chalk.prototype);
      Object.setPrototypeOf(chalk3.template, chalk3);
      chalk3.template.constructor = () => {
        throw new Error("`chalk.constructor()` is deprecated. Use `new chalk.Instance()` instead.");
      };
      chalk3.template.Instance = ChalkClass;
      return chalk3.template;
    };
    function Chalk(options) {
      return chalkFactory(options);
    }
    for (const [styleName, style] of Object.entries(ansiStyles)) {
      styles[styleName] = {
        get() {
          const builder = createBuilder(this, createStyler(style.open, style.close, this._styler), this._isEmpty);
          Object.defineProperty(this, styleName, { value: builder });
          return builder;
        }
      };
    }
    styles.visible = {
      get() {
        const builder = createBuilder(this, this._styler, true);
        Object.defineProperty(this, "visible", { value: builder });
        return builder;
      }
    };
    var usedModels = ["rgb", "hex", "keyword", "hsl", "hsv", "hwb", "ansi", "ansi256"];
    for (const model of usedModels) {
      styles[model] = {
        get() {
          const { level } = this;
          return function(...arguments_) {
            const styler = createStyler(ansiStyles.color[levelMapping[level]][model](...arguments_), ansiStyles.color.close, this._styler);
            return createBuilder(this, styler, this._isEmpty);
          };
        }
      };
    }
    for (const model of usedModels) {
      const bgModel = "bg" + model[0].toUpperCase() + model.slice(1);
      styles[bgModel] = {
        get() {
          const { level } = this;
          return function(...arguments_) {
            const styler = createStyler(ansiStyles.bgColor[levelMapping[level]][model](...arguments_), ansiStyles.bgColor.close, this._styler);
            return createBuilder(this, styler, this._isEmpty);
          };
        }
      };
    }
    var proto = Object.defineProperties(() => {
    }, {
      ...styles,
      level: {
        enumerable: true,
        get() {
          return this._generator.level;
        },
        set(level) {
          this._generator.level = level;
        }
      }
    });
    var createStyler = (open, close, parent) => {
      let openAll;
      let closeAll;
      if (parent === void 0) {
        openAll = open;
        closeAll = close;
      } else {
        openAll = parent.openAll + open;
        closeAll = close + parent.closeAll;
      }
      return {
        open,
        close,
        openAll,
        closeAll,
        parent
      };
    };
    var createBuilder = (self, _styler, _isEmpty) => {
      const builder = (...arguments_) => {
        if (isArray(arguments_[0]) && isArray(arguments_[0].raw)) {
          return applyStyle(builder, chalkTag(builder, ...arguments_));
        }
        return applyStyle(builder, arguments_.length === 1 ? "" + arguments_[0] : arguments_.join(" "));
      };
      Object.setPrototypeOf(builder, proto);
      builder._generator = self;
      builder._styler = _styler;
      builder._isEmpty = _isEmpty;
      return builder;
    };
    var applyStyle = (self, string) => {
      if (self.level <= 0 || !string) {
        return self._isEmpty ? "" : string;
      }
      let styler = self._styler;
      if (styler === void 0) {
        return string;
      }
      const { openAll, closeAll } = styler;
      if (string.indexOf("\x1B") !== -1) {
        while (styler !== void 0) {
          string = stringReplaceAll(string, styler.close, styler.open);
          styler = styler.parent;
        }
      }
      const lfIndex = string.indexOf("\n");
      if (lfIndex !== -1) {
        string = stringEncaseCRLFWithFirstIndex(string, closeAll, openAll, lfIndex);
      }
      return openAll + string + closeAll;
    };
    var template;
    var chalkTag = (chalk3, ...strings) => {
      const [firstString] = strings;
      if (!isArray(firstString) || !isArray(firstString.raw)) {
        return strings.join(" ");
      }
      const arguments_ = strings.slice(1);
      const parts = [firstString.raw[0]];
      for (let i = 1; i < firstString.length; i++) {
        parts.push(
          String(arguments_[i - 1]).replace(/[{}\\]/g, "\\$&"),
          String(firstString.raw[i])
        );
      }
      if (template === void 0) {
        template = require_templates();
      }
      return template(chalk3, parts.join(""));
    };
    Object.defineProperties(Chalk.prototype, styles);
    var chalk2 = Chalk();
    chalk2.supportsColor = stdoutColor;
    chalk2.stderr = Chalk({ level: stderrColor ? stderrColor.level : 0 });
    chalk2.stderr.supportsColor = stderrColor;
    module2.exports = chalk2;
  }
});

// src/index.ts
var index_exports = {};
__export(index_exports, {
  bannedClients: () => bannedClients
});
module.exports = __toCommonJS(index_exports);
var fs = __toESM(require("fs"));
var import_uWebSockets = require("uWebSockets.js");

// src/config.ts
var buildHash = "6f59094d60f98fafc14371671d3ff31ef4d75d9e";
var serverPort = parseInt(process.env.PORT || "8080");
var mspt = 40;
var tps = 1e3 / mspt;
var connectionsPerIp = Infinity;
var wssMaxMessageSize = 4096;
var writtenBufferChunkSize = Buffer.poolSize || 2048;
var host = process.env.SERVER_INFO || "unknown";
var mode = process.env.NODE_ENV || "production";
var countdownDuration = 3 * tps;
var shinyChance = 1 / 1e6;
var factorySpawnChance = 0.05;
var enableAchievements = true;
var enableApi = true;
var apiLocation = "api";
var enableCommands = true;
var enableClient = true;
var clientLocation = "./client";
var magicNum = (function magicNum2(build) {
  let char;
  for (var i = 0, seed = 1, res = 0, timer = 0; i < 40; i++) {
    char = parseInt(build[i], 16);
    res ^= char << ((seed & 1) << 2) << (timer << 3);
    timer = timer + 1 & 3;
    seed ^= +!timer;
  }
  ;
  return res >>> 0;
})(buildHash);
var bossSpawningInterval = 45 * 60 * tps;
var scoreboardUpdateInterval = 1 * tps;
var devPasswordHash = process.env.DEV_PASSWORD_HASH;
var doVerboseLogs = false;
var unbannableLevelMinimum = 3 /* FullAccess */;
var defaultAccessLevel = 0 /* PublicAccess */;
var maxPlayerLevel = 1500;

// src/util.ts
var import_chalk = __toESM(require_source());
var log = (...args) => {
  console.log(`[${Date().split(" ")[4]}]`, ...args);
};
var warn = (...args) => {
  args = args.map((s) => typeof s === "string" ? import_chalk.default.yellow(s) : s);
  console.log(import_chalk.default.yellow(`[${Date().split(" ")[4]}] WARNING: `), ...args);
};
var removeFast = (array, index) => {
  if (index < 0 || index >= array.length) throw new RangeError("Index out of range. In `removeFast`");
  if (index === array.length - 1) array.pop();
  else array[index] = array.pop();
};
var shuffleArray = (array) => {
  for (let i = array.length - 1; i >= 1; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
};
var randomFrom = (array) => {
  return array[Math.floor(Math.random() * array.length)];
};
var constrain = (value, min, max) => {
  return Math.max(min, Math.min(max, value));
};
var PI2 = Math.PI * 2;
var normalizeAngle = (angle) => {
  return (angle % PI2 + PI2) % PI2;
};
var getRandomPosition = (entity) => {
  const pos = entity.getWorldPosition();
  const isRect = entity.physicsData.values.sides === 2;
  if (isRect) {
    const xOffset = (Math.random() - 0.5) * entity.physicsData.values.size, yOffset = (Math.random() - 0.5) * entity.physicsData.values.width;
    pos.x += xOffset;
    pos.y += yOffset;
  } else {
    const radius = Math.sqrt(Math.random()) * entity.physicsData.values.size;
    const angle = Math.random() * PI2;
    pos.x += Math.cos(angle) * radius;
    pos.y += Math.sin(angle) * radius;
  }
  return pos;
};
var saveToLog = (title, description, color) => {
  const hex = import_chalk.default.hex("#" + color.toString(16).padStart(6, "0"));
  console.log(hex("[!] " + title + "\n :: " + description));
};
var saveToVLog = (text) => {
  if (doVerboseLogs) console.log("[v] " + text);
};

// src/Client.ts
var import_crypto = require("crypto");

// src/Coder/Reader.ts
var convo = new ArrayBuffer(4);
var u8 = new Uint8Array(convo);
var u16 = new Uint16Array(convo);
var i32 = new Int32Array(convo);
var u32 = new Uint32Array(convo);
var f32 = new Float32Array(convo);
var Decoder = new TextDecoder();
var endianSwap = (num) => (num & 255) << 24 | (num & 65280) << 8 | num >> 8 & 65280 | num >> 24 & 255;
var Reader = class {
  constructor(buf) {
    this.at = 0;
    this.buffer = new Uint8Array(buf instanceof ArrayBuffer ? buf : buf.buffer);
  }
  u8() {
    return this.buffer[this.at++];
  }
  u16() {
    u8.set(this.buffer.subarray(this.at, this.at += 2));
    return u16[0];
  }
  u32() {
    u8.set(this.buffer.subarray(this.at, this.at += 4));
    return u32[0];
  }
  vu() {
    let out = 0;
    let i = 0;
    while (this.buffer[this.at] & 128) {
      out |= (this.buffer[this.at++] & 127) << i;
      i += 7;
    }
    out |= (this.buffer[this.at++] & 127) << i;
    return out;
  }
  vi() {
    let out = this.vu();
    return 0 - (out & 1) ^ out >>> 1;
  }
  vf() {
    i32[0] = endianSwap(this.vi());
    return f32[0];
  }
  stringNT() {
    return Decoder.decode(
      this.buffer.subarray(
        this.at,
        (this.at = this.buffer.indexOf(0, this.at) + 1) - 1
      )
    );
  }
  string(length = this.vu()) {
    return Decoder.decode(this.buffer.slice(this.at, this.at += length));
  }
  float() {
    u8.set(this.buffer.subarray(this.at, this.at += 4));
    return f32[0];
  }
};

// src/Coder/Writer.ts
var convo2 = new ArrayBuffer(4);
var i322 = new Int32Array(convo2);
var f322 = new Float32Array(convo2);
var Encoder = new TextEncoder();
var endianSwap2 = (num) => (num & 255) << 24 | (num & 65280) << 8 | num >> 8 & 65280 | num >> 24 & 255;
var Writer = class _Writer {
  constructor() {
    this._at = 0;
  }
  static {
    // TODO(ABC):
    // Code a compressor (The previous was not OOP and used lz4js code)
    // If this code gets out of bounds (only happens if you play around with dev too much), the server crashes [better than out of bounds r/w].
    // 
    // TEMP FIX - 2022/11/11:
    //   OUTPUT_BUFFER now gets resized if running out of space for the packet
    //
    // TEMP FIX 2 - 2022/11/13:
    //   OUTPUT_BUFFER gets sent out in chunks (see Client.ts for more info)
    this.OUTPUT_BUFFER = Buffer.alloc(writtenBufferChunkSize);
  }
  get at() {
    return this._at;
  }
  set at(v) {
    this._at = v;
    if (_Writer.OUTPUT_BUFFER.length <= this._at + 5) {
      const newBuffer = Buffer.alloc(_Writer.OUTPUT_BUFFER.length + writtenBufferChunkSize);
      newBuffer.set(_Writer.OUTPUT_BUFFER, 0);
      _Writer.OUTPUT_BUFFER = newBuffer;
    }
  }
  u8(val) {
    _Writer.OUTPUT_BUFFER.writeUInt8(val >>> 0 & 255, this.at);
    this.at += 1;
    return this;
  }
  u16(val) {
    _Writer.OUTPUT_BUFFER.writeUint16LE(val >>> 0 & 65535, this.at);
    this.at += 2;
    return this;
  }
  u32(val) {
    _Writer.OUTPUT_BUFFER.writeUint32LE(val >>> 0, this.at);
    this.at += 4;
    return this;
  }
  float(val) {
    _Writer.OUTPUT_BUFFER.writeFloatLE(val, this.at);
    this.at += 4;
    return this;
  }
  vf(val) {
    f322[0] = val;
    return this.vi(endianSwap2(i322[0]));
  }
  vu(val) {
    val |= 0;
    do {
      let part = val;
      val >>>= 7;
      if (val) part |= 128;
      _Writer.OUTPUT_BUFFER.writeUint8(part >>> 0 & 255, this.at);
      this.at += 1;
    } while (val);
    return this;
  }
  vi(val) {
    val |= 0;
    return this.vu(0 - (val < 0 ? 1 : 0) ^ val << 1);
  }
  bytes(buffer) {
    _Writer.OUTPUT_BUFFER.set(buffer, this.at);
    this.at += buffer.byteLength;
    return this;
  }
  raw(...data) {
    _Writer.OUTPUT_BUFFER.set(data, this.at);
    this.at += data.length;
    return this;
  }
  float64Precision(float) {
    return this.vi(float * 64);
  }
  degrees(degrees) {
    degrees *= Math.PI / 180;
    return this.vi(degrees * 64);
  }
  stringNT(str) {
    const bytes = Encoder.encode(str + "\0");
    for (let i = 0; i < bytes.byteLength; ++i) {
      _Writer.OUTPUT_BUFFER[this.at] = bytes[i];
      this.at += 1;
    }
    return this;
  }
  entid(entity) {
    if (!entity || entity.hash === 0) return this.u8(0);
    return this.vu(entity.hash).vu(entity.id);
  }
  write(slice = false) {
    if (slice) return _Writer.OUTPUT_BUFFER.slice(0, this.at);
    return _Writer.OUTPUT_BUFFER.subarray(0, this.at);
  }
};

// src/Physics/Vector.ts
var Vector = class _Vector {
  constructor(x = 0, y = 0) {
    this.x = x;
    this.y = y;
  }
  /** Returns true if the `Vector` only contains real numbers in the `x` and `y` property. */
  static isFinite(vector) {
    return Number.isFinite(vector.x) && Number.isFinite(vector.y);
  }
  /** Converts coordinates from the polar coordinate system to the cartesian coordinate system */
  static fromPolar(theta, distance) {
    return new _Vector(
      distance * Math.cos(theta),
      distance * Math.sin(theta)
    );
  }
  /** Replaces this vector's properties with another vector */
  set(vector) {
    this.x = vector.x;
    this.y = vector.y;
  }
  add(vector) {
    this.x += vector.x, this.y += vector.y;
  }
  subtract(vector) {
    this.x -= vector.x;
    this.y -= vector.y;
  }
  distanceToSQ(vector) {
    return (vector.x - this.x) ** 2 + (vector.y - this.y) ** 2;
  }
  set angle(angle) {
    const currentMag = this.magnitude;
    this.set({
      x: Math.cos(angle) * currentMag,
      y: Math.sin(angle) * currentMag
    });
  }
  set magnitude(magnitude) {
    const currentDir = this.angle;
    this.set({
      x: Math.cos(currentDir) * magnitude,
      y: Math.sin(currentDir) * magnitude
    });
  }
  get magnitude() {
    return Math.sqrt(Math.pow(this.x, 2) + Math.pow(this.y, 2));
  }
  get angle() {
    return Math.atan2(this.y, this.x);
  }
};

// src/Const/Enums.ts
var ColorsHexCode = {
  [0 /* Border */]: 5592405,
  [1 /* Barrel */]: 10066329,
  [2 /* Tank */]: 45793,
  [3 /* TeamBlue */]: 45793,
  [4 /* TeamRed */]: 15814228,
  [5 /* TeamPurple */]: 12550133,
  [6 /* TeamGreen */]: 57710,
  [7 /* Shiny */]: 9109353,
  [8 /* EnemySquare */]: 16771177,
  [9 /* EnemyTriangle */]: 16545399,
  [10 /* EnemyPentagon */]: 7769596,
  [18 /* EnemyHexagon */]: 3524059,
  [11 /* EnemyCrasher */]: 15824861,
  [12 /* Neutral */]: 16771177,
  [13 /* ScoreboardBar */]: 4456337,
  [14 /* Box */]: 12303291,
  [15 /* EnemyTank */]: 15814228,
  [16 /* NecromancerSquare */]: 16565110,
  [17 /* Fallen */]: 12632256,
  [19 /* kMaxColors */]: 0
};
var StatCount = 8;
var InputFlags = /* @__PURE__ */ ((InputFlags2) => {
  InputFlags2[InputFlags2["leftclick"] = 1] = "leftclick";
  InputFlags2[InputFlags2["up"] = 2] = "up";
  InputFlags2[InputFlags2["left"] = 4] = "left";
  InputFlags2[InputFlags2["down"] = 8] = "down";
  InputFlags2[InputFlags2["right"] = 16] = "right";
  InputFlags2[InputFlags2["godmode"] = 32] = "godmode";
  InputFlags2[InputFlags2["suicide"] = 64] = "suicide";
  InputFlags2[InputFlags2["rightclick"] = 128] = "rightclick";
  InputFlags2[InputFlags2["gamepad"] = 512] = "gamepad";
  InputFlags2[InputFlags2["switchtank"] = 1024] = "switchtank";
  InputFlags2[InputFlags2["adblock"] = 2048] = "adblock";
  return InputFlags2;
})(InputFlags || {});
var levelToScoreTable = Array(maxPlayerLevel).fill(0);
for (let i = 1; i < maxPlayerLevel; ++i) {
  levelToScoreTable[i] = levelToScoreTable[i - 1] + 40 / 9 * 1.06 ** (i - 1) * Math.min(31, i);
}
function levelToScore(level) {
  if (level >= maxPlayerLevel) return levelToScoreTable[maxPlayerLevel - 1];
  if (level <= 0) return 0;
  return levelToScoreTable[level - 1];
}

// src/Native/FieldGroups.ts
var ScoreboardTable = class {
  constructor(defaultValue, fieldId, owner) {
    this.state = new Uint8Array(10);
    this.values = Array(10).fill(defaultValue);
    this.fieldId = fieldId;
    this.owner = owner;
  }
  wipe() {
    this.state.fill(0);
  }
  get [0]() {
    return this.values[0];
  }
  set [0](value) {
    if (value === this.values[0]) return;
    this.state[0] |= 1;
    this.values[0] = value;
    this.owner.state[this.fieldId] |= 1;
    this.owner.entity.entityState |= 1;
  }
  get [1]() {
    return this.values[1];
  }
  set [1](value) {
    if (value === this.values[1]) return;
    this.state[1] |= 1;
    this.values[1] = value;
    this.owner.state[this.fieldId] |= 1;
    this.owner.entity.entityState |= 1;
  }
  get [2]() {
    return this.values[2];
  }
  set [2](value) {
    if (value === this.values[2]) return;
    this.state[2] |= 1;
    this.values[2] = value;
    this.owner.state[this.fieldId] |= 1;
    this.owner.entity.entityState |= 1;
  }
  get [3]() {
    return this.values[3];
  }
  set [3](value) {
    if (value === this.values[3]) return;
    this.state[3] |= 1;
    this.values[3] = value;
    this.owner.state[this.fieldId] |= 1;
    this.owner.entity.entityState |= 1;
  }
  get [4]() {
    return this.values[4];
  }
  set [4](value) {
    if (value === this.values[4]) return;
    this.state[4] |= 1;
    this.values[4] = value;
    this.owner.state[this.fieldId] |= 1;
    this.owner.entity.entityState |= 1;
  }
  get [5]() {
    return this.values[5];
  }
  set [5](value) {
    if (value === this.values[5]) return;
    this.state[5] |= 1;
    this.values[5] = value;
    this.owner.state[this.fieldId] |= 1;
    this.owner.entity.entityState |= 1;
  }
  get [6]() {
    return this.values[6];
  }
  set [6](value) {
    if (value === this.values[6]) return;
    this.state[6] |= 1;
    this.values[6] = value;
    this.owner.state[this.fieldId] |= 1;
    this.owner.entity.entityState |= 1;
  }
  get [7]() {
    return this.values[7];
  }
  set [7](value) {
    if (value === this.values[7]) return;
    this.state[7] |= 1;
    this.values[7] = value;
    this.owner.state[this.fieldId] |= 1;
    this.owner.entity.entityState |= 1;
  }
  get [8]() {
    return this.values[8];
  }
  set [8](value) {
    if (value === this.values[8]) return;
    this.state[8] |= 1;
    this.values[8] = value;
    this.owner.state[this.fieldId] |= 1;
    this.owner.entity.entityState |= 1;
  }
  get [9]() {
    return this.values[9];
  }
  set [9](value) {
    if (value === this.values[9]) return;
    this.state[9] |= 1;
    this.values[9] = value;
    this.owner.state[this.fieldId] |= 1;
    this.owner.entity.entityState |= 1;
  }
};
var CameraTable = class {
  constructor(defaultValue, fieldId, owner) {
    this.state = new Uint8Array(8);
    this.values = Array(8).fill(defaultValue);
    this.fieldId = fieldId;
    this.owner = owner;
  }
  wipe() {
    this.state.fill(0);
  }
  get [0]() {
    return this.values[0];
  }
  set [0](value) {
    if (value === this.values[0]) return;
    this.state[0] |= 1;
    this.values[0] = value;
    this.owner.state[this.fieldId] |= 1;
    this.owner.entity.entityState |= 1;
  }
  get [1]() {
    return this.values[1];
  }
  set [1](value) {
    if (value === this.values[1]) return;
    this.state[1] |= 1;
    this.values[1] = value;
    this.owner.state[this.fieldId] |= 1;
    this.owner.entity.entityState |= 1;
  }
  get [2]() {
    return this.values[2];
  }
  set [2](value) {
    if (value === this.values[2]) return;
    this.state[2] |= 1;
    this.values[2] = value;
    this.owner.state[this.fieldId] |= 1;
    this.owner.entity.entityState |= 1;
  }
  get [3]() {
    return this.values[3];
  }
  set [3](value) {
    if (value === this.values[3]) return;
    this.state[3] |= 1;
    this.values[3] = value;
    this.owner.state[this.fieldId] |= 1;
    this.owner.entity.entityState |= 1;
  }
  get [4]() {
    return this.values[4];
  }
  set [4](value) {
    if (value === this.values[4]) return;
    this.state[4] |= 1;
    this.values[4] = value;
    this.owner.state[this.fieldId] |= 1;
    this.owner.entity.entityState |= 1;
  }
  get [5]() {
    return this.values[5];
  }
  set [5](value) {
    if (value === this.values[5]) return;
    this.state[5] |= 1;
    this.values[5] = value;
    this.owner.state[this.fieldId] |= 1;
    this.owner.entity.entityState |= 1;
  }
  get [6]() {
    return this.values[6];
  }
  set [6](value) {
    if (value === this.values[6]) return;
    this.state[6] |= 1;
    this.values[6] = value;
    this.owner.state[this.fieldId] |= 1;
    this.owner.entity.entityState |= 1;
  }
  get [7]() {
    return this.values[7];
  }
  set [7](value) {
    if (value === this.values[7]) return;
    this.state[7] |= 1;
    this.values[7] = value;
    this.owner.state[this.fieldId] |= 1;
    this.owner.entity.entityState |= 1;
  }
};
var RelationsGroup = class {
  constructor(entity) {
    this.state = new Uint8Array(3);
    this.values = {
      parent: null,
      owner: null,
      team: null
    };
    this.entity = entity;
  }
  wipe() {
    this.state.fill(0);
  }
  get parent() {
    return this.values.parent;
  }
  get owner() {
    return this.values.owner;
  }
  get team() {
    return this.values.team;
  }
  set parent(parent) {
    if (parent === this.values.parent) {
      return;
    }
    ;
    this.state[0] |= 1;
    this.entity.entityState |= 1;
    this.values.parent = parent;
  }
  set owner(owner) {
    if (owner === this.values.owner) {
      return;
    }
    ;
    this.state[1] |= 1;
    this.entity.entityState |= 1;
    this.values.owner = owner;
  }
  set team(team) {
    if (team === this.values.team) {
      return;
    }
    ;
    this.state[2] |= 1;
    this.entity.entityState |= 1;
    this.values.team = team;
  }
};
var BarrelGroup = class {
  constructor(entity) {
    this.state = new Uint8Array(3);
    this.values = {
      flags: 0,
      reloadTime: 15,
      trapezoidDirection: 0
    };
    this.entity = entity;
  }
  wipe() {
    this.state.fill(0);
  }
  get flags() {
    return this.values.flags;
  }
  get reloadTime() {
    return this.values.reloadTime;
  }
  get trapezoidDirection() {
    return this.values.trapezoidDirection;
  }
  set flags(flags) {
    if (flags === this.values.flags) {
      return;
    }
    ;
    this.state[0] |= 1;
    this.entity.entityState |= 1;
    this.values.flags = flags;
  }
  set reloadTime(reloadTime) {
    if (reloadTime === this.values.reloadTime) {
      return;
    }
    ;
    this.state[1] |= 1;
    this.entity.entityState |= 1;
    this.values.reloadTime = reloadTime;
  }
  set trapezoidDirection(trapezoidDirection) {
    if (trapezoidDirection === this.values.trapezoidDirection) {
      return;
    }
    ;
    this.state[2] |= 1;
    this.entity.entityState |= 1;
    this.values.trapezoidDirection = trapezoidDirection;
  }
};
var PhysicsGroup = class {
  constructor(entity) {
    this.state = new Uint8Array(6);
    this.values = {
      flags: 0,
      sides: 0,
      size: 0,
      width: 0,
      absorbtionFactor: 1,
      pushFactor: 8
    };
    this.entity = entity;
  }
  wipe() {
    this.state.fill(0);
  }
  get flags() {
    return this.values.flags;
  }
  get sides() {
    return this.values.sides;
  }
  get size() {
    return this.values.size;
  }
  get width() {
    return this.values.width;
  }
  get absorbtionFactor() {
    return this.values.absorbtionFactor;
  }
  get pushFactor() {
    return this.values.pushFactor;
  }
  set flags(flags) {
    if (flags === this.values.flags) {
      return;
    }
    ;
    this.state[0] |= 1;
    this.entity.entityState |= 1;
    this.values.flags = flags;
  }
  set sides(sides) {
    if (sides === this.values.sides) {
      return;
    }
    ;
    this.state[1] |= 1;
    this.entity.entityState |= 1;
    this.values.sides = sides;
  }
  set size(size) {
    if (size === this.values.size) {
      return;
    }
    ;
    this.state[2] |= 1;
    this.entity.entityState |= 1;
    this.values.size = size;
  }
  set width(width) {
    if (width === this.values.width) {
      return;
    }
    ;
    this.state[3] |= 1;
    this.entity.entityState |= 1;
    this.values.width = width;
  }
  set absorbtionFactor(absorbtionFactor) {
    if (absorbtionFactor === this.values.absorbtionFactor) {
      return;
    }
    ;
    this.state[4] |= 1;
    this.entity.entityState |= 1;
    this.values.absorbtionFactor = absorbtionFactor;
  }
  set pushFactor(pushFactor) {
    if (pushFactor === this.values.pushFactor) {
      return;
    }
    ;
    this.state[5] |= 1;
    this.entity.entityState |= 1;
    this.values.pushFactor = pushFactor;
  }
};
var HealthGroup = class {
  constructor(entity) {
    this.state = new Uint8Array(3);
    this.values = {
      flags: 0,
      health: 1,
      maxHealth: 1
    };
    this.entity = entity;
  }
  wipe() {
    this.state.fill(0);
  }
  get flags() {
    return this.values.flags;
  }
  get health() {
    return this.values.health;
  }
  get maxHealth() {
    return this.values.maxHealth;
  }
  set flags(flags) {
    if (flags === this.values.flags) {
      return;
    }
    ;
    this.state[0] |= 1;
    this.entity.entityState |= 1;
    this.values.flags = flags;
  }
  set health(health) {
    if (health === this.values.health) {
      return;
    }
    ;
    this.state[1] |= 1;
    this.entity.entityState |= 1;
    this.values.health = health;
  }
  set maxHealth(maxHealth) {
    if (maxHealth === this.values.maxHealth) {
      return;
    }
    ;
    this.state[2] |= 1;
    this.entity.entityState |= 1;
    this.values.maxHealth = maxHealth;
  }
};
var ArenaGroup = class {
  constructor(entity) {
    this.state = new Uint8Array(15);
    this.values = {
      flags: 2,
      leftX: 0,
      topY: 0,
      rightX: 0,
      bottomY: 0,
      scoreboardAmount: 0,
      scoreboardNames: new ScoreboardTable("", 6, this),
      scoreboardScores: new ScoreboardTable(0, 7, this),
      scoreboardColors: new ScoreboardTable(13, 8, this),
      scoreboardSuffixes: new ScoreboardTable("", 9, this),
      scoreboardTanks: new ScoreboardTable(0 /* Basic */, 10, this),
      leaderX: 0,
      leaderY: 0,
      playersNeeded: 1,
      ticksUntilStart: 250
    };
    this.entity = entity;
  }
  wipe() {
    this.state.fill(0);
    this.values.scoreboardNames.wipe();
    this.values.scoreboardScores.wipe();
    this.values.scoreboardColors.wipe();
    this.values.scoreboardSuffixes.wipe();
    this.values.scoreboardTanks.wipe();
  }
  get flags() {
    return this.values.flags;
  }
  get leftX() {
    return this.values.leftX;
  }
  get topY() {
    return this.values.topY;
  }
  get rightX() {
    return this.values.rightX;
  }
  get bottomY() {
    return this.values.bottomY;
  }
  get scoreboardAmount() {
    return this.values.scoreboardAmount;
  }
  get scoreboardNames() {
    return this.values.scoreboardNames;
  }
  get scoreboardScores() {
    return this.values.scoreboardScores;
  }
  get scoreboardColors() {
    return this.values.scoreboardColors;
  }
  get scoreboardSuffixes() {
    return this.values.scoreboardSuffixes;
  }
  get scoreboardTanks() {
    return this.values.scoreboardTanks;
  }
  get leaderX() {
    return this.values.leaderX;
  }
  get leaderY() {
    return this.values.leaderY;
  }
  get playersNeeded() {
    return this.values.playersNeeded;
  }
  get ticksUntilStart() {
    return this.values.ticksUntilStart;
  }
  set flags(flags) {
    if (flags === this.values.flags) {
      return;
    }
    ;
    this.state[0] |= 1;
    this.entity.entityState |= 1;
    this.values.flags = flags;
  }
  set leftX(leftX) {
    if (leftX === this.values.leftX) {
      return;
    }
    ;
    this.state[1] |= 1;
    this.entity.entityState |= 1;
    this.values.leftX = leftX;
  }
  set topY(topY) {
    if (topY === this.values.topY) {
      return;
    }
    ;
    this.state[2] |= 1;
    this.entity.entityState |= 1;
    this.values.topY = topY;
  }
  set rightX(rightX) {
    if (rightX === this.values.rightX) {
      return;
    }
    ;
    this.state[3] |= 1;
    this.entity.entityState |= 1;
    this.values.rightX = rightX;
  }
  set bottomY(bottomY) {
    if (bottomY === this.values.bottomY) {
      return;
    }
    ;
    this.state[4] |= 1;
    this.entity.entityState |= 1;
    this.values.bottomY = bottomY;
  }
  set scoreboardAmount(scoreboardAmount) {
    if (scoreboardAmount === this.values.scoreboardAmount) {
      return;
    }
    ;
    this.state[5] |= 1;
    this.entity.entityState |= 1;
    this.values.scoreboardAmount = scoreboardAmount;
  }
  set leaderX(leaderX) {
    if (leaderX === this.values.leaderX) {
      return;
    }
    ;
    this.state[11] |= 1;
    this.entity.entityState |= 1;
    this.values.leaderX = leaderX;
  }
  set leaderY(leaderY) {
    if (leaderY === this.values.leaderY) {
      return;
    }
    ;
    this.state[12] |= 1;
    this.entity.entityState |= 1;
    this.values.leaderY = leaderY;
  }
  set playersNeeded(playersNeeded) {
    if (playersNeeded === this.values.playersNeeded) {
      return;
    }
    ;
    this.state[13] |= 1;
    this.entity.entityState |= 1;
    this.values.playersNeeded = playersNeeded;
  }
  set ticksUntilStart(ticksUntilStart) {
    if (ticksUntilStart === this.values.ticksUntilStart) {
      return;
    }
    ;
    this.state[14] |= 1;
    this.entity.entityState |= 1;
    this.values.ticksUntilStart = ticksUntilStart;
  }
};
var NameGroup = class {
  constructor(entity) {
    this.state = new Uint8Array(2);
    this.values = {
      flags: 0,
      name: ""
    };
    this.entity = entity;
  }
  wipe() {
    this.state.fill(0);
  }
  get flags() {
    return this.values.flags;
  }
  get name() {
    return this.values.name;
  }
  set flags(flags) {
    if (flags === this.values.flags) {
      return;
    }
    ;
    this.state[0] |= 1;
    this.entity.entityState |= 1;
    this.values.flags = flags;
  }
  set name(name) {
    if (name === this.values.name) {
      return;
    }
    ;
    this.state[1] |= 1;
    this.entity.entityState |= 1;
    this.values.name = name;
  }
};
var CameraGroup = class {
  constructor(entity) {
    this.state = new Uint8Array(21);
    this.values = {
      unusedClientId: 0,
      flags: 1,
      player: null,
      FOV: 0.35,
      level: 1,
      tank: 53,
      levelbarProgress: 0,
      levelbarMax: 0,
      statsAvailable: 0,
      statNames: new CameraTable("", 9, this),
      statLevels: new CameraTable(0, 10, this),
      statLimits: new CameraTable(0, 11, this),
      cameraX: 0,
      cameraY: 0,
      score: 0,
      respawnLevel: 0,
      killedBy: "",
      spawnTick: 0,
      deathTick: -1,
      tankOverride: "",
      movementSpeed: 0
    };
    this.entity = entity;
  }
  wipe() {
    this.state.fill(0);
    this.values.statNames.wipe();
    this.values.statLevels.wipe();
    this.values.statLimits.wipe();
  }
  get unusedClientId() {
    return this.values.unusedClientId;
  }
  get flags() {
    return this.values.flags;
  }
  get player() {
    return this.values.player;
  }
  get FOV() {
    return this.values.FOV;
  }
  get level() {
    return this.values.level;
  }
  get tank() {
    return this.values.tank;
  }
  get levelbarProgress() {
    return this.values.levelbarProgress;
  }
  get levelbarMax() {
    return this.values.levelbarMax;
  }
  get statsAvailable() {
    return this.values.statsAvailable;
  }
  get statNames() {
    return this.values.statNames;
  }
  get statLevels() {
    return this.values.statLevels;
  }
  get statLimits() {
    return this.values.statLimits;
  }
  get cameraX() {
    return this.values.cameraX;
  }
  get cameraY() {
    return this.values.cameraY;
  }
  get score() {
    return this.values.score;
  }
  get respawnLevel() {
    return this.values.respawnLevel;
  }
  get killedBy() {
    return this.values.killedBy;
  }
  get spawnTick() {
    return this.values.spawnTick;
  }
  get deathTick() {
    return this.values.deathTick;
  }
  get tankOverride() {
    return this.values.tankOverride;
  }
  get movementSpeed() {
    return this.values.movementSpeed;
  }
  set unusedClientId(unusedClientId) {
    if (unusedClientId === this.values.unusedClientId) {
      return;
    }
    ;
    this.state[0] |= 1;
    this.entity.entityState |= 1;
    this.values.unusedClientId = unusedClientId;
  }
  set flags(flags) {
    if (flags === this.values.flags) {
      return;
    }
    ;
    this.state[1] |= 1;
    this.entity.entityState |= 1;
    this.values.flags = flags;
  }
  set player(player) {
    if (player === this.values.player) {
      return;
    }
    ;
    this.state[2] |= 1;
    this.entity.entityState |= 1;
    this.values.player = player;
  }
  set FOV(FOV) {
    if (FOV === this.values.FOV) {
      return;
    }
    ;
    this.state[3] |= 1;
    this.entity.entityState |= 1;
    this.values.FOV = FOV;
  }
  set level(level) {
    if (level === this.values.level) {
      return;
    }
    ;
    this.state[4] |= 1;
    this.entity.entityState |= 1;
    this.values.level = level;
  }
  set tank(tank) {
    if (tank === this.values.tank) {
      return;
    }
    ;
    this.state[5] |= 1;
    this.entity.entityState |= 1;
    this.values.tank = tank;
  }
  set levelbarProgress(levelbarProgress) {
    if (levelbarProgress === this.values.levelbarProgress) {
      return;
    }
    ;
    this.state[6] |= 1;
    this.entity.entityState |= 1;
    this.values.levelbarProgress = levelbarProgress;
  }
  set levelbarMax(levelbarMax) {
    if (levelbarMax === this.values.levelbarMax) {
      return;
    }
    ;
    this.state[7] |= 1;
    this.entity.entityState |= 1;
    this.values.levelbarMax = levelbarMax;
  }
  set statsAvailable(statsAvailable) {
    if (statsAvailable === this.values.statsAvailable) {
      return;
    }
    ;
    this.state[8] |= 1;
    this.entity.entityState |= 1;
    this.values.statsAvailable = statsAvailable;
  }
  set cameraX(cameraX) {
    if (cameraX === this.values.cameraX) {
      return;
    }
    ;
    this.state[12] |= 1;
    this.entity.entityState |= 1;
    this.values.cameraX = cameraX;
  }
  set cameraY(cameraY) {
    if (cameraY === this.values.cameraY) {
      return;
    }
    ;
    this.state[13] |= 1;
    this.entity.entityState |= 1;
    this.values.cameraY = cameraY;
  }
  set score(score) {
    if (score === this.values.score) {
      return;
    }
    ;
    this.state[14] |= 1;
    this.entity.entityState |= 1;
    this.values.score = score;
  }
  set respawnLevel(respawnLevel) {
    if (respawnLevel === this.values.respawnLevel) {
      return;
    }
    ;
    this.state[15] |= 1;
    this.entity.entityState |= 1;
    this.values.respawnLevel = respawnLevel;
  }
  set killedBy(killedBy) {
    if (killedBy === this.values.killedBy) {
      return;
    }
    ;
    this.state[16] |= 1;
    this.entity.entityState |= 1;
    this.values.killedBy = killedBy;
  }
  set spawnTick(spawnTick) {
    if (spawnTick === this.values.spawnTick) {
      return;
    }
    ;
    this.state[17] |= 1;
    this.entity.entityState |= 1;
    this.values.spawnTick = spawnTick;
  }
  set deathTick(deathTick) {
    if (deathTick === this.values.deathTick) {
      return;
    }
    ;
    this.state[18] |= 1;
    this.entity.entityState |= 1;
    this.values.deathTick = deathTick;
  }
  set tankOverride(tankOverride) {
    if (tankOverride === this.values.tankOverride) {
      return;
    }
    ;
    this.state[19] |= 1;
    this.entity.entityState |= 1;
    this.values.tankOverride = tankOverride;
  }
  set movementSpeed(movementSpeed) {
    if (movementSpeed === this.values.movementSpeed) {
      return;
    }
    ;
    this.state[20] |= 1;
    this.entity.entityState |= 1;
    this.values.movementSpeed = movementSpeed;
  }
};
var PositionGroup = class {
  constructor(entity) {
    this.state = new Uint8Array(4);
    this.values = {
      x: 0,
      y: 0,
      angle: 0,
      flags: 0
    };
    this.entity = entity;
  }
  wipe() {
    this.state.fill(0);
  }
  get x() {
    return this.values.x;
  }
  get y() {
    return this.values.y;
  }
  get angle() {
    return this.values.angle;
  }
  get flags() {
    return this.values.flags;
  }
  set x(x) {
    if (x === this.values.x) {
      return;
    }
    ;
    this.state[0] |= 1;
    this.entity.entityState |= 1;
    this.values.x = x;
  }
  set y(y) {
    if (y === this.values.y) {
      return;
    }
    ;
    this.state[1] |= 1;
    this.entity.entityState |= 1;
    this.values.y = y;
  }
  set angle(angle) {
    if (angle === this.values.angle) {
      return;
    }
    ;
    this.state[2] |= 1;
    this.entity.entityState |= 1;
    this.values.angle = angle;
  }
  set flags(flags) {
    if (flags === this.values.flags) {
      return;
    }
    ;
    this.state[3] |= 1;
    this.entity.entityState |= 1;
    this.values.flags = flags;
  }
};
var StyleGroup = class {
  constructor(entity) {
    this.state = new Uint8Array(5);
    this.values = {
      flags: 1,
      color: 0 /* Border */,
      borderWidth: 7.5,
      opacity: 1,
      zIndex: 0
    };
    this.entity = entity;
  }
  wipe() {
    this.state.fill(0);
  }
  get flags() {
    return this.values.flags;
  }
  get color() {
    return this.values.color;
  }
  get borderWidth() {
    return this.values.borderWidth;
  }
  get opacity() {
    return this.values.opacity;
  }
  get zIndex() {
    return this.values.zIndex;
  }
  set flags(flags) {
    if (flags === this.values.flags) {
      return;
    }
    ;
    this.state[0] |= 1;
    this.entity.entityState |= 1;
    this.values.flags = flags;
  }
  set color(color) {
    if (color === this.values.color) {
      return;
    }
    ;
    this.state[1] |= 1;
    this.entity.entityState |= 1;
    this.values.color = color;
  }
  set borderWidth(borderWidth) {
    if (borderWidth === this.values.borderWidth) {
      return;
    }
    ;
    this.state[2] |= 1;
    this.entity.entityState |= 1;
    this.values.borderWidth = borderWidth;
  }
  set opacity(opacity) {
    if (opacity === this.values.opacity) {
      return;
    }
    ;
    this.state[3] |= 1;
    this.entity.entityState |= 1;
    this.values.opacity = opacity;
  }
  set zIndex(zIndex) {
    if (zIndex === this.values.zIndex) {
      return;
    }
    ;
    this.state[4] |= 1;
    this.entity.entityState |= 1;
    this.values.zIndex = zIndex;
  }
};
var ScoreGroup = class {
  constructor(entity) {
    this.state = new Uint8Array(1);
    this.values = {
      score: 0
    };
    this.entity = entity;
  }
  wipe() {
    this.state.fill(0);
  }
  get score() {
    return this.values.score;
  }
  set score(score) {
    if (score === this.values.score) {
      return;
    }
    ;
    this.state[0] |= 1;
    this.entity.entityState |= 1;
    this.values.score = score;
  }
};
var TeamGroup = class {
  constructor(entity) {
    this.state = new Uint8Array(4);
    this.values = {
      teamColor: 0 /* Border */,
      mothershipX: 0,
      mothershipY: 0,
      flags: 0
    };
    this.entity = entity;
  }
  wipe() {
    this.state.fill(0);
  }
  get teamColor() {
    return this.values.teamColor;
  }
  get mothershipX() {
    return this.values.mothershipX;
  }
  get mothershipY() {
    return this.values.mothershipY;
  }
  get flags() {
    return this.values.flags;
  }
  set teamColor(teamColor) {
    if (teamColor === this.values.teamColor) {
      return;
    }
    ;
    this.state[0] |= 1;
    this.entity.entityState |= 1;
    this.values.teamColor = teamColor;
  }
  set mothershipX(mothershipX) {
    if (mothershipX === this.values.mothershipX) {
      return;
    }
    ;
    this.state[1] |= 1;
    this.entity.entityState |= 1;
    this.values.mothershipX = mothershipX;
  }
  set mothershipY(mothershipY) {
    if (mothershipY === this.values.mothershipY) {
      return;
    }
    ;
    this.state[2] |= 1;
    this.entity.entityState |= 1;
    this.values.mothershipY = mothershipY;
  }
  set flags(flags) {
    if (flags === this.values.flags) {
      return;
    }
    ;
    this.state[3] |= 1;
    this.entity.entityState |= 1;
    this.values.flags = flags;
  }
};

// src/Native/Entity.ts
var Entity = class {
  constructor(game) {
    /**
     * - `0b01`: Has updated
     * - `0b10`: Needs creation (unused)
     */
    this.entityState = 0;
    /* <template> auto-generated */
    /**
     * Relations field group - contains fields relating to relations
     */
    this.relationsData = null;
    /**
     * Barrel field group - contains fields relating to barrel
     */
    this.barrelData = null;
    /**
     * Physics field group - contains fields relating to physics
     */
    this.physicsData = null;
    /**
     * Health field group - contains fields relating to health
     */
    this.healthData = null;
    /**
     * Arena field group - contains fields relating to arena
     */
    this.arenaData = null;
    /**
     * Name field group - contains fields relating to name
     */
    this.nameData = null;
    /**
     * Camera field group - contains fields relating to camera
     */
    this.cameraData = null;
    /**
     * Position field group - contains fields relating to position
     */
    this.positionData = null;
    /**
     * Style field group - contains fields relating to style
     */
    this.styleData = null;
    /**
     * Score field group - contains fields relating to score
     */
    this.scoreData = null;
    /**
     * Team field group - contains fields relating to team
     */
    this.teamData = null;
    /** Entity id */
    this.id = -1;
    /** Entity hash (will be 0 once the entity is deleted) */
    this.hash = 0;
    /** Preserved entity hash (is never set to 0) */
    this.preservedHash = 0;
    this.game = game;
    game.entities.add(this);
  }
  /**
   * Determines if the first parameter is an entity and not a deleted one.
   */
  static exists(entity) {
    if (!entity) return false;
    return entity.hash !== 0;
  }
  /** Makes the  entity no longer in need of update. */
  wipeState() {
    if (this.relationsData) this.relationsData.wipe();
    if (this.barrelData) this.barrelData.wipe();
    if (this.physicsData) this.physicsData.wipe();
    if (this.healthData) this.healthData.wipe();
    if (this.arenaData) this.arenaData.wipe();
    if (this.nameData) this.nameData.wipe();
    if (this.cameraData) this.cameraData.wipe();
    if (this.positionData) this.positionData.wipe();
    if (this.styleData) this.styleData.wipe();
    if (this.scoreData) this.scoreData.wipe();
    if (this.teamData) this.teamData.wipe();
    this.entityState = 0;
  }
  /** Deletes the entity from the entity manager system. */
  delete() {
    this.wipeState();
    this.game.entities.delete(this.id);
  }
  /** Ticks the entity */
  tick(tick) {
  }
  toString() {
    return `${this.constructor.name} <${this.id}, ${this.preservedHash}>${this.hash === 0 ? "(deleted)" : ""}`;
  }
  [Symbol.toPrimitive](type) {
    if (type === "string") return this.toString();
    return this.preservedHash * 65536 + this.id;
  }
};

// src/Entity/Object.ts
var DeletionAnimation = class {
  constructor(entity) {
    /** The current frame of the deletion animation. */
    this.frame = 5;
    this.entity = entity;
  }
  /** Animates the death animation. Called by the owner's internal tick. */
  tick() {
    if (this.frame === -1) throw new Error("Animation failed. Entity should be gone by now");
    switch (this.frame) {
      case 0: {
        this.entity.destroy(false);
        this.frame = -1;
        return;
      }
      case 5:
        this.entity.styleData.opacity = 1 - 1 / 6;
      default:
        this.entity.velocity.magnitude *= this.entity.deathAccelFactor;
        this.entity.scale(1.1);
        this.entity.styleData.opacity -= 1 / 6;
        if (this.entity.styleData.values.opacity < 0) this.entity.styleData.opacity = 0;
        break;
    }
    this.frame -= 1;
  }
};
var ObjectEntity = class _ObjectEntity extends Entity {
  constructor(game) {
    super(game);
    /** Always existant relations field group. Present in all objects. */
    this.relationsData = new RelationsGroup(this);
    /** Always existant physics field group. Present in all objects. */
    this.physicsData = new PhysicsGroup(this);
    /** Always existant position field group. Present in all objects. */
    this.positionData = new PositionGroup(this);
    /** Always existant style field group. Present in all objects. */
    this.styleData = new StyleGroup(this);
    /** Animator used for deletion animation */
    this.deletionAnimation = null;
    /** When set to true (the default), physics are applied to the entity. */
    this.isPhysical = true;
    /** Set to true of the entity has a parent. */
    this.isChild = false;
    /** All children of the object entity. */
    this.children = [];
    /** Used to determine the parent of all parents. */
    this.rootParent = this;
    /** Entity size multiplier */
    this.scaleFactor = 1;
    /** Entity bit flag tags. */
    this.entityTags = 0;
    /** Entity type ID. */
    this.arenaMobID = null;
    /** Velocity used for physics. */
    this.velocity = new Vector();
    /** Percent of accel applied when dying. */
    this.deathAccelFactor = 0.9;
    /** For internal spatial hash grid */
    this._queryId = -1;
    /** Cache of all ObjectEntitys who are colliding with `this` one at the current tick */
    this.cachedCollisions = [];
    /** Tick that the cache was taken. */
    this.cachedTick = 0;
    this.styleData.zIndex = game.entities.zIndex++;
  }
  static isObject(entity) {
    if (!entity) return false;
    return !!entity.physicsData;
  }
  /** Receives collision pairs from CollisionManager and applies kb */
  static handleCollision(objA, objB) {
    objA.receiveKnockback(objB);
    objB.receiveKnockback(objA);
  }
  /** Whether or not two objects are touching */
  static isColliding(objA, objB) {
    if (objA === objB) return false;
    if (!objA.isPhysical || !objB.isPhysical) return false;
    const physicsA = objA.physicsData.values;
    const physicsB = objB.physicsData.values;
    const relationsA = objA.relationsData.values;
    const relationsB = objB.relationsData.values;
    const positionA = objA.positionData.values;
    const positionB = objB.positionData.values;
    if (physicsA.sides === 0) return false;
    if (physicsB.sides === 0) return false;
    if (objA.deletionAnimation) return false;
    if (objB.deletionAnimation) return false;
    if (relationsA.team === relationsB.team) {
      if (physicsA.flags & 8 /* noOwnTeamCollision */ || physicsB.flags & 8 /* noOwnTeamCollision */) {
        return false;
      }
      if (relationsA.owner !== relationsB.owner) {
        if (physicsA.flags & 32 /* onlySameOwnerCollision */ || physicsB.flags & 32 /* onlySameOwnerCollision */) {
          return false;
        }
      }
    }
    if (relationsB.team === objB.game.arena && physicsA.flags & 64 /* isBase */) {
      return false;
    }
    const isARect = physicsA.sides === 2;
    const isBRect = physicsB.sides === 2;
    if (isARect && isBRect) {
      return false;
    } else if (isARect && !isBRect) {
      const dX = constrain(positionB.x, positionA.x - physicsA.size / 2, positionA.x + physicsA.size / 2) - positionB.x;
      const dY = constrain(positionB.y, positionA.y - physicsA.width / 2, positionA.y + physicsA.width / 2) - positionB.y;
      return dX * dX + dY * dY <= physicsB.size * physicsB.size;
    } else if (physicsB.sides === 2 && physicsA.sides !== 2) {
      const dX = constrain(positionA.x, positionB.x - physicsB.size / 2, positionB.x + physicsB.size / 2) - positionA.x;
      const dY = constrain(positionA.y, positionB.y - physicsB.width / 2, positionB.y + physicsB.width / 2) - positionA.y;
      return dX * dX + dY * dY <= physicsA.size * physicsA.size;
    } else {
      const dX = positionA.x - positionB.x;
      const dY = positionA.y - positionB.y;
      const rSum = physicsA.size + physicsB.size;
      return dX * dX + dY * dY <= rSum * rSum;
    }
  }
  /** Calls the deletion animation, unless animate is set to false, in that case it instantly deletes. */
  destroy(animate = true) {
    if (!animate) {
      if (this.deletionAnimation) this.deletionAnimation = null;
      this.delete();
    } else if (!this.deletionAnimation) {
      this.deletionAnimation = new DeletionAnimation(this);
    }
  }
  /** Extends Entity.delete, but removes child from parent. */
  delete() {
    if (this.isChild) {
      removeFast(this.rootParent.children, this.rootParent.children.indexOf(this));
    } else {
      for (const child of this.children) {
        child.isChild = false;
        child.delete();
      }
      this.children.length = 0;
    }
    if (this.physicsData.values.flags & 2 /* showsOnMap */) {
      const globalEntities = this.game.entities.globalEntities;
      const id = this.id;
      if (globalEntities.includes(id)) {
        removeFast(globalEntities, globalEntities.indexOf(id));
      }
    }
    super.delete();
  }
  /**
   * DEPRECATED:
   * Please switch to calling `addVelocity()` instead.
   * 
   * > Applies acceleration to the object
   * @deprecated
   */
  addAcceleration(angle, acceleration) {
    this.addVelocity(angle, acceleration);
  }
  /** Adds to the velocity of the object. */
  addVelocity(angle, magnitude) {
    this.velocity.add(Vector.fromPolar(angle, magnitude));
  }
  /** Sets the velocity of the object. */
  setVelocity(angle, magnitude) {
    this.velocity.set(Vector.fromPolar(angle, magnitude));
  }
  /** Updates the acceleration. */
  maintainVelocity(angle, maxSpeed) {
    this.addVelocity(angle, maxSpeed * 0.1);
  }
  /** Internal physics method used for calculating the current position of the object. */
  applyPhysics() {
    if (this.velocity.magnitude < 0.01) this.velocity.magnitude = 0;
    this.positionData.x += this.velocity.x;
    this.positionData.y += this.velocity.y;
    this.addVelocity(this.velocity.angle, this.velocity.magnitude * -0.1);
  }
  /** Applies knockback after hitting `entity` */
  receiveKnockback(entity) {
    let kbMagnitude = this.physicsData.values.absorbtionFactor * entity.physicsData.values.pushFactor;
    let kbAngle;
    let diffY = this.positionData.values.y - entity.positionData.values.y;
    let diffX = this.positionData.values.x - entity.positionData.values.x;
    if (diffX === 0 && diffY === 0) kbAngle = Math.random() * PI2;
    else kbAngle = Math.atan2(diffY, diffX);
    if ((entity.physicsData.values.flags & 16 /* isSolidWall */ || entity.physicsData.values.flags & 64 /* isBase */) && !(this.positionData.values.flags & 2 /* canMoveThroughWalls */)) {
      if (entity.physicsData.values.flags & 16 /* isSolidWall */) {
        if (this.relationsData.values.owner?.positionData && this.relationsData.values.team !== entity.relationsData.values.team) {
          this.setVelocity(0, 0);
          this.destroy(true);
          return;
        }
        this.velocity.magnitude *= 0.3;
      }
      kbMagnitude /= 0.3;
    }
    if (entity.physicsData.values.sides === 2) {
      if (this.positionData.values.flags & 2 /* canMoveThroughWalls */) {
        kbMagnitude = 0;
      } else {
        const relA = Math.cos(kbAngle + entity.positionData.values.angle) / entity.physicsData.values.size;
        const relB = Math.sin(kbAngle + entity.positionData.values.angle) / entity.physicsData.values.width;
        if (Math.abs(relA) <= Math.abs(relB)) {
          if (relB < 0) {
            this.addVelocity(Math.PI * 3 / 2, kbMagnitude);
          } else {
            this.addVelocity(Math.PI * 1 / 2, kbMagnitude);
          }
        } else {
          if (relA < 0) {
            this.addVelocity(Math.PI, kbMagnitude);
          } else {
            this.addVelocity(0, kbMagnitude);
          }
        }
      }
    } else {
      this.addVelocity(kbAngle, kbMagnitude);
    }
  }
  /** Sets the parent in align with everything else. */
  setParent(parent) {
    this.relationsData.parent = parent;
    this.rootParent = parent.rootParent;
    this.rootParent.children.push(this);
    this.isChild = true;
    this.isPhysical = false;
  }
  /** Returns the true world position (even for objects who have parents). */
  getWorldPosition() {
    let pos = new Vector(this.positionData.values.x, this.positionData.values.y);
    const x = pos.x;
    const y = pos.y;
    let px = 0;
    let py = 0;
    let par = 0;
    let entity = this;
    while (_ObjectEntity.isObject(entity.relationsData.values.parent)) {
      if (!(entity.relationsData.values.parent.positionData.values.flags & 1 /* absoluteRotation */)) pos.angle += entity.positionData.values.angle;
      entity = entity.relationsData.values.parent;
      px += entity.positionData.values.x;
      py += entity.positionData.values.y;
      if (entity.positionData.values.flags & 1 /* absoluteRotation */) par += entity.positionData.values.angle;
    }
    const cos = Math.cos(par);
    const sin = Math.sin(par);
    pos.x = px + x * cos - y * sin;
    pos.y = py + x * sin + y * cos;
    return pos;
  }
  setGlobalEntity() {
    this.physicsData.flags |= 2 /* showsOnMap */;
    this.game.entities.globalEntities.push(this.id);
  }
  /** Keeps the object within the arena bounds. */
  keepInArena() {
    const arena = this.game.arena.arenaData;
    const padding = this.game.arena.ARENA_PADDING;
    if (this.positionData.values.x < arena.values.leftX - padding) {
      this.positionData.x = arena.values.leftX - padding;
    } else if (this.positionData.values.x > arena.values.rightX + padding) {
      this.positionData.x = arena.values.rightX + padding;
    }
    if (this.positionData.values.y < arena.values.topY - padding) {
      this.positionData.y = arena.values.topY - padding;
    } else if (this.positionData.values.y > arena.values.bottomY + padding) {
      this.positionData.y = arena.values.bottomY + padding;
    }
  }
  scale(value) {
    this.scaleFactor *= value;
    this.physicsData.size *= value;
    this.physicsData.width *= value;
    if (this.isChild) {
      this.positionData.x *= value;
      this.positionData.y *= value;
    }
    for (const entity of this.children) {
      entity.scale(value);
    }
  }
  tick(tick) {
    this.deletionAnimation?.tick();
    for (let i = 0; i < this.children.length; ++i) this.children[i].tick(tick);
    if (this.isPhysical && !(this.physicsData.values.flags & 256 /* canEscapeArena */)) {
      this.keepInArena();
    }
  }
};

// src/Entity/Live.ts
var LivingEntity = class _LivingEntity extends ObjectEntity {
  constructor() {
    super(...arguments);
    /** Always existant health field group, present on all entities with a healthbar. */
    this.healthData = new HealthGroup(this);
    /** The points a player is awarded when it kills this entity. */
    this.scoreReward = 0;
    /** Amount of health gained per tick. */
    this.regenPerTick = 0;
    /** The damage this entity can emit onto another per tick. */
    this.damagePerTick = 8;
    /** Entities who have went through damage cycles with this entity in the past tick. No repeats. */
    this.damagedEntities = [];
    /** Last tick that damage was received. */
    this.lastDamageTick = -1;
    /** Last tick that damage style flag was changed. */
    this.lastDamageAnimationTick = -1;
    /** Damage reduction (mathematical health increase). */
    this.damageReduction = 1;
    /** Extra damage multipliers, needed for proper bullet penetration logic. */
    this.minDamageMultiplier = 1;
    /** Extra damage multipliers, needed for proper bullet damage logic. */
    this.maxDamageMultiplier = 4;
    /** Opacity gained on damage */
    this.opacityGainOnDamage = 0;
  }
  /** Extends ObjectEntity.destroy() - diminishes health as well. */
  destroy(animate = true) {
    if (this.hash === 0) return;
    if (animate) this.healthData.health = 0;
    super.destroy(animate);
  }
  static isLive(entity) {
    if (!ObjectEntity.isObject(entity)) return false;
    return !!entity.healthData;
  }
  /** Applies damage to two entity after colliding with eachother. */
  static handleCollision(entity1, entity2) {
    if (entity1.relationsData.values.team && entity1.relationsData.values.team === entity2.relationsData.values.team) return;
    if (entity1.healthData.values.health <= 0 || entity2.healthData.values.health <= 0) return;
    if (entity1.damagedEntities.includes(entity2) || entity2.damagedEntities.includes(entity1)) return;
    if (entity1.damageReduction === 0 && entity2.damageReduction === 0) return;
    if (entity1.damagePerTick === 0 && entity1.physicsData.values.pushFactor === 0 || entity2.damagePerTick === 0 && entity2.physicsData.values.pushFactor === 0) return;
    let common = Math.max(entity2.minDamageMultiplier, entity1.minDamageMultiplier);
    common *= Math.min(entity2.maxDamageMultiplier, entity1.maxDamageMultiplier);
    const dF1 = entity1.damagePerTick * common * entity2.damageReduction;
    const dF2 = entity2.damagePerTick * common * entity1.damageReduction;
    const ratio = Math.max(1 - entity1.healthData.values.health / dF2, 1 - entity2.healthData.values.health / dF1);
    const damage1to2 = dF1 * Math.min(1, 1 - ratio);
    const damage2to1 = dF2 * Math.min(1, 1 - ratio);
    entity1.receiveDamage(entity2, damage2to1);
    entity2.receiveDamage(entity1, damage1to2);
  }
  /** Called when the entity receives damage from another . */
  receiveDamage(source, amount) {
    if (this.healthData.values.health <= 1e-4) {
      this.healthData.health = 0;
      return;
    }
    this.damagedEntities.push(source);
    if (this.lastDamageAnimationTick !== this.game.tick && !(this.styleData.values.flags & 128 /* hasNoDmgIndicator */)) {
      this.styleData.flags ^= 2 /* hasBeenDamaged */;
      this.lastDamageAnimationTick = this.game.tick;
    }
    this.lastDamageTick = this.game.tick;
    this.healthData.health -= amount;
    if (this.healthData.health <= 1e-4) {
      this.healthData.health = 0;
      let killer = source;
      while (ObjectEntity.isObject(killer.relationsData.values.owner) && killer.relationsData.values.owner.hash !== 0) {
        killer = killer.relationsData.values.owner;
      }
      if (_LivingEntity.isLive(killer)) {
        this.onDeath(killer);
      }
      source.onKill(this, source);
    }
  }
  /** Called when the entity kills another via collision. */
  onKill(entity, weapon) {
  }
  /** Called when the entity is killed via collision */
  onDeath(killer) {
  }
  /** Runs at the end of each tick. Will apply the damage then. */
  applyPhysics() {
    super.applyPhysics();
    if (this.healthData.values.health <= 0) {
      this.destroy(true);
      this.damagedEntities.length = 0;
      return;
    }
    if (this.healthData.values.health < this.healthData.values.maxHealth) {
      this.healthData.health += this.regenPerTick;
      if (this.game.tick - this.lastDamageTick >= 750) {
        this.healthData.health += this.healthData.values.maxHealth / 250;
      }
    }
    if (this.healthData.values.health > this.healthData.values.maxHealth) {
      this.healthData.health = this.healthData.values.maxHealth;
    }
    this.damagedEntities.length = 0;
  }
  tick(tick) {
    super.tick(tick);
  }
};

// src/Physics/PackedEntitySet.ts
var MAX_ENTITY_COUNT = 16384;
var BITS_PER_WORD = 32;
var WORD_SHIFT = 5;
var SET_WORD_COUNT = Math.ceil(MAX_ENTITY_COUNT / BITS_PER_WORD);
var PackedEntitySet = class _PackedEntitySet {
  static {
    this.FULL_SET = (() => {
      const set = new _PackedEntitySet();
      set.data.fill(4294967295);
      return set;
    })();
  }
  constructor() {
    this.data = new Uint32Array(SET_WORD_COUNT);
  }
  add(entityId) {
    const wordIndex = entityId >>> WORD_SHIFT;
    const bitIndex = entityId & 31;
    this.data[wordIndex] |= 1 << bitIndex;
  }
  remove(entityId) {
    const wordIndex = entityId >>> WORD_SHIFT;
    const bitIndex = entityId & 31;
    this.data[wordIndex] &= ~(1 << bitIndex);
  }
  has(entityId) {
    const wordIndex = entityId >>> WORD_SHIFT;
    const bitIndex = entityId & 31;
    return (this.data[wordIndex] & 1 << bitIndex) !== 0;
  }
  clear() {
    this.data.fill(0);
  }
};

// src/Physics/HashGrid.ts
var CELL_SHIFT = 8;
var CELL_SIZE = 1 << CELL_SHIFT;
var MAX_ENTITY_COUNT2 = 16384;
var HashGrid = class {
  constructor(game) {
    // Used to localize result value of HashGrid methods
    this.resultSet = new PackedEntitySet();
    // TODO: Might not need this alongside resultSet
    this.lastQueryId = 0;
    this.queryIdMap = new Uint16Array(16384);
    // The following gets initialized by first .preTick() call
    this.isLocked = true;
    this.hashMul = 1;
    this.hashMap = [];
    this.gameLeftX = 0;
    this.gameTopY = 0;
    this.collisionPairsSeen = new Uint32Array(MAX_ENTITY_COUNT2 * (MAX_ENTITY_COUNT2 - 1) / 2 / 32);
    this.game = game;
  }
  preTick(tick) {
    const widthInCells = this.game.arena.width + (CELL_SIZE - 1) >> CELL_SHIFT;
    const heightInCells = this.game.arena.height + (CELL_SIZE - 1) >> CELL_SHIFT;
    this.hashMul = widthInCells;
    this.hashMap = Array(widthInCells * heightInCells);
    this.queryIdMap.fill(0);
    this.lastQueryId = 0;
    this.gameLeftX = this.game.arena.arenaData.values.leftX;
    this.gameTopY = this.game.arena.arenaData.values.topY;
    this.isLocked = false;
  }
  postTick(tick) {
    this.isLocked = true;
    this.hashMap.length = 0;
  }
  insert(entity) {
    if (this.isLocked) throw new Error("HashGrid is locked! Cannot insert() entity outside of tick");
    const { sides, size, width } = entity.physicsData.values;
    const { x, y } = entity.positionData.values;
    const isLine = sides === 2;
    const halfWidth = isLine ? size / 2 : size;
    const halfHeight = isLine ? width / 2 : size;
    const topX = x - halfWidth - this.gameLeftX >> CELL_SHIFT;
    const topY = y - halfHeight - this.gameTopY >> CELL_SHIFT;
    const bottomX = x + halfWidth - this.gameLeftX >> CELL_SHIFT;
    const bottomY = y + halfHeight - this.gameTopY >> CELL_SHIFT;
    for (let y2 = topY; y2 <= bottomY; ++y2) {
      for (let x2 = topX; x2 <= bottomX; ++x2) {
        const key = Math.abs(x2 + y2 * this.hashMul);
        const cell = this.hashMap[key];
        if (!cell) {
          this.hashMap[key] = [entity.id];
        } else {
          cell.push(entity.id);
        }
      }
    }
  }
  retrieve(centerX, centerY, halfWidth, halfHeight) {
    if (this.isLocked) throw new Error("HashGrid is locked! Cannot retrieve() entity outside of tick");
    const result = this.resultSet;
    result.clear();
    const startX = centerX - halfWidth - this.gameLeftX >> CELL_SHIFT;
    const startY = centerY - halfHeight - this.gameTopY >> CELL_SHIFT;
    const endX = centerX + halfWidth - this.gameLeftX >> CELL_SHIFT;
    const endY = centerY + halfHeight - this.gameTopY >> CELL_SHIFT;
    const queryId = this.lastQueryId === 65535 ? 1 : this.lastQueryId + 1;
    this.lastQueryId = queryId;
    for (let y = startY; y <= endY; ++y) {
      for (let x = startX; x <= endX; ++x) {
        const key = Math.abs(x + y * this.hashMul);
        const cell = this.hashMap[key];
        if (!cell) continue;
        for (let i = 0; i < cell.length; ++i) {
          const entityId = cell[i];
          if (this.queryIdMap[entityId] === queryId) continue;
          this.queryIdMap[entityId] = queryId;
          const entity = this.game.entities.inner[entityId];
          if (!entity || entity.hash === 0) continue;
          result.add(entityId);
        }
      }
    }
    return result;
  }
  getFirstMatch(centerX, centerY, halfWidth, halfHeight, predicate) {
    if (this.isLocked) throw new Error("HashGrid is locked! Cannot getFirstMatch() outside of tick");
    const startX = centerX - halfWidth - this.gameLeftX >> CELL_SHIFT;
    const startY = centerY - halfHeight - this.gameTopY >> CELL_SHIFT;
    const endX = centerX + halfWidth - this.gameLeftX >> CELL_SHIFT;
    const endY = centerY + halfHeight - this.gameTopY >> CELL_SHIFT;
    const queryId = this.lastQueryId === 65535 ? 1 : this.lastQueryId + 1;
    this.lastQueryId = queryId;
    for (let y = startY; y <= endY; ++y) {
      for (let x = startX; x <= endX; ++x) {
        const key = Math.abs(x + y * this.hashMul);
        const cell = this.hashMap[key];
        if (!cell) continue;
        for (let i = 0; i < cell.length; ++i) {
          const entityId = cell[i];
          if (this.queryIdMap[entityId] === queryId) continue;
          this.queryIdMap[entityId] = queryId;
          const entity = this.game.entities.inner[entityId];
          if (!entity || entity.hash === 0) continue;
          if (predicate(entity)) {
            return entity;
          }
        }
      }
    }
    return null;
  }
  // No longer used
  retrieveEntitiesByEntity(entity) {
    if (this.isLocked) throw new Error("HashGrid is locked! Cannot retrieveEntitiesByEntity() outside of tick");
    const { sides, size, width } = entity.physicsData.values;
    const { x, y } = entity.positionData.values;
    const isLine = sides === 2;
    const halfWidth = isLine ? size / 2 : size;
    const halfHeight = isLine ? width / 2 : size;
    return this.retrieve(x, y, halfWidth, halfHeight);
  }
  forEachCollisionPair(callback) {
    if (this.isLocked) throw new Error("HashGrid is locked! Cannot forEachCollisionPair() entity outside of tick");
    const collisionsSeen = this.collisionPairsSeen;
    collisionsSeen.fill(0);
    for (let i = 0; i < this.hashMap.length; ++i) {
      const cell = this.hashMap[i];
      if (!cell || cell.length < 2) continue;
      for (let a = 0; a < cell.length - 1; ++a) {
        const eidA = cell[a];
        const entityA = this.game.entities.inner[eidA];
        if (!entityA || entityA.hash === 0) continue;
        for (let b = a + 1; b < cell.length; ++b) {
          const eidB = cell[b];
          if (eidA === eidB) continue;
          const entityB = this.game.entities.inner[eidB];
          if (!entityB || entityB.hash === 0) continue;
          const [idA, idB] = eidA < eidB ? [eidA, eidB] : [eidB, eidA];
          const [entA, entB] = eidA < eidB ? [entityA, entityB] : [entityB, entityA];
          const triangularIndex = Math.floor(idB * (idB - 1) / 2) + idA;
          const arrayIndex = triangularIndex >>> 5;
          const bitIndex = triangularIndex & 31;
          const bitMask = 1 << bitIndex;
          if ((collisionsSeen[arrayIndex] & bitMask) !== 0) continue;
          collisionsSeen[arrayIndex] |= bitMask;
          callback(entA, entB);
        }
      }
    }
  }
};

// src/Entity/AI.ts
var Inputs = class {
  constructor() {
    /**
     * InputFlags.
     */
    this.flags = 0;
    /** Mouse position */
    this.mouse = new Vector();
    /** Movement direction */
    this.movement = new Vector();
    /** Whether the inputs are deleted or not. */
    this.deleted = false;
  }
  attemptingShot() {
    return !!(this.flags & 1 /* leftclick */);
  }
  attemptingRepel() {
    return !!(this.flags & 128 /* rightclick */);
  }
};
var AI = class _AI {
  constructor(owner, claimable) {
    /** Whether a player < FullAccess can claim */
    this.isClaimable = false;
    /** Specific rotation of the AI in passive mode. */
    this.passiveRotation = Math.random() < 0.5 ? _AI.PASSIVE_ROTATION : -_AI.PASSIVE_ROTATION;
    /** View range in diep units. */
    this.viewRange = 1700;
    /** The state of the AI. */
    this.state = 0 /* idle */;
    /** The inputs, which are more like outputs for the AI. */
    this.inputs = new Inputs();
    /** The AI's target. */
    this.target = null;
    /** The speed at which the ai's owner can move. */
    this.movementSpeed = 1;
    /** The speed at which the ai can reach the target. */
    this.aimSpeed = 1;
    /** If the AI should predict enemy's movements, and aim accordingly. */
    this.doAimPrediction = false;
    /** Optionally filter targets for health */
    this.targetFilterNonLiving = true;
    this._findTargetInterval = 2;
    this.owner = owner;
    this.game = owner.game;
    this._aiHash = _AI._aiHashCounter++ % 16384;
    this.inputs.mouse.set({
      x: 0,
      y: 0
    });
    this.targetFilter = () => true;
    if (claimable) this.isClaimable = true;
    this.game.entities.AIs.push(this);
  }
  static {
    /** Default static rotation that Auto Turrets rotate when in passive mode. */
    this.PASSIVE_ROTATION = 0.01;
  }
  static {
    this._aiHashCounter = 0;
  }
  /* Finds the closest entity in a different team */
  findTarget(tick) {
    if (this._findTargetInterval !== 0 && (tick + this._aiHash) % this._findTargetInterval !== 1) {
      return Entity.exists(this.target) ? this.target : this.target = null;
    }
    const rootPos = this.owner.rootParent.positionData.values;
    const team = this.owner.relationsData.values.team;
    if (Entity.exists(this.target)) {
      if (team !== this.target.relationsData.values.team && this.target.physicsData.values.sides !== 0) {
        const targetDistSq = (this.target.positionData.values.x - rootPos.x) ** 2 + (this.target.positionData.values.y - rootPos.y) ** 2;
        if (this.targetFilter(this.target.positionData.values) && targetDistSq < this.viewRange ** 2 * 2) return this.target;
      }
    }
    const root = this.owner.rootParent === this.owner && this.owner.relationsData.values.owner?.positionData ? this.owner.relationsData.values.owner : this.owner.rootParent;
    const entities = this.viewRange === Infinity ? PackedEntitySet.FULL_SET : this.game.entities.collisionManager.retrieve(
      root.positionData.values.x,
      root.positionData.values.y,
      this.viewRange,
      this.viewRange
    );
    let closestEntity = null;
    let closestDistSq = this.viewRange ** 2;
    for (let i = 0; i < entities.data.length; ++i) {
      let chunk = entities.data[i];
      while (chunk) {
        const bitValue = chunk & -chunk;
        const bitIdx = 31 - Math.clz32(bitValue);
        chunk ^= bitValue;
        const id = 32 * i + bitIdx;
        const entity = this.game.entities.inner[id];
        if (!entity || entity.hash === 0) continue;
        if (!ObjectEntity.isObject(entity)) continue;
        if (!entity.isPhysical) continue;
        if (this.targetFilterNonLiving && !entity.healthData) continue;
        if (entity.physicsData.values.flags & 64 /* isBase */) continue;
        if (entity.relationsData.values.owner !== null && entity.relationsData.values.owner.positionData) continue;
        if (entity.relationsData.values.team === team) continue;
        if (entity.physicsData.values.sides === 0) continue;
        if (!this.targetFilter(entity.positionData.values)) continue;
        const dX = entity.positionData.values.x - rootPos.x;
        const dY = entity.positionData.values.y - rootPos.y;
        const distSq = dX * dX + dY * dY;
        if (distSq < closestDistSq) {
          closestEntity = entity;
          closestDistSq = distSq;
        }
      }
    }
    return this.target = closestEntity;
  }
  /** Aims and predicts at the target. */
  aimAtTarget() {
    if (!this.target) return;
    const movementSpeed = this.aimSpeed * 1.6;
    const ownerPos = this.owner.getWorldPosition();
    const pos = {
      x: this.target.positionData.values.x,
      y: this.target.positionData.values.y
    };
    if (movementSpeed <= 1e-3) {
      this.inputs.movement.set({
        x: pos.x - ownerPos.x,
        y: pos.y - ownerPos.y
      });
      this.inputs.mouse.set(pos);
      this.inputs.movement.magnitude = 1;
      return;
    }
    if (this.doAimPrediction) {
      const delta = {
        x: pos.x - ownerPos.x,
        y: pos.y - ownerPos.y
      };
      let dist = Math.sqrt(delta.x ** 2 + delta.y ** 2);
      if (dist === 0) dist = 1;
      const unitDistancePerp = {
        x: delta.y / dist,
        y: -delta.x / dist
      };
      let entPerpComponent = unitDistancePerp.x * this.target.velocity.x + unitDistancePerp.y * this.target.velocity.y;
      if (entPerpComponent > movementSpeed * 0.9) entPerpComponent = movementSpeed * 0.9;
      if (entPerpComponent < movementSpeed * -0.9) entPerpComponent = movementSpeed * -0.9;
      const directComponent = Math.sqrt(movementSpeed ** 2 - entPerpComponent ** 2);
      const offset = entPerpComponent / directComponent * dist / 2;
      this.inputs.mouse.set({
        x: pos.x + offset * unitDistancePerp.x,
        y: pos.y + offset * unitDistancePerp.y
      });
    } else {
      this.inputs.mouse.set({
        x: pos.x,
        y: pos.y
      });
    }
    this.inputs.movement.magnitude = 1;
    this.inputs.movement.angle = Math.atan2(this.inputs.mouse.y - ownerPos.y, this.inputs.mouse.x - ownerPos.x);
  }
  tick(tick) {
    if (this.state === 3 /* possessed */) {
      if (!this.inputs.deleted) return;
      this.inputs = new Inputs();
    }
    const target = this.findTarget(tick);
    if (!target) {
      this.inputs.flags = 0;
      this.state = 0 /* idle */;
      const angle = this.inputs.mouse.angle + this.passiveRotation;
      this.inputs.mouse.set({
        x: Math.cos(angle) * 100,
        y: Math.sin(angle) * 100
      });
    } else {
      this.state = 1 /* hasTarget */;
      this.inputs.flags |= 1 /* leftclick */;
      this.aimAtTarget();
    }
  }
};

// src/Entity/Boss/AbstractBoss.ts
var BossMovementControl = class {
  constructor(boss) {
    /** Current target on the map. */
    this.target = -1 /* None */;
    this.boss = boss;
  }
  moveBoss() {
    const { x, y } = this.boss.positionData.values;
    if (this.target === -1 /* None */) {
      if (x >= 0 && y >= 0) {
        this.target = 0 /* BottomRight */;
      } else if (x <= 0 && y >= 0) {
        this.target = 3 /* BottomLeft */;
      } else if (x <= 0 && y <= 0) {
        this.target = 2 /* TopLeft */;
      } else {
        this.target = 1 /* TopRight */;
      }
    }
    const target = this.target === 0 /* BottomRight */ ? { x: 3 * this.boss.game.arena.arenaData.values.rightX / 4, y: 3 * this.boss.game.arena.arenaData.values.bottomY / 4 } : this.target === 3 /* BottomLeft */ ? { x: 3 * this.boss.game.arena.arenaData.values.leftX / 4, y: 3 * this.boss.game.arena.arenaData.values.bottomY / 4 } : this.target === 2 /* TopLeft */ ? { x: 3 * this.boss.game.arena.arenaData.values.leftX / 4, y: 3 * this.boss.game.arena.arenaData.values.topY / 4 } : { x: 3 * this.boss.game.arena.arenaData.values.rightX / 4, y: 3 * this.boss.game.arena.arenaData.values.topY / 4 };
    target.x = target.x - x;
    target.y = target.y - y;
    const dist = target.x ** 2 + target.y ** 2;
    if (dist < 9e4) this.target = (this.target + 1) % 4;
    else {
      const angle = Math.atan2(target.y, target.x);
      this.boss.inputs.movement.x = Math.cos(angle);
      this.boss.inputs.movement.y = Math.sin(angle);
    }
  }
};
var AbstractBoss = class _AbstractBoss extends LivingEntity {
  constructor(game) {
    super(game);
    /** Always existant name field group, present in all bosses. */
    this.nameData = new NameGroup(this);
    /** Alternate name, eg Guardian and Guardian of the Pentagons to appear in notifications" */
    this.altName = null;
    /** The reload time calculation property. Used for calculating reload of barrels. */
    this.reloadTime = 15;
    /** The boss's "camera entity" */
    this.cameraEntity = this;
    /** Whether or not the broadcast message was sent "The ___ has spawned!" */
    this.hasBeenWelcomed = false;
    /** List of the boss barrels. */
    this.barrels = [];
    /** The speed to maintain during movement. */
    this.movementSpeed = 0.5;
    /** The thing that controls map wide movement. */
    this.movementControl = new BossMovementControl(this);
    this.relationsData.values.team = this.cameraEntity;
    this.physicsData.values.absorbtionFactor = 0.05;
    this.positionData.values.flags |= 1 /* absoluteRotation */;
    this.scoreReward = 3e4 * this.game.arena.shapeScoreRewardMultiplier;
    this.damagePerTick = 10;
    this.ai = new AI(this);
    this.ai.viewRange = 2e3;
    this.ai["_findTargetInterval"] = 0;
    this.inputs = this.ai.inputs;
    this.styleData.values.color = 17 /* Fallen */;
    this.physicsData.values.sides = 1;
    this.physicsData.values.size = 50;
    this.reloadTime = 15 * Math.pow(0.914, 7);
    this.healthData.values.health = this.healthData.values.maxHealth = 3e3;
    this.entityTags |= 8 /* isBoss */;
  }
  static isBoss(entity) {
    if (!ObjectEntity.isObject(entity)) return false;
    return !!(entity.entityTags & 8 /* isBoss */);
  }
  get sizeFactor() {
    return this.physicsData.values.size / 50;
  }
  // For map wide movement
  moveAroundMap() {
    this.movementControl.moveBoss();
  }
  /** See LivingEntity.onDeath
   * This broadcasts when people kill it
   * Will set game.arena.boss to null, so that the next boss can spawn
   */
  onDeath(killer) {
    let killerName = "an unnamed tank";
    if (TankBody.isTank(killer) || _AbstractBoss.isBoss(killer)) {
      killerName = killer.nameData.values.name || "an unnamed tank";
    }
    this.game.broadcast().u8(3 /* Notification */).stringNT(`The ${this.altName || this.nameData.values.name} has been defeated by ${killerName}!`).u32(0).float(1e4).stringNT("").send();
  }
  tick(tick) {
    if (this.inputs !== this.ai.inputs) this.inputs = this.ai.inputs;
    this.ai.movementSpeed = this.movementSpeed;
    if (this.ai.state !== 3 /* possessed */) this.moveAroundMap();
    else {
      const x = this.positionData.values.x, y = this.positionData.values.y;
      this.positionData.angle = Math.atan2(this.ai.inputs.mouse.y - y, this.ai.inputs.mouse.x - x);
    }
    this.velocity.add({
      x: this.inputs.movement.x * this.movementSpeed,
      y: this.inputs.movement.y * this.movementSpeed
    });
    this.inputs.movement.set({
      x: 0,
      y: 0
    });
    this.regenPerTick = this.healthData.values.maxHealth / 25e3;
    if (!this.hasBeenWelcomed) {
      let message = "An unnamed boss has spawned!";
      if (this.nameData.values.name) {
        message = `The ${this.altName || this.nameData.values.name} has spawned!`;
      }
      this.game.broadcast().u8(3 /* Notification */).stringNT(message).u32(0).float(1e4).stringNT("").send();
      this.hasBeenWelcomed = true;
    }
    super.tick(tick);
  }
};

// src/Entity/Tank/Projectile/Bullet.ts
var Bullet = class extends LivingEntity {
  constructor(barrel, tank, tankDefinition, shootAngle) {
    super(barrel.game);
    /** The tick this entity was created in. */
    this.spawnTick = 0;
    /** Speed the bullet will accelerate at. */
    this.baseAccel = 0;
    /** Starting velocity of the bullet. */
    this.baseSpeed = 0;
    /** Percent of accel applied when dying. */
    this.deathAccelFactor = 0.5;
    /** Life length in ticks before the bullet dies. */
    this.lifeLength = 0;
    /** Angle the projectile is shot at. */
    this.movementAngle = 0;
    /** Definition of the tank (if existant) shooting the bullet. */
    this.tankDefinition = null;
    /** Whether or not to use .shootAngle or .position.angle. */
    this.usePosAngle = false;
    this.tank = tank;
    this.tankDefinition = tankDefinition;
    this.movementAngle = shootAngle;
    this.barrelEntity = barrel;
    this.spawnTick = barrel.game.tick;
    this.relationsData.values.owner = tank;
    tank.rootParent.styleData.zIndex = barrel.game.entities.zIndex++;
    const bulletDefinition = barrel.definition.bullet;
    const scaleFactor = tank.scaleFactor;
    const statLevels = tank.cameraEntity.cameraData?.values.statLevels.values;
    this.relationsData.values.team = barrel.relationsData.values.team;
    this.relationsData.values.owner = tank;
    this.physicsData.values.sides = 1;
    this.physicsData.values.flags |= 8 /* noOwnTeamCollision */ | 256 /* canEscapeArena */;
    if (tank.positionData.values.flags & 2 /* canMoveThroughWalls */) this.positionData.values.flags |= 2 /* canMoveThroughWalls */;
    this.physicsData.values.size = barrel.physicsData.values.width / 2 * bulletDefinition.sizeRatio;
    this.styleData.values.color = tank.rootParent.styleData.values.color;
    this.styleData.values.flags |= 128 /* hasNoDmgIndicator */;
    this.healthData.values.flags = 1 /* hiddenHealthbar */;
    const bulletDamage = statLevels ? statLevels[2 /* BulletDamage */] : 0;
    const bulletPenetration = statLevels ? statLevels[3 /* BulletPenetration */] : 0;
    this.physicsData.values.absorbtionFactor = bulletDefinition.absorbtionFactor;
    this.physicsData.values.pushFactor = (7 / 3 + bulletDamage) * bulletDefinition.damage * bulletDefinition.absorbtionFactor;
    this.baseAccel = barrel.bulletAccel;
    this.baseSpeed = barrel.bulletAccel + 30 - Math.random() * bulletDefinition.scatterRate;
    this.healthData.values.health = this.healthData.values.maxHealth = (1.5 * bulletPenetration + 2) * bulletDefinition.health;
    this.damagePerTick = (7 + bulletDamage * 3) * bulletDefinition.damage;
    this.minDamageMultiplier = 0.25;
    this.maxDamageMultiplier = 1;
    this.lifeLength = bulletDefinition.lifeLength * 75;
    const { x, y } = tank.getWorldPosition();
    this.positionData.values.x = x + Math.cos(shootAngle) * barrel.physicsData.values.size - Math.sin(shootAngle) * barrel.definition.offset * scaleFactor + Math.cos(shootAngle) * (barrel.definition.distance || 0);
    this.positionData.values.y = y + Math.sin(shootAngle) * barrel.physicsData.values.size + Math.cos(shootAngle) * barrel.definition.offset * scaleFactor + Math.sin(shootAngle) * (barrel.definition.distance || 0);
    this.positionData.values.angle = shootAngle;
  }
  /** Extends LivingEntity.onKill - passes kill to the owner. */
  onKill(killedEntity, weapon) {
    this.tank?.onKill?.(killedEntity, weapon);
  }
  tick(tick) {
    super.tick(tick);
    if (tick === this.spawnTick + 1) this.addVelocity(this.movementAngle, this.baseSpeed);
    else this.maintainVelocity(this.usePosAngle ? this.positionData.values.angle : this.movementAngle, this.baseAccel);
    if (tick - this.spawnTick >= this.lifeLength) this.destroy(true);
    if ((this.relationsData.values.team?.entityState || 0) & 4 /* needsDelete */) this.relationsData.values.team = null;
  }
};

// src/Entity/Tank/Projectile/Drone.ts
var Drone = class _Drone extends Bullet {
  constructor(barrel, tank, tankDefinition, shootAngle) {
    super(barrel, tank, tankDefinition, shootAngle);
    /** Used let the drone go back to the player in time. */
    this.restCycle = true;
    /** Percent of accel applied when dying. */
    this.deathAccelFactor = 1;
    const bulletDefinition = barrel.definition.bullet;
    this.usePosAngle = true;
    this.ai = new AI(this);
    this.ai.viewRange = 900;
    this.ai.targetFilter = (targetPos) => (targetPos.x - this.tank.positionData.values.x) ** 2 + (targetPos.y - this.tank.positionData.values.y) ** 2 <= this.ai.viewRange ** 2;
    this.canControlDrones = typeof this.barrelEntity.definition.canControlDrones === "boolean" && this.barrelEntity.definition.canControlDrones;
    this.physicsData.values.sides = 3;
    if (this.physicsData.values.flags & 8 /* noOwnTeamCollision */) this.physicsData.values.flags ^= 8 /* noOwnTeamCollision */;
    this.physicsData.values.flags |= 32 /* onlySameOwnerCollision */;
    this.physicsData.values.flags ^= 256 /* canEscapeArena */;
    this.styleData.values.flags &= ~128 /* hasNoDmgIndicator */;
    if (barrel.definition.bullet.lifeLength !== -1) {
      this.lifeLength = 88 * barrel.definition.bullet.lifeLength;
    } else {
      this.lifeLength = Infinity;
    }
    this.deathAccelFactor = 1;
    this.physicsData.values.pushFactor = 4;
    this.physicsData.values.absorbtionFactor = bulletDefinition.absorbtionFactor;
    this.baseSpeed /= 3;
    barrel.droneCount += 1;
    this.ai.movementSpeed = this.ai.aimSpeed = this.baseAccel;
    this.minDamageMultiplier = 1;
    this.maxDamageMultiplier = 1;
  }
  static {
    /** The drone's radius of resting state */
    this.MAX_RESTING_RADIUS = 400 ** 2;
  }
  /** Extends LivingEntity.destroy - so that the drone count decreases for the barrel. */
  destroy(animate = true) {
    if (!animate) this.barrelEntity.droneCount -= 1;
    super.destroy(animate);
  }
  /** This allows for factory to hook in before the entity moves. */
  tickMixin(tick) {
    super.tick(tick);
  }
  tick(tick) {
    const usingAI = !this.canControlDrones || this.tank.inputs.deleted || !this.tank.inputs.attemptingShot() && !this.tank.inputs.attemptingRepel();
    const inputs = !usingAI ? this.tank.inputs : this.ai.inputs;
    if (usingAI && this.ai.state === 0 /* idle */) {
      const delta = {
        x: this.positionData.values.x - this.tank.positionData.values.x,
        y: this.positionData.values.y - this.tank.positionData.values.y
      };
      const base = this.baseAccel;
      let unitDist = (delta.x ** 2 + delta.y ** 2) / _Drone.MAX_RESTING_RADIUS;
      if (unitDist <= 1 && this.restCycle) {
        this.baseAccel /= 6;
        this.positionData.angle += 0.01 + 0.012 * unitDist;
      } else {
        const offset = Math.atan2(delta.y, delta.x) + Math.PI / 2;
        delta.x = this.tank.positionData.values.x + Math.cos(offset) * this.tank.physicsData.values.size * 1.2 - this.positionData.values.x;
        delta.y = this.tank.positionData.values.y + Math.sin(offset) * this.tank.physicsData.values.size * 1.2 - this.positionData.values.y;
        this.positionData.angle = Math.atan2(delta.y, delta.x);
        if (unitDist < 0.5) this.baseAccel /= 3;
        this.restCycle = delta.x ** 2 + delta.y ** 2 <= 4 * this.tank.physicsData.values.size ** 2;
      }
      if (!Entity.exists(this.barrelEntity)) this.destroy();
      this.tickMixin(tick);
      this.baseAccel = base;
      return;
    } else {
      this.positionData.angle = Math.atan2(inputs.mouse.y - this.positionData.values.y, inputs.mouse.x - this.positionData.values.x);
      this.restCycle = false;
    }
    if (this.canControlDrones && inputs.attemptingRepel()) {
      this.positionData.angle += Math.PI;
    }
    if (!Entity.exists(this.barrelEntity)) this.destroy();
    this.tickMixin(tick);
  }
};

// src/Entity/Tank/Projectile/NecromancerSquare.ts
var NecromancerSquare = class _NecromancerSquare extends Drone {
  constructor(barrel, tank, tankDefinition, shootAngle) {
    super(barrel, tank, tankDefinition, shootAngle);
    const bulletDefinition = barrel.definition.bullet;
    this.ai = new AI(this);
    this.ai.viewRange = 900;
    this.physicsData.values.sides = 4;
    this.styleData.values.color = tank.relationsData.values.team?.teamData?.values.teamColor || 16 /* NecromancerSquare */;
    if (this.physicsData.values.flags & 8 /* noOwnTeamCollision */) this.physicsData.values.flags ^= 8 /* noOwnTeamCollision */;
    this.physicsData.values.flags |= 32 /* onlySameOwnerCollision */;
    this.minDamageMultiplier = 1;
    this.maxDamageMultiplier = 4;
    this.physicsData.values.pushFactor = 4;
    this.physicsData.values.absorbtionFactor = bulletDefinition.absorbtionFactor;
    this.baseSpeed = 0;
  }
  /** Given a shape, it will create a necromancer square using stats from the shape */
  static fromShape(barrel, tank, tankDefinition, shape) {
    const sunchip = new _NecromancerSquare(barrel, tank, tankDefinition, shape.positionData.values.angle);
    sunchip.physicsData.values.sides = shape.physicsData.values.sides;
    sunchip.physicsData.values.size = shape.physicsData.values.size;
    sunchip.positionData.values.x = shape.positionData.values.x;
    sunchip.positionData.values.y = shape.positionData.values.y;
    sunchip.positionData.values.angle = shape.positionData.values.angle;
    const shapeDamagePerTick = shape["damagePerTick"];
    sunchip.damagePerTick *= shapeDamagePerTick / 2;
    sunchip.healthData.values.maxHealth = sunchip.healthData.values.health *= shapeDamagePerTick / 2;
    sunchip.scoreReward = shape.scoreReward;
    return sunchip;
  }
};

// src/Const/DevTankDefinitions.ts
var DevTankDefinitions = [
  {
    id: -1 /* Developer */,
    name: "Developer",
    upgradeMessage: "Use your right mouse button to teleport to where your mouse is",
    // upgrades dont have any affect
    upgrades: [-2 /* UsainBolt */, -3 /* BigBoi */, -4 /* Bouncy */, -5 /* Master */, -6 /* Musketeer */, -7 /* Squirrel */, -8 /* Shotgun */, -9 /* Flamethrower */, -10 /* Builder */, -11 /* Goodbye */, -12 /* Spectator */, -13 /* TheCroc */, -14 /* Railgun */, -15 /* Commander */],
    barrels: [
      {
        angle: 0,
        delay: 0,
        size: 85,
        offset: 0,
        recoil: 2,
        addon: null,
        bullet: {
          type: "bullet",
          speed: 0.5,
          damage: 0.5,
          health: 0.45,
          scatterRate: 0.01,
          lifeLength: 0.3,
          absorbtionFactor: 1,
          sizeRatio: 1
        },
        reload: 0.6,
        width: 50,
        isTrapezoid: true,
        trapezoidDirection: Math.PI
      }
    ],
    levelRequirement: 45,
    fieldFactor: 0.75,
    speed: 1.5,
    absorbtionFactor: 1,
    flags: {
      invisibility: false,
      zoomAbility: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0,
    invisibilityRate: 0,
    preAddon: "spike",
    postAddon: null,
    maxHealth: 50,
    borderWidth: 15,
    sides: 1,
    stats: [
      {
        name: "Movement Speed",
        max: 9
      },
      {
        name: "Reload",
        max: 9
      },
      {
        name: "Bullet Damage",
        max: 9
      },
      {
        name: "Bullet Penetration",
        max: 9
      },
      {
        name: "Bullet Speed",
        max: 9
      },
      {
        name: "Body Damage",
        max: 9
      },
      {
        name: "Max Health",
        max: 9
      },
      {
        name: "Health Regen",
        max: 9
      }
    ]
  },
  {
    id: -2 /* UsainBolt */,
    name: "Usain Bolt",
    upgradeMessage: "Use your right mouse button to look further in the direction you're facing",
    // upgrades dont have any affect
    upgrades: [-1 /* Developer */],
    barrels: [
      {
        angle: Math.PI,
        delay: 0,
        size: 65,
        offset: 0,
        recoil: 9,
        addon: null,
        bullet: {
          type: "bullet",
          speed: 0.1,
          damage: 1,
          health: 1,
          scatterRate: 0.1,
          lifeLength: 0.5,
          absorbtionFactor: 1,
          sizeRatio: 1
        },
        reload: 0.2,
        width: 50,
        isTrapezoid: true,
        trapezoidDirection: Math.PI
      },
      {
        // Sniper Barrel (basically)
        angle: 0,
        delay: 0,
        size: 110,
        offset: 0,
        recoil: 0.2,
        addon: null,
        bullet: {
          type: "bullet",
          speed: 1.5,
          damage: 1.5,
          health: 1,
          scatterRate: 3,
          lifeLength: 1,
          absorbtionFactor: 1,
          sizeRatio: 1
        },
        reload: 1.5,
        width: 42,
        isTrapezoid: false,
        trapezoidDirection: 0
      }
    ],
    levelRequirement: 45,
    fieldFactor: 0.9,
    speed: 1.2,
    absorbtionFactor: 1,
    flags: {
      invisibility: false,
      zoomAbility: true,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0,
    invisibilityRate: 0,
    preAddon: null,
    postAddon: null,
    maxHealth: 50,
    borderWidth: 15,
    sides: 1,
    stats: [
      {
        name: "Movement Speed",
        max: 15
      },
      {
        name: "Reload",
        max: 0
      },
      {
        name: "Bullet Damage",
        max: 0
      },
      {
        name: "Bullet Penetration",
        max: 0
      },
      {
        name: "Bullet Speed",
        max: 0
      },
      {
        name: "Body Damage",
        max: 0
      },
      {
        name: "Max Health",
        max: 0
      },
      {
        name: "Health Regen",
        max: 0
      }
    ]
  },
  {
    id: -3 /* BigBoi */,
    name: "Big Boi",
    upgradeMessage: "",
    upgrades: [],
    barrels: [
      {
        angle: 0,
        delay: 0,
        size: 95,
        offset: 0,
        recoil: 20,
        addon: null,
        bullet: {
          type: "bullet",
          speed: 0.7,
          damage: 5,
          health: 4,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1,
          sizeRatio: 1
        },
        reload: 1,
        width: 200,
        isTrapezoid: false,
        trapezoidDirection: 0
      }
    ],
    levelRequirement: 45,
    fieldFactor: 1,
    speed: 1,
    absorbtionFactor: 1,
    flags: {
      invisibility: false,
      zoomAbility: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0,
    invisibilityRate: 0,
    preAddon: null,
    postAddon: null,
    maxHealth: 50,
    borderWidth: 15,
    sides: 1,
    stats: [
      {
        name: "Movement Speed",
        max: 0
      },
      {
        name: "Reload",
        max: 0
      },
      {
        name: "Bullet Damage",
        max: 10
      },
      {
        name: "Bullet Penetration",
        max: 10
      },
      {
        name: "Bullet Speed",
        max: 0
      },
      {
        name: "Body Damage",
        max: 0
      },
      {
        name: "Max Health",
        max: 0
      },
      {
        name: "Health Regen",
        max: 0
      }
    ]
  },
  {
    id: -4 /* Bouncy */,
    name: "Bouncy",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      devOnly: false
    },
    visibilityRateShooting: 0,
    visibilityRateMoving: 0,
    invisibilityRate: 0,
    fieldFactor: 0.7,
    absorbtionFactor: 1,
    speed: 2,
    maxHealth: 100,
    preAddon: null,
    postAddon: null,
    sides: 7,
    borderWidth: 15,
    barrels: [
      {
        angle: PI2 / 7 * 0,
        offset: 0,
        size: 100,
        width: 60,
        delay: 0,
        reload: 0.2,
        recoil: 0,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: "trapLauncher",
        bullet: {
          type: "trap",
          sizeRatio: 1,
          health: 1,
          lifeLength: 0.9,
          damage: 16,
          speed: 0,
          scatterRate: 0.5,
          absorbtionFactor: 1
        }
      },
      {
        angle: PI2 / 7 * 1,
        offset: 0,
        size: 100,
        width: 60,
        delay: 0,
        reload: 0.2,
        recoil: 0,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: "trapLauncher",
        bullet: {
          type: "trap",
          sizeRatio: 1,
          health: 1,
          lifeLength: 0.9,
          damage: 20,
          speed: 0,
          scatterRate: 0.5,
          absorbtionFactor: 1
        }
      },
      {
        angle: PI2 / 7 * 2,
        offset: 0,
        size: 100,
        width: 60,
        delay: 0,
        reload: 0.2,
        recoil: 0,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: "trapLauncher",
        bullet: {
          type: "trap",
          sizeRatio: 1,
          health: 1,
          lifeLength: 0.9,
          damage: 20,
          speed: 0,
          scatterRate: 0.5,
          absorbtionFactor: 1
        }
      },
      {
        angle: PI2 / 7 * 3,
        offset: 0,
        size: 100,
        width: 60,
        delay: 0,
        reload: 0.2,
        recoil: 0,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: "trapLauncher",
        bullet: {
          type: "trap",
          sizeRatio: 1,
          health: 1,
          lifeLength: 0.9,
          damage: 20,
          speed: 0,
          scatterRate: 0.5,
          absorbtionFactor: 1
        }
      },
      {
        angle: PI2 / 7 * 4,
        offset: 0,
        size: 100,
        width: 60,
        delay: 0,
        reload: 0.2,
        recoil: 0,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: "trapLauncher",
        bullet: {
          type: "trap",
          sizeRatio: 1,
          health: 1,
          lifeLength: 0.9,
          damage: 20,
          speed: 0,
          scatterRate: 0.5,
          absorbtionFactor: 1
        }
      },
      {
        angle: PI2 / 7 * 5,
        offset: 0,
        size: 100,
        width: 60,
        delay: 0,
        reload: 0.2,
        recoil: 0,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: "trapLauncher",
        bullet: {
          type: "trap",
          sizeRatio: 1,
          health: 1,
          lifeLength: 0.9,
          damage: 20,
          speed: 0,
          scatterRate: 0.5,
          absorbtionFactor: 1
        }
      },
      {
        angle: PI2 / 7 * 6,
        offset: 0,
        size: 100,
        width: 60,
        delay: 0,
        reload: 0.2,
        recoil: 0,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: "trapLauncher",
        bullet: {
          type: "trap",
          sizeRatio: 1,
          health: 1,
          lifeLength: 0.9,
          damage: 20,
          speed: 0,
          scatterRate: 0.5,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "have fun",
        max: 5
      },
      {
        name: "Reload",
        max: 0
      },
      {
        name: "Bullet Damage",
        max: 0
      },
      {
        name: "Bullet Penetration",
        max: 0
      },
      {
        name: "Bullet Speed",
        max: 0
      },
      {
        name: "Body Damage",
        max: 0
      },
      {
        name: "Max Health",
        max: 0
      },
      {
        name: "Health Regen",
        max: 0
      }
    ]
  },
  {
    id: -5 /* Master */,
    name: "Master",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.9,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 65,
        width: 42,
        delay: 0,
        reload: 3,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 4,
        canControlDrones: true,
        bullet: {
          type: "minion",
          sizeRatio: 1,
          health: 4,
          damage: 0.7,
          speed: 0.56,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: PI2 / 3,
        offset: 0,
        size: 65,
        width: 42,
        delay: 0,
        reload: 3,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 4,
        canControlDrones: true,
        bullet: {
          type: "minion",
          sizeRatio: 1,
          health: 4,
          damage: 0.7,
          speed: 0.56,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: Math.PI * 4 / 3,
        offset: 0,
        size: 65,
        width: 42,
        delay: 0,
        reload: 3,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 4,
        canControlDrones: true,
        bullet: {
          type: "minion",
          sizeRatio: 1,
          health: 4,
          damage: 0.7,
          speed: 0.56,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Drone Damage",
        max: 7
      },
      {
        name: "Drone Health",
        max: 7
      },
      {
        name: "Drone Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: -6 /* Musketeer */,
    name: "Musketeer",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.9,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: "autorocket",
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: -21,
        size: 70,
        width: 28,
        delay: 0,
        reload: 0.75,
        recoil: 0.25,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 0.5,
          damage: 0.25,
          speed: 1.5,
          scatterRate: 0.3,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 21,
        size: 70,
        width: 28,
        delay: 0,
        reload: 0.75,
        recoil: 0.25,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 0.5,
          damage: 0.25,
          speed: 1.5,
          scatterRate: 0.3,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 0,
        size: 110,
        width: 42,
        delay: 0,
        reload: 1.5,
        recoil: 2,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 0.9,
          damage: 0.9,
          speed: 1.5,
          scatterRate: 0.3,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: -7 /* Squirrel */,
    name: "Squirrel",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: true,
      zoomAbility: false,
      devOnly: false
    },
    visibilityRateShooting: 0.4,
    visibilityRateMoving: 0.24,
    invisibilityRate: 0.2,
    fieldFactor: 0.9,
    absorbtionFactor: 0,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: "spiesk",
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: Math.PI,
        offset: 0,
        size: 80,
        width: 50,
        delay: 0,
        reload: 0.2,
        recoil: 0.6,
        isTrapezoid: true,
        trapezoidDirection: Math.PI,
        addon: null,
        droneCount: 4294967295,
        canControlDrones: false,
        bullet: {
          type: "swarm",
          sizeRatio: 0.5,
          health: 1,
          damage: 0.15,
          speed: 1,
          scatterRate: 1,
          lifeLength: 0.5,
          absorbtionFactor: 1
        }
      },
      {
        angle: Math.PI * (1 / 9),
        offset: 35,
        size: 180,
        width: 36,
        delay: Infinity,
        // no shoot
        reload: 1,
        recoil: 0.25,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 1,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: Math.PI * (-1 / 9),
        offset: -35,
        size: 180,
        width: 36,
        delay: Infinity,
        // no shoot 
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 1,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: Math.PI / 4,
        offset: -204,
        size: 65,
        width: 70,
        delay: 0,
        reload: 1,
        recoil: 0,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 2,
          health: 5,
          damage: 1,
          speed: 1,
          scatterRate: 1,
          lifeLength: 0.05,
          absorbtionFactor: 0
        }
      },
      {
        angle: -Math.PI / 4,
        offset: 204,
        size: 65,
        width: 70,
        delay: 0.5,
        reload: 1,
        recoil: 0,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 2,
          health: 5,
          damage: 1,
          speed: 1,
          scatterRate: 1,
          lifeLength: 0.05,
          absorbtionFactor: 0
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Range",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: -8 /* Shotgun */,
    name: "Shotgun",
    upgradeMessage: "",
    upgrades: [],
    barrels: [
      {
        angle: 0,
        delay: 0,
        size: 140,
        offset: 0,
        recoil: 2,
        addon: null,
        bullet: {
          type: "bullet",
          speed: 1,
          damage: 0.2,
          health: 5,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 0.05,
          sizeRatio: 0.5
        },
        reload: 3,
        width: 50,
        isTrapezoid: true,
        trapezoidDirection: 0
      },
      {
        angle: 0,
        delay: 0,
        size: 140,
        offset: 0,
        recoil: 2,
        addon: null,
        bullet: {
          type: "bullet",
          speed: 1,
          damage: 0.2,
          health: 5,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 0.05,
          sizeRatio: 0.5
        },
        reload: 3,
        width: 50,
        isTrapezoid: true,
        trapezoidDirection: 0
      },
      {
        angle: 0,
        delay: 0,
        size: 140,
        offset: 0,
        recoil: 2,
        addon: null,
        bullet: {
          type: "bullet",
          speed: 1,
          damage: 0.2,
          health: 5,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 0.05,
          sizeRatio: 0.5
        },
        reload: 3,
        width: 50,
        isTrapezoid: true,
        trapezoidDirection: 0
      },
      {
        angle: 0,
        delay: 0,
        size: 140,
        offset: 0,
        recoil: 2,
        addon: null,
        bullet: {
          type: "bullet",
          speed: 1,
          damage: 0.2,
          health: 5,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 0.05,
          sizeRatio: 0.5
        },
        reload: 3,
        width: 50,
        isTrapezoid: true,
        trapezoidDirection: 0
      },
      {
        angle: 0,
        delay: 0,
        size: 140,
        offset: 0,
        recoil: 2,
        addon: null,
        bullet: {
          type: "bullet",
          speed: 1,
          damage: 0.2,
          health: 5,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 0.05,
          sizeRatio: 0.5
        },
        reload: 3,
        width: 50,
        isTrapezoid: true,
        trapezoidDirection: 0
      },
      {
        angle: 0,
        delay: 0,
        size: 120,
        offset: 0,
        recoil: 2,
        addon: null,
        bullet: {
          type: "bullet",
          speed: 1,
          damage: 0.2,
          health: 5,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 0.05,
          sizeRatio: 0.5
        },
        reload: 3,
        width: 50,
        isTrapezoid: true,
        trapezoidDirection: 0
      },
      {
        angle: 0,
        delay: 0,
        size: 100,
        offset: 0,
        recoil: 2,
        addon: null,
        bullet: {
          type: "bullet",
          speed: 1,
          damage: 0.2,
          health: 5,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 0.05,
          sizeRatio: 0.5
        },
        reload: 3,
        width: 50,
        isTrapezoid: true,
        trapezoidDirection: 0
      },
      {
        angle: 0,
        delay: 0,
        size: 80,
        offset: 0,
        recoil: 2,
        addon: null,
        bullet: {
          type: "bullet",
          speed: 1,
          damage: 0.2,
          health: 5,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 0.05,
          sizeRatio: 0.5
        },
        reload: 3,
        width: 50,
        isTrapezoid: true,
        trapezoidDirection: 0
      },
      {
        angle: 0,
        delay: 0,
        size: 80,
        offset: 0,
        recoil: 2,
        addon: null,
        bullet: {
          type: "bullet",
          speed: 1,
          damage: 0.2,
          health: 5,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 0.05,
          sizeRatio: 0.5
        },
        reload: 3,
        width: 50,
        isTrapezoid: true,
        trapezoidDirection: 0
      }
    ],
    levelRequirement: 45,
    fieldFactor: 1.1,
    speed: 1,
    absorbtionFactor: 1,
    flags: {
      invisibility: false,
      zoomAbility: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    preAddon: null,
    postAddon: null,
    maxHealth: 50,
    borderWidth: 15,
    sides: 1,
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 0
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: -9 /* Flamethrower */,
    name: "Flame Thrower",
    upgradeMessage: "",
    levelRequirement: 30,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 110,
        width: 40,
        delay: 0,
        reload: 0.8,
        recoil: 0.5,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "flame",
          sizeRatio: 1,
          health: 200,
          damage: 0.2,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 0,
        size: 75,
        width: 24,
        delay: 0,
        reload: 0.25,
        recoil: 0.25,
        isTrapezoid: true,
        trapezoidDirection: Math.PI,
        addon: null,
        bullet: {
          type: "flame",
          sizeRatio: 1,
          health: 200,
          damage: 0.2,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Flame Damage",
        max: 7
      },
      {
        name: "Flame Penetration",
        max: 0
      },
      {
        name: "Flame Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: -10 /* Builder */,
    name: "Builder",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: true,
      zoomAbility: false,
      devOnly: true
    },
    visibilityRateShooting: 0.09,
    visibilityRateMoving: 0,
    invisibilityRate: 0.06,
    fieldFactor: 0.7,
    absorbtionFactor: 0,
    speed: 1.7,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 5,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 80,
        width: 50,
        delay: 0,
        reload: 0.5,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "wall",
          sizeRatio: 0,
          health: 0,
          damage: 0,
          speed: 0,
          scatterRate: 1,
          lifeLength: 0,
          absorbtionFactor: 0
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 0
      },
      {
        name: "Reload",
        max: 0
      },
      {
        name: "Drone Damage",
        max: 0
      },
      {
        name: "Drone Health",
        max: 0
      },
      {
        name: "Drone Speed",
        max: 0
      },
      {
        name: "Body Damage",
        max: 0
      },
      {
        name: "Max Health",
        max: 0
      },
      {
        name: "Health Regen",
        max: 0
      }
    ]
  },
  {
    id: -11 /* Goodbye */,
    name: "Goodbye",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      devOnly: true
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      // 7 ac bullets gg
      { angle: -0.15, offset: 0, size: 75, width: 42, delay: 0, reload: 1, recoil: 0.1, isTrapezoid: false, trapezoidDirection: 0, addon: null, bullet: { type: "bullet", sizeRatio: 1, health: 300, damage: 7, speed: 2, scatterRate: 1, lifeLength: 1, absorbtionFactor: 1 } },
      { angle: 0.15, offset: 0, size: 75, width: 42, delay: 0, reload: 1, recoil: 0.1, isTrapezoid: false, trapezoidDirection: 0, addon: null, bullet: { type: "bullet", sizeRatio: 1, health: 300, damage: 7, speed: 2, scatterRate: 1, lifeLength: 1, absorbtionFactor: 1 } },
      { angle: -0.1, offset: 0, size: 75, width: 42, delay: 0, reload: 1, recoil: 0.1, isTrapezoid: false, trapezoidDirection: 0, addon: null, bullet: { type: "bullet", sizeRatio: 1, health: 300, damage: 7, speed: 2, scatterRate: 1, lifeLength: 1, absorbtionFactor: 1 } },
      { angle: 0.1, offset: 0, size: 75, width: 42, delay: 0, reload: 1, recoil: 0.1, isTrapezoid: false, trapezoidDirection: 0, addon: null, bullet: { type: "bullet", sizeRatio: 1, health: 300, damage: 7, speed: 2, scatterRate: 1, lifeLength: 1, absorbtionFactor: 1 } },
      { angle: -0.05, offset: 0, size: 75, width: 42, delay: 0, reload: 1, recoil: 0.1, isTrapezoid: false, trapezoidDirection: 0, addon: null, bullet: { type: "bullet", sizeRatio: 1, health: 300, damage: 7, speed: 2, scatterRate: 1, lifeLength: 1, absorbtionFactor: 1 } },
      { angle: 0.05, offset: 0, size: 75, width: 42, delay: 0, reload: 1, recoil: 0.1, isTrapezoid: false, trapezoidDirection: 0, addon: null, bullet: { type: "bullet", sizeRatio: 1, health: 300, damage: 7, speed: 2, scatterRate: 1, lifeLength: 1, absorbtionFactor: 1 } },
      { angle: 0, offset: 0, size: 75, width: 42, delay: 0, reload: 1, recoil: 0.1, isTrapezoid: false, trapezoidDirection: 0, addon: null, bullet: { type: "bullet", sizeRatio: 1, health: 300, damage: 7, speed: 2, scatterRate: 1, lifeLength: 1, absorbtionFactor: 1 } }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: -12 /* Spectator */,
    name: "Spectator",
    upgradeMessage: "",
    levelRequirement: 0,
    upgrades: [],
    flags: {
      invisibility: true,
      zoomAbility: false,
      devOnly: true
    },
    visibilityRateShooting: 0,
    visibilityRateMoving: 0,
    invisibilityRate: 1,
    fieldFactor: 0.3,
    absorbtionFactor: 0,
    speed: 3,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 0,
    borderWidth: 15,
    barrels: [],
    stats: [
      {
        name: "Movement Speed",
        max: 0
      },
      {
        name: "Reload",
        max: 0
      },
      {
        name: "Bullet Damage",
        max: 0
      },
      {
        name: "Bullet Penetration",
        max: 0
      },
      {
        name: "Bullet Speed",
        max: 0
      },
      {
        name: "Body Damage",
        max: 0
      },
      {
        name: "Max Health",
        max: 0
      },
      {
        name: "Health Regen",
        max: 0
      }
    ]
  },
  {
    id: -13 /* TheCroc */,
    name: "The Croc",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.9,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: "pronounced",
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0,
        reload: 0.7,
        recoil: 0.8,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "croc",
          sizeRatio: 1,
          health: 1,
          damage: 1,
          speed: 0.8,
          scatterRate: 0,
          lifeLength: 1.3,
          absorbtionFactor: 0.1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: -14 /* Railgun */,
    name: "Railgun",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.8,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: "pronounced",
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 130,
        width: 42,
        delay: Infinity,
        reload: 1.75,
        recoil: 5,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1.25,
          health: 1.5,
          damage: 1.8,
          speed: 3,
          scatterRate: 1,
          lifeLength: 1.5,
          absorbtionFactor: 0.7
        }
      },
      {
        angle: 0,
        offset: 0,
        size: 110,
        width: 42,
        delay: Infinity,
        reload: 1.75,
        recoil: 5,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1.25,
          health: 1.5,
          damage: 1.8,
          speed: 3,
          scatterRate: 1,
          lifeLength: 1.5,
          absorbtionFactor: 0.7
        }
      },
      {
        angle: 0,
        offset: 0,
        size: 90,
        width: 42,
        delay: 0,
        reload: 1.75,
        recoil: 5,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1.25,
          health: 1.5,
          damage: 1.8,
          speed: 3,
          scatterRate: 1,
          lifeLength: 1.5,
          absorbtionFactor: 0.7
        }
      },
      {
        angle: PI2 - Math.PI * (1 / 36),
        offset: -20,
        size: 150,
        width: 21,
        delay: Infinity,
        reload: 1,
        recoil: 0.75,
        isTrapezoid: true,
        trapezoidDirection: Math.PI,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 0.9,
          damage: 0.65,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: Math.PI * (1 / 36),
        offset: 20,
        size: 150,
        width: 21,
        delay: Infinity,
        reload: 1,
        recoil: 0.75,
        isTrapezoid: true,
        trapezoidDirection: Math.PI,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 0.9,
          damage: 0.65,
          speed: 1,
          lifeLength: 1,
          scatterRate: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        "max": 7
      },
      {
        name: "Reload",
        "max": 7
      },
      {
        name: "Bullet Damage",
        "max": 7
      },
      {
        name: "Bullet Penetration",
        "max": 7
      },
      {
        name: "Bullet Speed",
        "max": 7
      },
      {
        name: "Body Damage",
        "max": 7
      },
      {
        name: "Max Health",
        "max": 7
      },
      {
        name: "Health Regen",
        "max": 7
      }
    ]
  },
  {
    id: -15 /* Commander */,
    name: "Commander",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.9,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: PI2 / 6 * 1,
        offset: 0,
        size: 70,
        width: 42,
        delay: 0,
        reload: 6,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: true,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.8,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: PI2 / 6 * 3,
        offset: 0,
        size: 70,
        width: 42,
        delay: 0,
        reload: 6,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: true,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.8,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: PI2 / 6 * 5,
        offset: 0,
        size: 70,
        width: 42,
        delay: 0,
        reload: 6,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: true,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.8,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: PI2 / 6 * 2,
        offset: 0,
        size: 70,
        width: 42,
        delay: 0,
        reload: 6,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: true,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.8,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: PI2 / 6 * 4,
        offset: 0,
        size: 70,
        width: 42,
        delay: 0,
        reload: 6,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: true,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.8,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: PI2 / 6 * 6,
        offset: 0,
        size: 70,
        width: 42,
        delay: 0,
        reload: 6,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: true,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.8,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        "max": 7
      },
      {
        name: "Reload",
        "max": 7
      },
      {
        name: "Drone Damage",
        "max": 7
      },
      {
        name: "Drone Health",
        "max": 7
      },
      {
        name: "Drone Speed",
        "max": 7
      },
      {
        name: "Body Damage",
        "max": 7
      },
      {
        name: "Max Health",
        "max": 7
      },
      {
        name: "Health Regen",
        "max": 7
      }
    ]
  }
];
var DevTankDefinitions_default = DevTankDefinitions;

// src/Entity/Tank/Projectile/Trap.ts
var Trap = class extends Bullet {
  constructor(barrel, tank, tankDefinition, shootAngle) {
    super(barrel, tank, tankDefinition, shootAngle);
    /** Number of ticks before the trap cant collide with its own team. */
    this.collisionEnd = 0;
    const bulletDefinition = barrel.definition.bullet;
    this.baseSpeed = barrel.bulletAccel / 2 + 30 - Math.random() * barrel.definition.bullet.scatterRate;
    this.baseAccel = 0;
    this.physicsData.values.sides = 3;
    if (this.physicsData.values.flags & 8 /* noOwnTeamCollision */) this.physicsData.values.flags ^= 8 /* noOwnTeamCollision */;
    this.physicsData.values.flags |= 32 /* onlySameOwnerCollision */;
    this.styleData.values.flags |= 16 /* isStar */ | 32 /* isCachable */;
    this.styleData.values.flags &= ~128 /* hasNoDmgIndicator */;
    this.collisionEnd = this.lifeLength >> 3;
    this.lifeLength = 600 * barrel.definition.bullet.lifeLength >> 3;
    if (tankDefinition && tankDefinition.id === -4 /* Bouncy */) this.collisionEnd = this.lifeLength - 1;
    this.positionData.values.angle = Math.random() * PI2;
  }
  tick(tick) {
    super.tick(tick);
    if (tick - this.spawnTick === this.collisionEnd) {
      if (this.physicsData.values.flags & 32 /* onlySameOwnerCollision */) this.physicsData.flags ^= 32 /* onlySameOwnerCollision */;
      this.physicsData.values.flags |= 8 /* noOwnTeamCollision */;
    }
  }
};

// src/Entity/Tank/Projectile/Rocket.ts
var RocketBarrelDefinition = {
  angle: Math.PI,
  offset: 0,
  size: 70,
  width: 36,
  delay: 0,
  reload: 0.15,
  recoil: 3.3,
  isTrapezoid: true,
  trapezoidDirection: 0,
  addon: null,
  bullet: {
    type: "bullet",
    health: 0.3,
    damage: 3 / 5,
    speed: 1.5,
    scatterRate: 5,
    lifeLength: 0.1,
    sizeRatio: 1,
    absorbtionFactor: 1
  }
};
var Rocket = class extends Bullet {
  constructor(barrel, tank, tankDefinition, shootAngle) {
    super(barrel, tank, tankDefinition, shootAngle);
    /** The reload time of the rocket's barrel. */
    this.reloadTime = 1;
    /** The inputs for when to shoot or not. (Rocket) */
    this.inputs = new Inputs();
    this.scaleFactor = this.physicsData.values.size / 50;
    this.cameraEntity = tank.cameraEntity;
    const rocketBarrel = new Barrel(this, RocketBarrelDefinition);
    const rocketScale = rocketBarrel.scale.bind(rocketBarrel);
    rocketBarrel.scale = (value) => {
      rocketScale(value);
      if (!this.deletionAnimation) rocketBarrel.physicsData.width = rocketBarrel.definition.width;
    };
    rocketBarrel.styleData.values.color = this.styleData.values.color;
    this.rocketBarrel = rocketBarrel;
    this.scale(1);
  }
  tick(tick) {
    this.reloadTime = this.tank.reloadTime;
    super.tick(tick);
    if (this.deletionAnimation) return;
    if (tick - this.spawnTick >= this.tank.reloadTime) this.inputs.flags |= 1 /* leftclick */;
  }
};

// src/Entity/Tank/Projectile/Skimmer.ts
var SkimmerBarrelDefinition = {
  angle: 0,
  offset: 0,
  size: 70,
  width: 42,
  delay: 0,
  reload: 0.35,
  recoil: 0,
  isTrapezoid: false,
  trapezoidDirection: 0,
  addon: null,
  bullet: {
    type: "bullet",
    health: 0.3,
    damage: 3 / 5,
    speed: 1.1,
    scatterRate: 1,
    lifeLength: 0.25,
    sizeRatio: 1,
    absorbtionFactor: 1
  }
};
var Skimmer = class _Skimmer extends Bullet {
  constructor(barrel, tank, tankDefinition, shootAngle, direction) {
    super(barrel, tank, tankDefinition, shootAngle);
    /** The reload time of the skimmer's barrel. */
    this.reloadTime = 15;
    /** The direction the bullet will rotating in. */
    this.rotationPerTick = _Skimmer.BASE_ROTATION;
    this.scaleFactor = this.physicsData.values.size / 50;
    this.rotationPerTick = direction;
    this.cameraEntity = tank.cameraEntity;
    const skimmerBarrels = this.skimmerBarrels = [];
    const s1 = new Barrel(this, SkimmerBarrelDefinition);
    const s1Scale = s1.scale.bind(s1);
    s1.scale = (value) => {
      s1Scale(value);
      if (!this.deletionAnimation) s1.physicsData.width = s1.definition.width;
    };
    const s2Definition = { ...SkimmerBarrelDefinition };
    s2Definition.angle += Math.PI;
    const s2 = new Barrel(this, s2Definition);
    const s2Scale = s2.scale.bind(s2);
    s2.scale = (value) => {
      s2Scale(value);
      if (!this.deletionAnimation) s2.physicsData.width = s2.definition.width;
    };
    s1.styleData.values.color = this.styleData.values.color;
    s2.styleData.values.color = this.styleData.values.color;
    skimmerBarrels.push(s1, s2);
    this.inputs = new Inputs();
    this.inputs.flags |= 1 /* leftclick */;
    this.scale(1);
  }
  static {
    /** Default speed the skimmer spins */
    this.BASE_ROTATION = 0.1;
  }
  get sizeFactor() {
    return this.physicsData.values.size / 50;
  }
  tick(tick) {
    this.reloadTime = this.tank.reloadTime;
    this.positionData.angle += this.rotationPerTick;
    super.tick(tick);
    if (this.deletionAnimation) return;
  }
};

// src/Entity/Tank/Projectile/Minion.ts
var MinionBarrelDefinition = {
  angle: 0,
  offset: 0,
  size: 85,
  width: 50.4,
  delay: 0,
  reload: 1,
  recoil: 1,
  isTrapezoid: false,
  trapezoidDirection: 0,
  addon: null,
  bullet: {
    type: "bullet",
    health: 0.4,
    damage: 0.4,
    speed: 0.8,
    scatterRate: 1,
    lifeLength: 1,
    sizeRatio: 1,
    absorbtionFactor: 1
  }
};
var Minion = class _Minion extends Drone {
  constructor(barrel, tank, tankDefinition, shootAngle) {
    super(barrel, tank, tankDefinition, shootAngle);
    /** The reload time of the minion's barrel. */
    this.reloadTime = 1;
    /** The inputs for when to shoot or not. */
    this.inputs = new Inputs();
    const bulletDefinition = barrel.definition.bullet;
    this.inputs = this.ai.inputs;
    this.ai.viewRange = 900;
    this.usePosAngle = false;
    this.physicsData.values.sides = 1;
    this.physicsData.values.size *= 1.2;
    this.scaleFactor = this.physicsData.values.size / 50;
    if (this.physicsData.values.flags & 8 /* noOwnTeamCollision */) this.physicsData.values.flags ^= 8 /* noOwnTeamCollision */;
    if (this.physicsData.values.flags & 256 /* canEscapeArena */) this.physicsData.values.flags ^= 256 /* canEscapeArena */;
    this.physicsData.values.flags |= 32 /* onlySameOwnerCollision */;
    this.cameraEntity = tank.cameraEntity;
    this.minionBarrel = new Barrel(this, MinionBarrelDefinition);
    this.ai.movementSpeed = this.ai.aimSpeed = this.baseAccel;
    this.arenaMobID = "factoryDrone";
  }
  static {
    /** Size of the focus the minions orbit. */
    this.FOCUS_RADIUS = 800 ** 2;
  }
  /** This allows for factory to hook in before the entity moves. */
  tickMixin(tick) {
    this.reloadTime = this.tank.reloadTime;
    const usingAI = !this.canControlDrones || !this.tank.inputs.attemptingShot() && !this.tank.inputs.attemptingRepel();
    const inputs = !usingAI ? this.tank.inputs : this.ai.inputs;
    if (usingAI && this.ai.state === 0 /* idle */) {
      this.movementAngle = this.positionData.values.angle;
    } else {
      this.inputs.flags |= 1 /* leftclick */;
      const dist = inputs.mouse.distanceToSQ(this.positionData.values);
      if (dist < _Minion.FOCUS_RADIUS / 7) {
        this.movementAngle = this.positionData.values.angle + Math.PI;
      } else if (dist < _Minion.FOCUS_RADIUS) {
        this.movementAngle = this.positionData.values.angle + Math.PI / 2;
      } else this.movementAngle = this.positionData.values.angle;
    }
    super.tickMixin(tick);
  }
};

// src/Entity/Tank/Projectile/Flame.ts
var Flame = class extends Bullet {
  constructor(barrel, tank, tankDefinition, shootAngle) {
    super(barrel, tank, tankDefinition, shootAngle);
    this.baseSpeed *= 2;
    this.baseAccel = 0;
    this.damageReduction = 1;
    this.physicsData.values.sides = 4;
    this.physicsData.values.absorbtionFactor = this.physicsData.values.pushFactor = 0;
    this.lifeLength = 25 * barrel.definition.bullet.lifeLength;
  }
  destroy(animate) {
    super.destroy(false);
  }
  tick(tick) {
    super.tick(tick);
    this.damageReduction += 1 / 25;
    this.styleData.opacity -= 1 / 25;
  }
};

// src/Entity/Misc/MazeWall.ts
var MazeWall = class _MazeWall extends ObjectEntity {
  static newFromBounds(arena, minX, minY, maxX, maxY) {
    if (minX > maxX) [minX, maxX] = [maxX, minX];
    if (minY > maxY) [minY, maxY] = [maxY, minY];
    const width = maxX - minX;
    const height = maxY - minY;
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;
    return new _MazeWall(arena, centerX, centerY, width, height);
  }
  constructor(arena, x, y, width, height) {
    super(arena.game);
    this.setGlobalEntity();
    this.positionData.values.x = x;
    this.positionData.values.y = y;
    this.physicsData.values.width = height;
    this.physicsData.values.size = width;
    this.physicsData.values.sides = 2;
    this.physicsData.values.flags |= 16 /* isSolidWall */;
    this.physicsData.values.pushFactor = 2;
    this.physicsData.values.absorbtionFactor = 0;
    this.relationsData.values.team = arena;
    this.styleData.values.borderWidth = 10;
    this.styleData.values.color = 14 /* Box */;
  }
  tick(tick) {
  }
  // No need to tick walls
  applyPhysics() {
  }
  // These never move, so no need to do this either
};

// src/Entity/Tank/Projectile/CrocSkimmer.ts
var CrocSkimmerBarrelDefinition = {
  angle: Math.PI / 2,
  offset: 0,
  size: 70,
  width: 42,
  delay: 0,
  reload: 0.5,
  recoil: 0,
  isTrapezoid: false,
  trapezoidDirection: 0,
  addon: null,
  bullet: {
    type: "bullet",
    health: 0.3,
    damage: 3 / 5,
    speed: 0.2,
    scatterRate: 1,
    lifeLength: 0.25,
    sizeRatio: 1,
    absorbtionFactor: 1
  }
};
var CrocSkimmer = class extends Bullet {
  constructor(barrel, tank, tankDefinition, shootAngle) {
    super(barrel, tank, tankDefinition, shootAngle);
    /** The reload time of the skimmer's barrel. */
    this.reloadTime = 15;
    this.cameraEntity = tank.cameraEntity;
    const skimmerBarrels = this.skimmerBarrels = [];
    const s1 = new Barrel(this, { ...CrocSkimmerBarrelDefinition });
    const s2Definition = { ...CrocSkimmerBarrelDefinition };
    s2Definition.angle += Math.PI;
    const s2 = new Barrel(this, s2Definition);
    s1.styleData.values.color = this.styleData.values.color;
    s2.styleData.values.color = this.styleData.values.color;
    skimmerBarrels.push(s1, s2);
    this.inputs = new Inputs();
    this.inputs.flags |= 1 /* leftclick */;
  }
  get sizeFactor() {
    return this.physicsData.values.size / 50;
  }
  tick(tick) {
    this.reloadTime = this.tank.reloadTime;
    super.tick(tick);
    if (this.deletionAnimation) return;
  }
};

// src/Entity/Tank/BarrelAddons.ts
var BarrelAddon = class {
  constructor(owner) {
    this.owner = owner;
    this.game = owner.game;
  }
};
var TrapLauncher = class extends ObjectEntity {
  /** Resizes the trap launcher; when its barrel owner gets bigger, the trap launcher must as well. */
  constructor(barrel) {
    super(barrel.game);
    this.barrelEntity = barrel;
    this.setParent(barrel);
    this.relationsData.values.team = barrel;
    this.physicsData.values.flags = 1 /* isTrapezoid */ | 4 /* doChildrenCollision */;
    this.styleData.values.color = 1 /* Barrel */;
    this.physicsData.values.sides = 2;
    this.physicsData.values.width = barrel.physicsData.values.width;
    this.physicsData.values.size = barrel.physicsData.values.width * (20 / 42);
    this.positionData.values.x = (barrel.physicsData.values.size + this.physicsData.values.size) / 2;
  }
  resize() {
    this.physicsData.sides = 2;
    this.physicsData.width = this.barrelEntity.physicsData.values.width;
    this.physicsData.size = this.barrelEntity.physicsData.values.width * (20 / 42);
    this.positionData.x = (this.barrelEntity.physicsData.values.size + this.physicsData.values.size) / 2;
  }
  tick(tick) {
    super.tick(tick);
    this.resize();
  }
};
var TrapLauncherAddon = class extends BarrelAddon {
  constructor(owner) {
    super(owner);
    this.launcherEntity = new TrapLauncher(owner);
  }
};
var PurpleBarrelAddon = class extends BarrelAddon {
  constructor(owner) {
    super(owner);
    owner.styleData.color = 5 /* TeamPurple */;
  }
};
var BarrelAddonById = {
  trapLauncher: TrapLauncherAddon,
  purplebarrel: PurpleBarrelAddon
};

// src/Entity/Tank/Projectile/Swarm.ts
var Swarm = class extends Drone {
  constructor(barrel, tank, tankDefinition, shootAngle) {
    super(barrel, tank, tankDefinition, shootAngle);
    this.ai.viewRange = 2e3;
    this.physicsData.values.flags |= 256 /* canEscapeArena */ | 8 /* noOwnTeamCollision */;
  }
  // TODO:
  // Add the custom resting state AI (after fixing real drone's)
};

// src/Entity/Tank/Barrel.ts
var ShootCycle = class {
  constructor(barrel) {
    this.barrelEntity = barrel;
    this.barrelEntity.barrelData.reloadTime = this.barrelEntity.tank.reloadTime * this.barrelEntity.definition.reload;
    this.reloadTime = this.pos = barrel.barrelData.values.reloadTime;
  }
  tick() {
    const reloadTime = this.barrelEntity.tank.reloadTime * this.barrelEntity.definition.reload;
    const alwaysShoot = this.barrelEntity.definition.forceFire || this.barrelEntity.definition.bullet.type === "drone" || this.barrelEntity.definition.bullet.type === "minion";
    if (this.pos >= reloadTime) {
      if (!this.barrelEntity.attemptingShot && !alwaysShoot) {
        this.pos = reloadTime;
        return;
      }
      if (typeof this.barrelEntity.definition.droneCount === "number" && this.barrelEntity.droneCount >= this.barrelEntity.definition.droneCount) {
        this.pos = reloadTime;
        return;
      }
    }
    if (this.pos >= reloadTime * (1 + this.barrelEntity.definition.delay)) {
      this.barrelEntity.barrelData.reloadTime = reloadTime;
      this.barrelEntity.shoot();
      this.pos = reloadTime * this.barrelEntity.definition.delay;
    }
    this.pos += 1;
  }
};
var Barrel = class extends ObjectEntity {
  constructor(owner, barrelDefinition) {
    super(owner.game);
    /** Whether or not the barrel is cycling the shoot cycle. */
    this.attemptingShot = false;
    /** Bullet base accel. Used for AI and bullet speed determination. */
    this.bulletAccel = 20;
    /** Number of drones that this barrel shot that are still alive. */
    this.droneCount = 0;
    /** The barrel's addons */
    this.addons = [];
    /** Always existant barrel field group, present on all barrels. */
    this.barrelData = new BarrelGroup(this);
    this.tank = owner;
    this.definition = barrelDefinition;
    this.styleData.values.color = this.definition.color ?? 1 /* Barrel */;
    this.physicsData.values.sides = 2;
    if (barrelDefinition.isTrapezoid) this.physicsData.values.flags |= 1 /* isTrapezoid */;
    this.setParent(owner);
    this.relationsData.values.owner = owner;
    this.relationsData.values.team = owner.relationsData.values.team;
    const scaleFactor = this.tank.scaleFactor;
    const size = this.physicsData.values.size = this.definition.size * scaleFactor;
    this.physicsData.values.width = this.definition.width * scaleFactor;
    this.positionData.values.angle = this.definition.angle + this.definition.trapezoidDirection;
    this.positionData.values.x = Math.cos(this.definition.angle) * (size / 2 + (this.definition.distance ?? 0) * scaleFactor) - Math.sin(this.definition.angle) * this.definition.offset * scaleFactor;
    this.positionData.values.y = Math.sin(this.definition.angle) * (size / 2 + (this.definition.distance ?? 0) * scaleFactor) + Math.cos(this.definition.angle) * this.definition.offset * scaleFactor;
    if (barrelDefinition.addon) {
      const AddonConstructor = BarrelAddonById[barrelDefinition.addon];
      if (AddonConstructor) this.addons.push(new AddonConstructor(this));
    }
    this.barrelData.values.trapezoidDirection = barrelDefinition.trapezoidDirection;
    this.shootCycle = new ShootCycle(this);
    this.calculateStatData();
  }
  /** Shoots a bullet from the barrel. */
  shoot() {
    this.barrelData.flags ^= 1 /* hasShot */;
    const scatterAngle = Math.PI / 180 * this.definition.bullet.scatterRate * (Math.random() - 0.5) * 10;
    let angle = this.definition.angle + scatterAngle + this.tank.positionData.values.angle;
    this.rootParent.addVelocity(angle + Math.PI, this.definition.recoil * 2);
    let tankDefinition = null;
    if (TankBody.isTank(this.rootParent)) tankDefinition = this.rootParent.definition;
    let projectile = null;
    switch (this.definition.bullet.type) {
      case "skimmer":
        projectile = new Skimmer(this, this.tank, tankDefinition, angle, this.tank.inputs.attemptingRepel() ? -Skimmer.BASE_ROTATION : Skimmer.BASE_ROTATION);
        break;
      case "rocket":
        new Rocket(this, this.tank, tankDefinition, angle);
        break;
      case "bullet": {
        projectile = new Bullet(this, this.tank, tankDefinition, angle);
        if (tankDefinition && (tankDefinition.id === 16 /* ArenaCloser */ || tankDefinition.id === -7 /* Squirrel */)) projectile.positionData.flags |= 2 /* canMoveThroughWalls */;
        break;
      }
      case "trap":
        projectile = new Trap(this, this.tank, tankDefinition, angle);
        break;
      case "drone":
        projectile = new Drone(this, this.tank, tankDefinition, angle);
        break;
      case "necrodrone":
        projectile = new NecromancerSquare(this, this.tank, tankDefinition, angle);
        break;
      case "swarm":
        projectile = new Swarm(this, this.tank, tankDefinition, angle);
        break;
      case "minion":
        projectile = new Minion(this, this.tank, tankDefinition, angle);
        break;
      case "flame":
        projectile = new Flame(this, this.tank, tankDefinition, angle);
        break;
      case "wall": {
        const w = projectile = new MazeWall(this.game.arena, Math.round(this.tank.inputs.mouse.x / 50) * 50, Math.round(this.tank.inputs.mouse.y / 50) * 50, 250, 250);
        setTimeout(() => {
          w.delete();
        }, 60 * 1e3);
        break;
      }
      case "croc":
        projectile = new CrocSkimmer(this, this.tank, tankDefinition, angle);
        break;
      default:
        log("Ignoring attempt to spawn projectile of type " + this.definition.bullet.type);
        break;
    }
    if (projectile) {
      if (this.definition.bullet.sides) projectile.physicsData.values.sides = this.definition.bullet.sides;
      if (this.definition.bullet.color) projectile.styleData.values.color = this.definition.bullet.color;
    }
  }
  calculateStatData() {
    const reloadTime = this.tank.reloadTime * this.definition.reload;
    if (reloadTime !== this.shootCycle.reloadTime) {
      this.shootCycle.pos *= reloadTime / this.shootCycle.reloadTime;
      this.shootCycle.reloadTime = this.barrelData.reloadTime = reloadTime;
    }
    this.bulletAccel = (20 + (this.tank.cameraEntity.cameraData?.values.statLevels.values[4 /* BulletSpeed */] || 0) * 3) * this.definition.bullet.speed;
  }
  tick(tick) {
    this.relationsData.values.team = this.tank.relationsData.values.team;
    if (!this.tank.rootParent.deletionAnimation) {
      this.attemptingShot = this.tank.inputs.attemptingShot();
      this.shootCycle.tick();
    }
    super.tick(tick);
  }
};

// src/Entity/Tank/AutoTurret.ts
var AutoTurretDefinition = {
  angle: 0,
  offset: 0,
  size: 55,
  width: 42 * 0.7,
  delay: 0.01,
  reload: 1,
  recoil: 0.3,
  isTrapezoid: false,
  trapezoidDirection: 0,
  addon: null,
  bullet: {
    type: "bullet",
    health: 1,
    damage: 0.3,
    speed: 1.2,
    scatterRate: 1,
    lifeLength: 1,
    sizeRatio: 1,
    absorbtionFactor: 1
  }
};
var AutoTurret = class extends ObjectEntity {
  constructor(owner, turretDefinition = AutoTurretDefinition, baseSize3 = 25) {
    super(owner.game);
    // TODO(ABC):
    // Maybe just remove this
    /** For mounted turret name to show up on Auto Turrets. */
    this.nameData = new NameGroup(this);
    /** If set to true, (auto 5 auto 3), player can influence auto turret's */
    this.influencedByOwnerInputs = false;
    /** The reload time of the turret. */
    this.reloadTime = 15;
    this.owner = owner;
    this.cameraEntity = owner.cameraEntity;
    this.ai = new AI(this);
    this.ai.doAimPrediction = true;
    this.inputs = this.ai.inputs;
    this.setParent(owner);
    this.relationsData.values.owner = owner;
    this.relationsData.values.team = owner.relationsData.values.team;
    this.baseSize = baseSize3;
    this.physicsData.values.sides = 1;
    this.physicsData.values.size = this.baseSize * this.owner.rootParent.scaleFactor;
    this.scaleFactor = this.owner.rootParent.scaleFactor;
    this.styleData.values.color = 1 /* Barrel */;
    this.styleData.values.flags |= 64 /* showsAboveParent */;
    this.positionData.values.flags |= 1 /* absoluteRotation */;
    this.nameData.values.name = "Mounted Turret";
    this.nameData.values.flags |= 1 /* hiddenName */;
    this.turret = new Barrel(this, turretDefinition);
    this.turret.physicsData.values.flags |= 4 /* doChildrenCollision */;
  }
  /**
   * Called similarly to LivingEntity.onKill
   * Spreads onKill to owner
   */
  onKill(killedEntity, weapon) {
    this.owner?.onKill?.(killedEntity, weapon);
  }
  tick(tick) {
    if (this.inputs !== this.ai.inputs) this.inputs = this.ai.inputs;
    this.relationsData.values.team = this.owner.relationsData.values.team;
    if (this.ai.state === 1 /* hasTarget */) this.ai.passiveRotation = Math.random() < 0.5 ? AI.PASSIVE_ROTATION : -AI.PASSIVE_ROTATION;
    this.ai.aimSpeed = this.turret.bulletAccel;
    this.ai.movementSpeed = 0;
    this.reloadTime = this.owner.reloadTime;
    this.turret.calculateStatData();
    let useAI = !(this.influencedByOwnerInputs && (this.owner.inputs.attemptingRepel() || this.owner.inputs.attemptingShot()));
    if (!useAI) {
      const { x, y } = this.getWorldPosition();
      let flip = this.owner.inputs.attemptingRepel() ? -1 : 1;
      const deltaPos = { x: (this.owner.inputs.mouse.x - x) * flip, y: (this.owner.inputs.mouse.y - y) * flip };
      if (this.ai.targetFilter({ x: x + deltaPos.x, y: y + deltaPos.y }) === false) useAI = true;
      else {
        this.inputs.flags |= 1 /* leftclick */;
        this.positionData.angle = Math.atan2(deltaPos.y, deltaPos.x);
        this.ai.state = 1 /* hasTarget */;
      }
    }
    if (useAI) {
      if (this.ai.state === 0 /* idle */) {
        this.positionData.angle += this.ai.passiveRotation;
        this.turret.attemptingShot = false;
      } else {
        const { x, y } = this.getWorldPosition();
        this.positionData.angle = Math.atan2(this.ai.inputs.mouse.y - y, this.ai.inputs.mouse.x - x);
      }
    }
  }
};

// src/Entity/Tank/Addons.ts
var Addon = class {
  constructor(owner) {
    this.owner = owner;
    this.game = owner.game;
  }
  /**
   * `createGuard` method creates a smasher-like guard shape. 
   * Read (addons.md on diepindepth)[https://github.com/ABCxFF/diepindepth/blob/main/extras/addons.md]
   * for more details and examples.
   */
  createGuard(sides, sizeRatio, offsetAngle, radiansPerTick) {
    return new GuardObject(this.game, this.owner, sides, sizeRatio, offsetAngle, radiansPerTick);
  }
  /**
   * `createAutoTurrets` method builds `count` auto turrets around the current
   * tank's body. 
   */
  createAutoTurrets(count) {
    const rotPerTick = AI.PASSIVE_ROTATION;
    const MAX_ANGLE_RANGE = PI2 / 4;
    const rotator = this.createGuard(1, 0.1, 0, rotPerTick);
    rotator.turrets = [];
    const ROT_OFFSET = 0.8;
    if (rotator.styleData.values.flags & 1 /* isVisible */) rotator.styleData.values.flags ^= 1 /* isVisible */;
    for (let i = 0; i < count; ++i) {
      const base = new AutoTurret(rotator, AutoTurretMiniDefinition);
      base.influencedByOwnerInputs = true;
      const angle = base.ai.inputs.mouse.angle = PI2 * (i / count);
      base.ai.passiveRotation = rotPerTick;
      base.ai.targetFilter = (targetPos) => {
        const pos = base.getWorldPosition();
        const angleToTarget = Math.atan2(targetPos.y - pos.y, targetPos.x - pos.x);
        const deltaAngle = normalizeAngle(angleToTarget - (angle + rotator.positionData.values.angle));
        return deltaAngle < MAX_ANGLE_RANGE || deltaAngle > PI2 - MAX_ANGLE_RANGE;
      };
      base.positionData.values.y = this.owner.physicsData.values.size * Math.sin(angle) * ROT_OFFSET;
      base.positionData.values.x = this.owner.physicsData.values.size * Math.cos(angle) * ROT_OFFSET;
      if (base.styleData.values.flags & 64 /* showsAboveParent */) base.styleData.values.flags ^= 64 /* showsAboveParent */;
      base.physicsData.values.flags |= 1 /* absoluteRotation */;
      const tickBase = base.tick;
      base.tick = (tick) => {
        if (base.ai.state === 0 /* idle */) base.positionData.angle = angle + rotator.positionData.values.angle;
        tickBase.call(base, tick);
      };
      rotator.turrets.push(base);
    }
    return rotator;
  }
};
var AutoTurretMiniDefinition = {
  angle: 0,
  offset: 0,
  size: 55,
  width: 42 * 0.7,
  delay: 0.01,
  reload: 1,
  recoil: 0.3,
  isTrapezoid: false,
  trapezoidDirection: 0,
  addon: null,
  bullet: {
    type: "bullet",
    health: 1,
    damage: 0.4,
    speed: 1.2,
    scatterRate: 1,
    lifeLength: 1,
    sizeRatio: 1,
    absorbtionFactor: 1
  }
};
var GuardObject = class extends ObjectEntity {
  constructor(game, owner, sides, scaleFactor, offsetAngle, radiansPerTick) {
    super(game);
    this.owner = owner;
    this.inputs = owner.inputs;
    this.cameraEntity = owner.cameraEntity;
    scaleFactor *= Math.SQRT1_2;
    this.scaleFactor = scaleFactor;
    this.radiansPerTick = radiansPerTick;
    this.setParent(owner);
    this.relationsData.values.owner = owner;
    this.relationsData.values.team = owner.relationsData.values.team;
    this.styleData.values.color = 0 /* Border */;
    this.positionData.values.flags |= 1 /* absoluteRotation */;
    this.positionData.values.angle = offsetAngle;
    this.physicsData.values.sides = sides;
    this.reloadTime = owner.reloadTime;
    this.physicsData.values.size = owner.physicsData.values.size * scaleFactor;
  }
  /**
   * Called (if ever) similarly to LivingEntity.onKill
   * Spreads onKill to owner
   */
  onKill(killedEntity, weapon) {
    if (!LivingEntity.isLive(this.owner)) return;
    this.owner.onKill(killedEntity, weapon);
  }
  tick(tick) {
    this.reloadTime = this.owner.reloadTime;
    this.positionData.angle += this.radiansPerTick;
  }
};
var SpikeAddon = class extends Addon {
  constructor(owner) {
    super(owner);
    this.createGuard(3, 1.3, 0, 0.17);
    this.createGuard(3, 1.3, Math.PI / 3, 0.17);
    this.createGuard(3, 1.3, Math.PI / 6, 0.17);
    this.createGuard(3, 1.3, Math.PI / 2, 0.17);
  }
};
var DomBaseAddon = class extends Addon {
  constructor(owner) {
    super(owner);
    this.createGuard(6, 1.24, 0, 0);
  }
};
var SmasherAddon = class extends Addon {
  constructor(owner) {
    super(owner);
    this.createGuard(6, 1.15, 0, 0.1);
  }
};
var LandmineAddon = class extends Addon {
  constructor(owner) {
    super(owner);
    this.createGuard(6, 1.15, 0, 0.1);
    this.createGuard(6, 1.15, 0, 0.05);
  }
};
var LauncherAddon = class extends Addon {
  constructor(owner) {
    super(owner);
    const launcher = new ObjectEntity(this.game);
    const sizeRatio = 65.5 * Math.SQRT2 / 50;
    const widthRatio = 33.6 / 50;
    const size = this.owner.physicsData.values.size;
    launcher.setParent(this.owner);
    launcher.relationsData.values.owner = this.owner;
    launcher.relationsData.values.team = this.owner.relationsData.values.team;
    launcher.physicsData.values.size = sizeRatio * size;
    launcher.physicsData.values.width = widthRatio * size;
    launcher.positionData.values.x = launcher.physicsData.values.size / 2;
    launcher.styleData.values.color = 1 /* Barrel */;
    launcher.physicsData.values.flags |= 1 /* isTrapezoid */;
    launcher.physicsData.values.sides = 2;
  }
};
var AutoTurretAddon = class extends Addon {
  constructor(owner) {
    super(owner);
    new AutoTurret(owner);
  }
};
var AutoSmasherAddon = class extends Addon {
  constructor(owner) {
    super(owner);
    this.createGuard(6, 1.15, 0, 0.1);
    new AutoTurret(owner);
  }
};
var Auto5Addon = class extends Addon {
  constructor(owner) {
    super(owner);
    this.createAutoTurrets(5);
  }
};
var Auto3Addon = class extends Addon {
  constructor(owner) {
    super(owner);
    this.createAutoTurrets(3);
  }
};
var PronouncedAddon = class extends Addon {
  constructor(owner) {
    super(owner);
    const pronounce = new ObjectEntity(this.game);
    const sizeRatio = 50 / 50;
    const widthRatio = 42 / 50;
    const offsetRatio = 40 / 50;
    const size = this.owner.physicsData.values.size;
    pronounce.setParent(this.owner);
    pronounce.relationsData.values.owner = this.owner;
    pronounce.relationsData.values.team = this.owner.relationsData.values.team;
    pronounce.physicsData.values.size = sizeRatio * size;
    pronounce.physicsData.values.width = widthRatio * size;
    pronounce.positionData.values.x = offsetRatio * size;
    pronounce.positionData.values.angle = Math.PI;
    pronounce.styleData.values.color = 1 /* Barrel */;
    pronounce.physicsData.values.flags |= 1 /* isTrapezoid */;
    pronounce.physicsData.values.sides = 2;
  }
};
var PronouncedDomAddon = class extends Addon {
  constructor(owner) {
    super(owner);
    const pronounce = new ObjectEntity(this.game);
    const sizeRatio = 22 / 50;
    const widthRatio = 35 / 50;
    const offsetRatio = 50 / 50;
    const size = this.owner.physicsData.values.size;
    pronounce.setParent(this.owner);
    pronounce.relationsData.values.owner = this.owner;
    pronounce.relationsData.values.team = this.owner.relationsData.values.team;
    pronounce.physicsData.values.size = sizeRatio * size;
    pronounce.physicsData.values.width = widthRatio * size;
    pronounce.positionData.values.x = offsetRatio * size;
    pronounce.positionData.values.angle = Math.PI;
    pronounce.styleData.values.color = 1 /* Barrel */;
    pronounce.physicsData.values.flags |= 1 /* isTrapezoid */;
    pronounce.physicsData.values.sides = 2;
  }
};
var WeirdSpikeAddon = class extends Addon {
  constructor(owner) {
    super(owner);
    this.createGuard(3, 1.5, 0, 0.17);
    this.createGuard(3, 1.5, 0, -0.16);
  }
};
var Auto2Addon = class extends Addon {
  constructor(owner) {
    super(owner);
    this.createAutoTurrets(2);
  }
};
var Auto7Addon = class extends Addon {
  constructor(owner) {
    super(owner);
    this.createAutoTurrets(7);
  }
};
var AutoRocketAddon = class extends Addon {
  constructor(owner) {
    super(owner);
    const base = new AutoTurret(owner, {
      angle: 0,
      offset: 0,
      size: 40,
      width: 26.25,
      delay: 0,
      reload: 2,
      recoil: 0.75,
      isTrapezoid: true,
      trapezoidDirection: 3.141592653589793,
      addon: null,
      bullet: {
        type: "rocket",
        sizeRatio: 1,
        health: 2.5,
        damage: 0.5,
        speed: 0.3,
        scatterRate: 1,
        lifeLength: 0.75,
        absorbtionFactor: 0.1
      }
    });
    new LauncherAddon(base);
    base.turret.styleData.zIndex += 2;
  }
};
var SpieskAddon = class extends Addon {
  constructor(owner) {
    super(owner);
    this.createGuard(4, 1.3, 0, 0.17);
    this.createGuard(4, 1.3, Math.PI / 6, 0.17);
    this.createGuard(4, 1.3, 2 * Math.PI / 6, 0.17);
  }
};
var AddonById = {
  spike: SpikeAddon,
  dombase: DomBaseAddon,
  launcher: LauncherAddon,
  dompronounced: PronouncedDomAddon,
  auto5: Auto5Addon,
  auto3: Auto3Addon,
  autosmasher: AutoSmasherAddon,
  pronounced: PronouncedAddon,
  smasher: SmasherAddon,
  landmine: LandmineAddon,
  autoturret: AutoTurretAddon,
  // not part of diep
  weirdspike: WeirdSpikeAddon,
  auto7: Auto7Addon,
  auto2: Auto2Addon,
  autorocket: AutoRocketAddon,
  spiesk: SpieskAddon
};

// src/Const/TankDefinitions.json
var TankDefinitions_default = [
  {
    id: 0,
    name: "Tank",
    upgradeMessage: "",
    levelRequirement: 0,
    upgrades: [
      1,
      6,
      7,
      8,
      36
    ],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 1,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 1,
    name: "Twin",
    upgradeMessage: "",
    levelRequirement: 15,
    upgrades: [
      3,
      4,
      13
    ],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: -26,
        size: 95,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 0.75,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 0.9,
          damage: 0.65,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 26,
        size: 95,
        width: 42,
        delay: 0.5,
        reload: 1,
        recoil: 0.75,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 0.9,
          damage: 0.65,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 2,
    name: "Triplet",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: -26,
        size: 80,
        width: 42,
        delay: 0.5,
        reload: 1,
        recoil: 0.5,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 0.7,
          damage: 0.6,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 26,
        size: 80,
        width: 42,
        delay: 0.5,
        reload: 1,
        recoil: 0.5,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 0.7,
          damage: 0.6,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 0.5,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 0.7,
          damage: 0.6,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 3,
    name: "Triple Shot",
    upgradeMessage: "",
    levelRequirement: 30,
    upgrades: [
      2,
      14,
      42
    ],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: -0.7853981633974483,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.7,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0.7853981633974483,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.7,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.7,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 4,
    name: "Quad Tank",
    upgradeMessage: "",
    levelRequirement: 30,
    upgrades: [
      5,
      40
    ],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 3.141592653589793,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.75,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: -1.5707963267948966,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.75,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 1.5707963267948966,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.75,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.75,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 5,
    name: "Octo Tank",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: -0.7853981633974483,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0.5,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.65,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0.7853981633974483,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0.5,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.65,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: -2.356194490192345,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0.5,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.65,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 2.356194490192345,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0.5,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.65,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 3.141592653589793,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.65,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: -1.5707963267948966,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.65,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 1.5707963267948966,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.65,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.65,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 6,
    name: "Sniper",
    upgradeMessage: "",
    levelRequirement: 15,
    upgrades: [
      15,
      11,
      19,
      31
    ],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.9,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 110,
        width: 42,
        delay: 0,
        reload: 1.5,
        recoil: 3,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 1,
          speed: 1.5,
          scatterRate: 0.3,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 7,
    name: "Machine Gun",
    upgradeMessage: "",
    levelRequirement: 15,
    upgrades: [
      10,
      20,
      29
    ],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0,
        reload: 0.5,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.7,
          speed: 1,
          scatterRate: 3,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 8,
    name: "Flank Guard",
    upgradeMessage: "",
    levelRequirement: 15,
    upgrades: [
      9,
      4,
      13,
      41
    ],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 1,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 3.141592653589793,
        offset: 0,
        size: 80,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 1,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 9,
    name: "Tri-Angle",
    upgradeMessage: "",
    levelRequirement: 30,
    upgrades: [
      23,
      24
    ],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 0.2,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 1,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 3.665191429188092,
        offset: 0,
        size: 80,
        width: 42,
        delay: 0.5,
        reload: 1,
        recoil: 2.5,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.2,
          speed: 1,
          scatterRate: 1,
          lifeLength: 0.5,
          absorbtionFactor: 1
        }
      },
      {
        angle: 2.6179938779914944,
        offset: 0,
        size: 80,
        width: 42,
        delay: 0.5,
        reload: 1,
        recoil: 2.5,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.2,
          speed: 1,
          scatterRate: 1,
          lifeLength: 0.5,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 10,
    name: "Destroyer",
    upgradeMessage: "",
    levelRequirement: 30,
    upgrades: [
      25,
      49,
      54,
      55
    ],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 95,
        width: 71.39999999999999,
        delay: 0,
        reload: 4,
        recoil: 15,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 2,
          damage: 3,
          speed: 0.7,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 0.1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 11,
    name: "Overseer",
    upgradeMessage: "Use your left mouse button to control the drones",
    levelRequirement: 30,
    upgrades: [
      12,
      17,
      26,
      33,
      48,
      52
    ],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.9,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: -1.5707963267948966,
        offset: 0,
        size: 70,
        width: 42,
        delay: 0,
        reload: 6,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 4,
        canControlDrones: true,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.8,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 1.5707963267948966,
        offset: 0,
        size: 70,
        width: 42,
        delay: 0,
        reload: 6,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 4,
        canControlDrones: true,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.8,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Drone Damage",
        max: 7
      },
      {
        name: "Drone Health",
        max: 7
      },
      {
        name: "Drone Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 12,
    name: "Overlord",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.9,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: -1.5707963267948966,
        offset: 0,
        size: 70,
        width: 42,
        delay: 0,
        reload: 6,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: true,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.8,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 1.5707963267948966,
        offset: 0,
        size: 70,
        width: 42,
        delay: 0,
        reload: 6,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: true,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.8,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 0,
        size: 70,
        width: 42,
        delay: 0,
        reload: 6,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: true,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.8,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 3.141592653589793,
        offset: 0,
        size: 70,
        width: 42,
        delay: 0,
        reload: 6,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: true,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.8,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Drone Damage",
        max: 7
      },
      {
        name: "Drone Health",
        max: 7
      },
      {
        name: "Drone Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 13,
    name: "Twin Flank",
    upgradeMessage: "",
    levelRequirement: 30,
    upgrades: [
      18,
      48
    ],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: -26,
        size: 95,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.5,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 26,
        size: 95,
        width: 42,
        delay: 0.5,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.5,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 3.141592653589793,
        offset: -26,
        size: 95,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.5,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 3.141592653589793,
        offset: 26,
        size: 95,
        width: 42,
        delay: 0.5,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.5,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 14,
    name: "Penta Shot",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: -0.7853981633974483,
        offset: 0,
        size: 80,
        width: 42,
        delay: 0.66,
        reload: 1,
        recoil: 0.7,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.55,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0.7853981633974483,
        offset: 0,
        size: 80,
        width: 42,
        delay: 0.66,
        reload: 1,
        recoil: 0.7,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.55,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: -0.39269908169872414,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0.33,
        reload: 1,
        recoil: 0.7,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.55,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0.39269908169872414,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0.33,
        reload: 1,
        recoil: 0.7,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.55,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 0,
        size: 110,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 0.7,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.55,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 15,
    name: "Assassin",
    upgradeMessage: "",
    levelRequirement: 30,
    upgrades: [
      22,
      21
    ],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.8,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 120,
        width: 42,
        delay: 0,
        reload: 2,
        recoil: 3,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 1,
          speed: 1.5,
          scatterRate: 0.3,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 16,
    name: "Arena Closer",
    upgradeMessage: "",
    levelRequirement: 0,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 75,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 300,
          damage: 7,
          speed: 2,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 17,
    name: "Necromancer",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: true,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.9,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 4,
    borderWidth: 15,
    barrels: [
      {
        angle: -1.5707963267948966,
        offset: 0,
        size: 70,
        width: 42,
        delay: 0,
        reload: 6,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 0,
        canControlDrones: true,
        bullet: {
          type: "necrodrone",
          sizeRatio: 1,
          health: 2,
          damage: 0.42,
          speed: 0.72,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 1.5707963267948966,
        offset: 0,
        size: 70,
        width: 42,
        delay: 0,
        reload: 6,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 0,
        canControlDrones: true,
        bullet: {
          type: "necrodrone",
          sizeRatio: 1,
          health: 2,
          damage: 0.42,
          speed: 0.72,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Drone Count",
        max: 7
      },
      {
        name: "Drone Damage",
        max: 7
      },
      {
        name: "Drone Health",
        max: 7
      },
      {
        name: "Drone Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 18,
    name: "Triple Twin",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: -26,
        size: 95,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.5,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 26,
        size: 95,
        width: 42,
        delay: 0.5,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.5,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 2.0943951023931953,
        offset: -26,
        size: 95,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.5,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 2.0943951023931953,
        offset: 26,
        size: 95,
        width: 42,
        delay: 0.5,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.5,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: -2.0943951023931953,
        offset: -26,
        size: 95,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.5,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: -2.0943951023931953,
        offset: 26,
        size: 95,
        width: 42,
        delay: 0.5,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.5,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 19,
    name: "Hunter",
    upgradeMessage: "",
    levelRequirement: 30,
    upgrades: [
      28,
      43
    ],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.85,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 110,
        width: 42,
        delay: 0,
        reload: 2.5,
        recoil: 0.3,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 0.7,
          health: 1,
          damage: 0.75,
          speed: 1.4,
          scatterRate: 0.3,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 0,
        size: 95,
        width: 56.7,
        delay: 0.2,
        reload: 2.5,
        recoil: 0.3,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 0.7,
          health: 1,
          damage: 0.75,
          speed: 1.4,
          scatterRate: 0.3,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 20,
    name: "Gunner",
    upgradeMessage: "",
    levelRequirement: 30,
    upgrades: [
      39,
      32,
      43
    ],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: -32,
        size: 65,
        width: 25.2,
        delay: 0.5,
        reload: 1,
        recoil: 0.2,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 0.45,
          damage: 0.5,
          speed: 1.1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 32,
        size: 65,
        width: 25.2,
        delay: 0.75,
        reload: 1,
        recoil: 0.2,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 0.45,
          damage: 0.5,
          speed: 1.1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: -17,
        size: 85,
        width: 25.2,
        delay: 0,
        reload: 1,
        recoil: 0.2,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 0.45,
          damage: 0.5,
          speed: 1.1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 17,
        size: 85,
        width: 25.2,
        delay: 0.25,
        reload: 1,
        recoil: 0.2,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 0.45,
          damage: 0.5,
          speed: 1.1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 21,
    name: "Stalker",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: true,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.8,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 120,
        width: 42,
        delay: 0,
        reload: 2,
        recoil: 3,
        isTrapezoid: true,
        trapezoidDirection: 3.141592653589793,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 1,
          speed: 1.5,
          scatterRate: 0.3,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 22,
    name: "Ranger",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.7,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: "pronounced",
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 120,
        width: 42,
        delay: 0,
        reload: 2,
        recoil: 3,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 1,
          speed: 1.5,
          scatterRate: 0.3,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 23,
    name: "Booster",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 0.2,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 1,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 3.9269908169872414,
        offset: 0,
        size: 70,
        width: 42,
        delay: 0.66,
        reload: 1,
        recoil: 0.2,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.2,
          speed: 1,
          scatterRate: 1,
          lifeLength: 0.5,
          absorbtionFactor: 1
        }
      },
      {
        angle: 2.356194490192345,
        offset: 0,
        size: 70,
        width: 42,
        delay: 0.66,
        reload: 1,
        recoil: 0.2,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.2,
          speed: 1,
          scatterRate: 1,
          lifeLength: 0.5,
          absorbtionFactor: 1
        }
      },
      {
        angle: 3.665191429188092,
        offset: 0,
        size: 80,
        width: 42,
        delay: 0.33,
        reload: 1,
        recoil: 2.5,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.2,
          speed: 1,
          scatterRate: 1,
          lifeLength: 0.5,
          absorbtionFactor: 1
        }
      },
      {
        angle: 2.6179938779914944,
        offset: 0,
        size: 80,
        width: 42,
        delay: 0.33,
        reload: 1,
        recoil: 2.5,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.2,
          speed: 1,
          scatterRate: 1,
          lifeLength: 0.5,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 24,
    name: "Fighter",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 0.2,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 1,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 1.5707963267948966,
        offset: 0,
        size: 80,
        width: 42,
        delay: 0,
        reload: 1.5,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.8,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: -1.5707963267948966,
        offset: 0,
        size: 80,
        width: 42,
        delay: 0,
        reload: 1.5,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.8,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 3.665191429188092,
        offset: 0,
        size: 80,
        width: 42,
        delay: 0.5,
        reload: 1,
        recoil: 2.5,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.2,
          speed: 1,
          scatterRate: 1,
          lifeLength: 0.5,
          absorbtionFactor: 1
        }
      },
      {
        angle: 2.6179938779914944,
        offset: 0,
        size: 80,
        width: 42,
        delay: 0.5,
        reload: 1,
        recoil: 2.5,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.2,
          speed: 1,
          scatterRate: 1,
          lifeLength: 0.5,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 25,
    name: "Hybrid",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 95,
        width: 71.39999999999999,
        delay: 0,
        reload: 4,
        recoil: 15,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 2,
          damage: 3,
          speed: 0.7,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 0.1
        }
      },
      {
        angle: 3.141592653589793,
        offset: 0,
        size: 70,
        width: 42,
        delay: 0,
        reload: 6,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: false,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 1.4,
          damage: 0.7,
          speed: 1,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 26,
    name: "Manager",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: true,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.9,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 70,
        width: 42,
        delay: 0,
        reload: 3,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 8,
        canControlDrones: true,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.8,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Drone Damage",
        max: 7
      },
      {
        name: "Drone Health",
        max: 7
      },
      {
        name: "Drone Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 27,
    name: "Mothership",
    upgradeMessage: "",
    levelRequirement: 0,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 0.01,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 16,
    borderWidth: 140,
    barrels: [
      {
        angle: 0.19634954084936207,
        offset: 0,
        size: 60,
        width: 10.5,
        delay: 0,
        reload: 6,
        recoil: 0,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: true,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.48,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0.5890486225480862,
        offset: 0,
        size: 60,
        width: 10.5,
        delay: 0,
        reload: 6,
        recoil: 0,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: false,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.48,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0.9817477042468103,
        offset: 0,
        size: 60,
        width: 10.5,
        delay: 0,
        reload: 6,
        recoil: 0,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: true,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.48,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 1.3744467859455345,
        offset: 0,
        size: 60,
        width: 10.5,
        delay: 0,
        reload: 6,
        recoil: 0,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: false,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.48,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 1.7671458676442586,
        offset: 0,
        size: 60,
        width: 10.5,
        delay: 0,
        reload: 6,
        recoil: 0,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: true,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.48,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 2.159844949342983,
        offset: 0,
        size: 60,
        width: 10.5,
        delay: 0,
        reload: 6,
        recoil: 0,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: false,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.48,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 2.552544031041707,
        offset: 0,
        size: 60,
        width: 10.5,
        delay: 0,
        reload: 6,
        recoil: 0,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: true,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.48,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 2.9452431127404313,
        offset: 0,
        size: 60,
        width: 10.5,
        delay: 0,
        reload: 6,
        recoil: 0,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: false,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.48,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 3.3379421944391554,
        offset: 0,
        size: 60,
        width: 10.5,
        delay: 0,
        reload: 6,
        recoil: 0,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: true,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.48,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 3.7306412761378795,
        offset: 0,
        size: 60,
        width: 10.5,
        delay: 0,
        reload: 6,
        recoil: 0,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: false,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.48,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 4.12333992150429,
        offset: 0,
        size: 60,
        width: 10.5,
        delay: 0,
        reload: 6,
        recoil: 0,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: true,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.48,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 4.516039439535327,
        offset: 0,
        size: 60,
        width: 10.5,
        delay: 0,
        reload: 6,
        recoil: 0,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: false,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.48,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 4.908738521234052,
        offset: 0,
        size: 60,
        width: 10.5,
        delay: 0,
        reload: 6,
        recoil: 0,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: true,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.48,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 5.301437166600463,
        offset: 0,
        size: 60,
        width: 10.5,
        delay: 0,
        reload: 6,
        recoil: 0,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: false,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.48,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 5.6941366846315,
        offset: 0,
        size: 60,
        width: 10.5,
        delay: 0,
        reload: 6,
        recoil: 0,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: true,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.48,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 6.086835766330224,
        offset: 0,
        size: 60,
        width: 10.5,
        delay: 0,
        reload: 6,
        recoil: 0,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 2,
        canControlDrones: false,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 2,
          damage: 0.7,
          speed: 0.48,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Drone Damage",
        max: 7
      },
      {
        name: "Drone Health",
        max: 7
      },
      {
        name: "Drone Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 28,
    name: "Predator",
    upgradeMessage: "Use your right mouse button to look further in the direction you're facing",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: true,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.85,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 110,
        width: 42,
        delay: 0,
        reload: 3,
        recoil: 0.3,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 0.7,
          health: 1,
          damage: 0.75,
          speed: 1.4,
          scatterRate: 0.3,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 0,
        size: 95,
        width: 56.7,
        delay: 0.2,
        reload: 3,
        recoil: 0.3,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 0.7,
          health: 1,
          damage: 0.75,
          speed: 1.4,
          scatterRate: 0.3,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 0,
        size: 80,
        width: 71.39999999999999,
        delay: 0.4,
        reload: 3,
        recoil: 0.3,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 0.7,
          health: 1,
          damage: 0.75,
          speed: 1.4,
          scatterRate: 0.3,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 29,
    name: "Sprayer",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 110,
        width: 42,
        delay: 0.5,
        reload: 1,
        recoil: 0,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 0.7,
          health: 1,
          damage: 0.1,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0,
        reload: 0.5,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.7,
          speed: 1,
          scatterRate: 3,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  null,
  {
    id: 31,
    name: "Trapper",
    upgradeMessage: "",
    levelRequirement: 30,
    upgrades: [
      35,
      32,
      33,
      34,
      44
    ],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.9,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 60,
        width: 42,
        delay: 0,
        reload: 1.5,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: "trapLauncher",
        bullet: {
          type: "trap",
          sizeRatio: 0.8,
          health: 2,
          damage: 1,
          speed: 2,
          scatterRate: 1,
          lifeLength: 8,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 32,
    name: "Gunner Trapper",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.9,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: -16,
        size: 75,
        width: 21,
        delay: 0.66,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.5,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 16,
        size: 75,
        width: 21,
        delay: 0.33,
        reload: 1,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.5,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 3.141592653589793,
        offset: 0,
        size: 60,
        width: 54.6,
        delay: 0,
        reload: 3,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: "trapLauncher",
        bullet: {
          type: "trap",
          sizeRatio: 0.8,
          health: 2,
          damage: 1,
          speed: 2,
          scatterRate: 1,
          lifeLength: 8,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 33,
    name: "Overtrapper",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.9,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 60,
        width: 42,
        delay: 0,
        reload: 1.5,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: "trapLauncher",
        bullet: {
          type: "trap",
          sizeRatio: 0.8,
          health: 2,
          damage: 1,
          speed: 2,
          scatterRate: 1,
          lifeLength: 8,
          absorbtionFactor: 1
        }
      },
      {
        angle: 2.0943951023931953,
        offset: 0,
        size: 70,
        width: 42,
        delay: 0,
        reload: 6,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 1,
        canControlDrones: false,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 1.4,
          damage: 0.7,
          speed: 1,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 4.1887902047863905,
        offset: 0,
        size: 70,
        width: 42,
        delay: 0,
        reload: 6,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 1,
        canControlDrones: false,
        bullet: {
          type: "drone",
          sizeRatio: 1,
          health: 1.4,
          damage: 0.7,
          speed: 1,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 34,
    name: "Mega Trapper",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.9,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 60,
        width: 54.6,
        delay: 0,
        reload: 3.3,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: "trapLauncher",
        bullet: {
          type: "trap",
          sizeRatio: 1.28,
          health: 3.2,
          damage: 1.6,
          speed: 2,
          scatterRate: 1,
          lifeLength: 8,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 35,
    name: "Tri-Trapper",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.9,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 60,
        width: 42,
        delay: 0,
        reload: 1.5,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: "trapLauncher",
        bullet: {
          type: "trap",
          sizeRatio: 0.8,
          health: 2,
          damage: 1,
          speed: 2,
          scatterRate: 1,
          lifeLength: 3.2,
          absorbtionFactor: 1
        }
      },
      {
        angle: 2.0943951023931953,
        offset: 0,
        size: 60,
        width: 42,
        delay: 0,
        reload: 1.5,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: "trapLauncher",
        bullet: {
          type: "trap",
          sizeRatio: 0.8,
          health: 2,
          damage: 1,
          speed: 2,
          scatterRate: 1,
          lifeLength: 3.2,
          absorbtionFactor: 1
        }
      },
      {
        angle: 4.1887902047863905,
        offset: 0,
        size: 60,
        width: 42,
        delay: 0,
        reload: 1.5,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: "trapLauncher",
        bullet: {
          type: "trap",
          sizeRatio: 0.8,
          health: 2,
          damage: 1,
          speed: 2,
          scatterRate: 1,
          lifeLength: 3.2,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 36,
    name: "Smasher",
    upgradeMessage: "",
    levelRequirement: 30,
    upgrades: [
      38,
      50,
      51
    ],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.9,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: "smasher",
    sides: 1,
    borderWidth: 15,
    barrels: [],
    stats: [
      {
        name: "Movement Speed",
        max: 10
      },
      {
        name: "Reload",
        max: 0
      },
      {
        name: "Bullet Damage",
        max: 0
      },
      {
        name: "Bullet Penetration",
        max: 0
      },
      {
        name: "Bullet Speed",
        max: 0
      },
      {
        name: "Body Damage",
        max: 10
      },
      {
        name: "Max Health",
        max: 10
      },
      {
        name: "Health Regen",
        max: 10
      }
    ]
  },
  null,
  {
    id: 38,
    name: "Landmine",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: true,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0,
    visibilityRateMoving: 0.16,
    invisibilityRate: 3e-3,
    fieldFactor: 0.9,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: "landmine",
    sides: 1,
    borderWidth: 15,
    barrels: [],
    stats: [
      {
        name: "Movement Speed",
        max: 10
      },
      {
        name: "Reload",
        max: 0
      },
      {
        name: "Bullet Damage",
        max: 0
      },
      {
        name: "Bullet Penetration",
        max: 0
      },
      {
        name: "Bullet Speed",
        max: 0
      },
      {
        name: "Body Damage",
        max: 10
      },
      {
        name: "Max Health",
        max: 10
      },
      {
        name: "Health Regen",
        max: 10
      }
    ]
  },
  {
    id: 39,
    name: "Auto Gunner",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: "autoturret",
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: -32,
        size: 65,
        width: 25.2,
        delay: 0.5,
        reload: 1,
        recoil: 0.2,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 0.45,
          damage: 0.5,
          speed: 1.1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 32,
        size: 65,
        width: 25.2,
        delay: 0.75,
        reload: 1,
        recoil: 0.2,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 0.45,
          damage: 0.5,
          speed: 1.1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: -17,
        size: 85,
        width: 25.2,
        delay: 0,
        reload: 1,
        recoil: 0.2,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 0.45,
          damage: 0.5,
          speed: 1.1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 17,
        size: 85,
        width: 25.2,
        delay: 0.25,
        reload: 1,
        recoil: 0.2,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 0.45,
          damage: 0.5,
          speed: 1.1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 40,
    name: "Auto 5",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: "auto5",
    sides: 1,
    borderWidth: 15,
    barrels: [],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 41,
    name: "Auto 3",
    upgradeMessage: "",
    levelRequirement: 30,
    upgrades: [
      40,
      39
    ],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: "auto3",
    sides: 1,
    borderWidth: 15,
    barrels: [],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 42,
    name: "Spread Shot",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 1.3089969389957472,
        offset: 0,
        size: 65,
        width: 29.4,
        delay: 0.833325,
        reload: 2,
        recoil: 0.1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.6,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: -1.3089969389957472,
        offset: 0,
        size: 65,
        width: 29.4,
        delay: 0.833325,
        reload: 2,
        recoil: 0.1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.6,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 1.0471975511965976,
        offset: 0,
        size: 71,
        width: 29.4,
        delay: 0.666675,
        reload: 2,
        recoil: 0.1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.6,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: -1.0471975511965976,
        offset: 0,
        size: 71,
        width: 29.4,
        delay: 0.666675,
        reload: 2,
        recoil: 0.1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.6,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0.7853981633974483,
        offset: 0,
        size: 77,
        width: 29.4,
        delay: 0.5,
        reload: 2,
        recoil: 0.1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.6,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: -0.7853981633974483,
        offset: 0,
        size: 77,
        width: 29.4,
        delay: 0.5,
        reload: 2,
        recoil: 0.1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.6,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0.5235987755982988,
        offset: 0,
        size: 83,
        width: 29.4,
        delay: 0.333325,
        reload: 2,
        recoil: 0.1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.6,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: -0.5235987755982988,
        offset: 0,
        size: 83,
        width: 29.4,
        delay: 0.333325,
        reload: 2,
        recoil: 0.1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.6,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0.2617993877991494,
        offset: 0,
        size: 89,
        width: 29.4,
        delay: 0.166675,
        reload: 2,
        recoil: 0.1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.6,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: -0.2617993877991494,
        offset: 0,
        size: 89,
        width: 29.4,
        delay: 0.166675,
        reload: 2,
        recoil: 0.1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 0.6,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 0,
        size: 95,
        width: 42,
        delay: 0,
        reload: 2,
        recoil: 0.1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 1,
          damage: 1,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 43,
    name: "Streamliner",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.85,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 110,
        width: 42,
        delay: 0,
        reload: 1,
        recoil: 0.2,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 0.7,
          health: 1,
          damage: 0.2,
          speed: 1.1,
          scatterRate: 0.3,
          lifeLength: 0.8,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 0,
        size: 100,
        width: 42,
        delay: 0.2,
        reload: 1,
        recoil: 0.2,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 0.7,
          health: 1,
          damage: 0.2,
          speed: 1.1,
          scatterRate: 0.3,
          lifeLength: 0.8,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 0,
        size: 90,
        width: 42,
        delay: 0.4,
        reload: 1,
        recoil: 0.2,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 0.7,
          health: 1,
          damage: 0.2,
          speed: 1.1,
          scatterRate: 0.3,
          lifeLength: 0.8,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 0,
        size: 80,
        width: 42,
        delay: 0.6,
        reload: 1,
        recoil: 0.2,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 0.7,
          health: 1,
          damage: 0.2,
          speed: 1.1,
          scatterRate: 0.3,
          lifeLength: 0.8,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 0,
        size: 70,
        width: 42,
        delay: 0.8,
        reload: 1,
        recoil: 0.2,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 0.7,
          health: 1,
          damage: 0.2,
          speed: 1.1,
          scatterRate: 0.3,
          lifeLength: 0.8,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 44,
    name: "Auto Trapper",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.9,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: "autoturret",
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 60,
        width: 42,
        delay: 0,
        reload: 1.5,
        recoil: 1,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: "trapLauncher",
        bullet: {
          type: "trap",
          sizeRatio: 0.8,
          health: 2,
          damage: 1,
          speed: 2,
          scatterRate: 1,
          lifeLength: 8,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 45,
    name: "Dominator",
    upgradeMessage: "",
    levelRequirement: 0,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 6e3,
    preAddon: "dombase",
    postAddon: "dompronounced",
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 80,
        width: 34.99965,
        delay: 1e-3,
        reload: 3,
        recoil: 0,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 100,
          damage: 10,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 0.1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 0
      },
      {
        name: "Reload",
        max: 0
      },
      {
        name: "Bullet Damage",
        max: 0
      },
      {
        name: "Bullet Penetration",
        max: 0
      },
      {
        name: "Bullet Speed",
        max: 0
      },
      {
        name: "Body Damage",
        max: 0
      },
      {
        name: "Max Health",
        max: 0
      },
      {
        name: "Health Regen",
        max: 0
      }
    ]
  },
  {
    id: 46,
    name: "Dominator",
    upgradeMessage: "",
    levelRequirement: 0,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 6e3,
    preAddon: "dombase",
    postAddon: "dompronounced",
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: -6,
        size: 75,
        width: 17.50035,
        delay: 0.666,
        reload: 0.3,
        recoil: 0,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 0.6,
          health: 5,
          damage: 1,
          speed: 1.2,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 6,
        size: 75,
        width: 17.50035,
        delay: 0.333,
        reload: 0.3,
        recoil: 0,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 0.6,
          health: 5,
          damage: 1,
          speed: 1.2,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0,
        offset: 0,
        size: 80,
        width: 17.50035,
        delay: 1e-3,
        reload: 0.3,
        recoil: 0,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 0.6,
          health: 5,
          damage: 1,
          speed: 1.2,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 0
      },
      {
        name: "Reload",
        max: 0
      },
      {
        name: "Bullet Damage",
        max: 0
      },
      {
        name: "Bullet Penetration",
        max: 0
      },
      {
        name: "Bullet Speed",
        max: 0
      },
      {
        name: "Body Damage",
        max: 0
      },
      {
        name: "Max Health",
        max: 0
      },
      {
        name: "Health Regen",
        max: 0
      }
    ]
  },
  {
    id: 47,
    name: "Dominator",
    upgradeMessage: "",
    levelRequirement: 0,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 6e3,
    preAddon: "dombase",
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 60,
        width: 21,
        delay: 0,
        reload: 1.5,
        recoil: 0,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: "trapLauncher",
        forceFire: true,
        bullet: {
          type: "trap",
          sizeRatio: 0.8,
          health: 20,
          damage: 3,
          speed: 4,
          scatterRate: 1,
          lifeLength: 3.2,
          absorbtionFactor: 1
        }
      },
      {
        angle: 0.7853981633974483,
        offset: 0,
        size: 60,
        width: 21,
        delay: 0,
        reload: 1.5,
        recoil: 0,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: "trapLauncher",
        forceFire: true,
        bullet: {
          type: "trap",
          sizeRatio: 0.8,
          health: 20,
          damage: 3,
          speed: 4,
          scatterRate: 1,
          lifeLength: 3.2,
          absorbtionFactor: 1
        }
      },
      {
        angle: 1.5707963267948966,
        offset: 0,
        size: 60,
        width: 21,
        delay: 0,
        reload: 1.5,
        recoil: 0,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: "trapLauncher",
        forceFire: true,
        bullet: {
          type: "trap",
          sizeRatio: 0.8,
          health: 20,
          damage: 3,
          speed: 4,
          scatterRate: 1,
          lifeLength: 3.2,
          absorbtionFactor: 1
        }
      },
      {
        angle: 2.356194490192345,
        offset: 0,
        size: 60,
        width: 21,
        delay: 0,
        reload: 1.5,
        recoil: 0,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: "trapLauncher",
        forceFire: true,
        bullet: {
          type: "trap",
          sizeRatio: 0.8,
          health: 20,
          damage: 3,
          speed: 4,
          scatterRate: 1,
          lifeLength: 3.2,
          absorbtionFactor: 1
        }
      },
      {
        angle: 3.141592653589793,
        offset: 0,
        size: 60,
        width: 21,
        delay: 0,
        reload: 1.5,
        recoil: 0,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: "trapLauncher",
        forceFire: true,
        bullet: {
          type: "trap",
          sizeRatio: 0.8,
          health: 20,
          damage: 3,
          speed: 4,
          scatterRate: 1,
          lifeLength: 3.2,
          absorbtionFactor: 1
        }
      },
      {
        angle: 3.9269908169872414,
        offset: 0,
        size: 60,
        width: 21,
        delay: 0,
        reload: 1.5,
        recoil: 0,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: "trapLauncher",
        forceFire: true,
        bullet: {
          type: "trap",
          sizeRatio: 0.8,
          health: 20,
          damage: 3,
          speed: 4,
          scatterRate: 1,
          lifeLength: 3.2,
          absorbtionFactor: 1
        }
      },
      {
        angle: 4.71238898038469,
        offset: 0,
        size: 60,
        width: 21,
        delay: 0,
        reload: 1.5,
        recoil: 0,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: "trapLauncher",
        forceFire: true,
        bullet: {
          type: "trap",
          sizeRatio: 0.8,
          health: 20,
          damage: 3,
          speed: 4,
          scatterRate: 1,
          lifeLength: 3.2,
          absorbtionFactor: 1
        }
      },
      {
        angle: 5.497787143782138,
        offset: 0,
        size: 60,
        width: 21,
        delay: 0,
        reload: 1.5,
        recoil: 0,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: "trapLauncher",
        forceFire: true,
        bullet: {
          type: "trap",
          sizeRatio: 0.8,
          health: 20,
          damage: 3,
          speed: 4,
          scatterRate: 1,
          lifeLength: 3.2,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 0
      },
      {
        name: "Reload",
        max: 0
      },
      {
        name: "Bullet Damage",
        max: 0
      },
      {
        name: "Bullet Penetration",
        max: 0
      },
      {
        name: "Bullet Speed",
        max: 0
      },
      {
        name: "Body Damage",
        max: 0
      },
      {
        name: "Max Health",
        max: 0
      },
      {
        name: "Health Regen",
        max: 0
      }
    ]
  },
  {
    id: 48,
    name: "Battleship",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.9,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 1.5707963267948966,
        offset: -20,
        size: 75,
        width: 29.4,
        delay: 0,
        reload: 1,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 3.141592653589793,
        addon: null,
        droneCount: 4294967295,
        canControlDrones: false,
        bullet: {
          type: "swarm",
          sizeRatio: 0.7,
          health: 1,
          damage: 0.15,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 4.71238898038469,
        offset: -20,
        size: 75,
        width: 29.4,
        delay: 0,
        reload: 1,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 3.141592653589793,
        addon: null,
        droneCount: 4294967295,
        canControlDrones: false,
        bullet: {
          type: "swarm",
          sizeRatio: 0.7,
          health: 1,
          damage: 0.15,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 1.5707963267948966,
        offset: 20,
        size: 75,
        width: 29.4,
        delay: 0,
        reload: 1,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 3.141592653589793,
        addon: null,
        droneCount: 4294967295,
        canControlDrones: true,
        bullet: {
          type: "swarm",
          sizeRatio: 0.7,
          health: 1,
          damage: 0.15,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      },
      {
        angle: 4.71238898038469,
        offset: 20,
        size: 75,
        width: 29.4,
        delay: 0,
        reload: 1,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 3.141592653589793,
        addon: null,
        droneCount: 4294967295,
        canControlDrones: true,
        bullet: {
          type: "swarm",
          sizeRatio: 0.7,
          health: 1,
          damage: 0.15,
          speed: 1,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 49,
    name: "Annihilator",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 95,
        width: 96.6,
        delay: 0,
        reload: 4,
        recoil: 17,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "bullet",
          sizeRatio: 1,
          health: 2,
          damage: 3,
          speed: 0.7,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 0.05
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 50,
    name: "Auto Smasher",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.9,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: "autosmasher",
    sides: 1,
    borderWidth: 15,
    barrels: [],
    stats: [
      {
        name: "Movement Speed",
        max: 10
      },
      {
        name: "Reload",
        max: 10
      },
      {
        name: "Bullet Damage",
        max: 10
      },
      {
        name: "Bullet Penetration",
        max: 10
      },
      {
        name: "Bullet Speed",
        max: 10
      },
      {
        name: "Body Damage",
        max: 10
      },
      {
        name: "Max Health",
        max: 10
      },
      {
        name: "Health Regen",
        max: 10
      }
    ]
  },
  {
    id: 51,
    name: "Spike",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.9,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    bodyDamage: 2,
    preAddon: null,
    postAddon: "spike",
    sides: 1,
    borderWidth: 15,
    barrels: [],
    stats: [
      {
        name: "Movement Speed",
        max: 10
      },
      {
        name: "Reload",
        max: 0
      },
      {
        name: "Bullet Damage",
        max: 0
      },
      {
        name: "Bullet Penetration",
        max: 0
      },
      {
        name: "Bullet Speed",
        max: 0
      },
      {
        name: "Body Damage",
        max: 10
      },
      {
        name: "Max Health",
        max: 10
      },
      {
        name: "Health Regen",
        max: 10
      }
    ]
  },
  {
    id: 52,
    name: "Factory",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.9,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 4,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 70,
        width: 42,
        delay: 0,
        reload: 3,
        recoil: 1,
        isTrapezoid: true,
        trapezoidDirection: 0,
        addon: null,
        droneCount: 6,
        canControlDrones: true,
        bullet: {
          type: "minion",
          sizeRatio: 1,
          health: 4,
          damage: 0.7,
          speed: 0.56,
          scatterRate: 1,
          lifeLength: -1,
          absorbtionFactor: 1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Drone Damage",
        max: 7
      },
      {
        name: "Drone Health",
        max: 7
      },
      {
        name: "Drone Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 53,
    name: "",
    upgradeMessage: "",
    levelRequirement: 0,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: true
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 1,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: null,
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 54,
    name: "Skimmer",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.9,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: "launcher",
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 80,
        width: 71.39999999999999,
        delay: 0,
        reload: 4,
        recoil: 3,
        isTrapezoid: false,
        trapezoidDirection: 0,
        addon: null,
        bullet: {
          type: "skimmer",
          sizeRatio: 1,
          health: 3,
          damage: 1,
          speed: 0.5,
          scatterRate: 1,
          lifeLength: 1.3,
          absorbtionFactor: 0.1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  },
  {
    id: 55,
    name: "Rocketeer",
    upgradeMessage: "",
    levelRequirement: 45,
    upgrades: [],
    flags: {
      invisibility: false,
      zoomAbility: false,
      canClaimSquares: false,
      devOnly: false
    },
    visibilityRateShooting: 0.23,
    visibilityRateMoving: 0.08,
    invisibilityRate: 0.03,
    fieldFactor: 0.9,
    absorbtionFactor: 1,
    speed: 1,
    maxHealth: 50,
    preAddon: "launcher",
    postAddon: null,
    sides: 1,
    borderWidth: 15,
    barrels: [
      {
        angle: 0,
        offset: 0,
        size: 80,
        width: 52.5,
        delay: 0,
        reload: 4,
        recoil: 3,
        isTrapezoid: true,
        trapezoidDirection: 3.141592653589793,
        addon: null,
        bullet: {
          type: "rocket",
          sizeRatio: 1,
          health: 5,
          damage: 1,
          speed: 0.3,
          scatterRate: 1,
          lifeLength: 1,
          absorbtionFactor: 0.1
        }
      }
    ],
    stats: [
      {
        name: "Movement Speed",
        max: 7
      },
      {
        name: "Reload",
        max: 7
      },
      {
        name: "Bullet Damage",
        max: 7
      },
      {
        name: "Bullet Penetration",
        max: 7
      },
      {
        name: "Bullet Speed",
        max: 7
      },
      {
        name: "Body Damage",
        max: 7
      },
      {
        name: "Max Health",
        max: 7
      },
      {
        name: "Health Regen",
        max: 7
      }
    ]
  }
];

// src/Const/TankDefinitions.ts
var visibilityRateDamage = 0.2;
var TankDefinitions = TankDefinitions_default;
var TankDefinitions_default2 = TankDefinitions;
var TankCount = TankDefinitions.reduce((a, b) => b ? a + 1 : a, 0);
var getTankById = function(id) {
  return (id < 0 ? DevTankDefinitions_default[~id] : TankDefinitions[id]) || null;
};
var getTankByName = function(tankName) {
  return TankDefinitions.find((tank) => tank && tank.name === tankName) || DevTankDefinitions_default.find((tank) => tank && tank.name === tankName) || null;
};

// src/Const/Achievements.json
var Achievements_default = [
  {
    name: "A moment to cherish forever",
    desc: "Destroy your first tank",
    conds: [
      {
        event: "kill",
        tags: {
          "victim.isTank": true
        }
      }
    ]
  },
  {
    name: "Git gud",
    desc: "Destroy 10 tanks",
    conds: [
      {
        type: "counter",
        event: "kill",
        threshold: 10,
        tags: {
          "victim.isTank": true
        }
      }
    ]
  },
  {
    name: "Gitting gud",
    desc: "Destroy 100 tanks",
    conds: [
      {
        type: "counter",
        event: "kill",
        threshold: 100,
        tags: {
          "victim.isTank": true
        }
      }
    ]
  },
  {
    name: "Got gud",
    desc: "Destroy 1000 tanks",
    conds: [
      {
        type: "counter",
        event: "kill",
        threshold: 1e3,
        tags: {
          "victim.isTank": true
        }
      }
    ]
  },
  {
    name: "Got gudder",
    desc: "Destroy 10000 tanks",
    conds: [
      {
        type: "counter",
        event: "kill",
        threshold: 1e4,
        tags: {
          "victim.isTank": true
        }
      }
    ]
  },
  {
    name: "Starting out",
    desc: "Destroy something",
    conds: [
      {
        type: "counter",
        event: "kill",
        threshold: 1
      }
    ]
  },
  {
    name: "Getting good",
    desc: "Destroy 500 things",
    conds: [
      {
        type: "counter",
        event: "kill",
        threshold: 500
      }
    ]
  },
  {
    name: "Destroy EVERYTHING",
    desc: "Destroy 10000 things",
    conds: [
      {
        type: "counter",
        event: "kill",
        threshold: 1e4
      }
    ]
  },
  {
    name: "Nothing left to destroy...",
    desc: "Destroy 100000 things",
    conds: [
      {
        type: "counter",
        event: "kill",
        threshold: 1e5
      }
    ]
  },
  {
    name: "Gotta start somewhere",
    desc: "Destroy 10 squares",
    conds: [
      {
        type: "counter",
        event: "kill",
        tags: {
          "victim.arenaMobID": "square"
        },
        threshold: 10
      }
    ]
  },
  {
    name: "Square hater",
    desc: "Destroy 500 squares",
    conds: [
      {
        type: "counter",
        event: "kill",
        tags: {
          "victim.arenaMobID": "square"
        },
        threshold: 500
      }
    ]
  },
  {
    name: "These squares gotta go",
    desc: "Destroy 10000 squares",
    conds: [
      {
        type: "counter",
        event: "kill",
        tags: {
          "victim.arenaMobID": "square"
        },
        threshold: 1e4
      }
    ]
  },
  {
    name: "Squares are exctinct",
    desc: "Destroy 100000 squares",
    conds: [
      {
        type: "counter",
        event: "kill",
        tags: {
          "victim.arenaMobID": "square"
        },
        threshold: 1e5
      }
    ]
  },
  {
    name: "It hurts when I do this",
    desc: "Ram into something",
    conds: [
      {
        event: "kill",
        tags: {
          "weapon.isTank": true
        }
      }
    ]
  },
  {
    name: "Who needs bullets anyway",
    desc: "Ram into 100 things",
    conds: [
      {
        type: "counter",
        event: "kill",
        tags: {
          "weapon.isTank": true
        },
        threshold: 100
      }
    ]
  },
  {
    name: "Look mom, no cannons!",
    desc: "Ram into 3000 things",
    conds: [
      {
        type: "counter",
        event: "kill",
        tags: {
          "weapon.isTank": true
        },
        threshold: 3e3
      }
    ]
  },
  {
    name: "Look Grandma, no cannons!",
    desc: "Ram into 10000 things",
    conds: [
      {
        type: "counter",
        event: "kill",
        tags: {
          "weapon.isTank": true
        },
        threshold: 1e4
      }
    ]
  },
  {
    name: "They ain't a real tank",
    desc: "Destroy 100 factory drones",
    conds: [
      {
        type: "counter",
        event: "kill",
        tags: {
          "victim.arenaMobID": "factoryDrone"
        },
        threshold: 100
      }
    ]
  },
  {
    name: "2fast4u",
    desc: "Upgrade Movement Speed to its maximum value",
    conds: [
      {
        event: "statUpgraded",
        tags: {
          id: 0,
          isMaxLevel: true
        }
      }
    ]
  },
  {
    name: "Ratatatatatatatata",
    desc: "Upgrade Reload to its maximum value",
    conds: [
      {
        event: "statUpgraded",
        tags: {
          id: 1,
          isMaxLevel: true
        }
      }
    ]
  },
  {
    name: "More dangerous than it looks",
    desc: "Upgrade Bullet Damage to its maximum value",
    conds: [
      {
        event: "statUpgraded",
        tags: {
          id: 2,
          isMaxLevel: true
        }
      }
    ]
  },
  {
    name: "There's no stopping it!",
    desc: "Upgrade Bullet Penetration to its maximum value",
    conds: [
      {
        event: "statUpgraded",
        tags: {
          id: 3,
          isMaxLevel: true
        }
      }
    ]
  },
  {
    name: "Mach 4",
    desc: "Upgrade Bullet Speed to its maximum value",
    conds: [
      {
        event: "statUpgraded",
        tags: {
          id: 4,
          isMaxLevel: true
        }
      }
    ]
  },
  {
    name: "Don't touch me",
    desc: "Upgrade Body Damage to its maximum value",
    conds: [
      {
        event: "statUpgraded",
        tags: {
          id: 5,
          isMaxLevel: true
        }
      }
    ]
  },
  {
    name: "Indestructible",
    desc: "Upgrade Max Health to its maximum value",
    conds: [
      {
        event: "statUpgraded",
        tags: {
          id: 6,
          isMaxLevel: true
        }
      }
    ]
  },
  {
    name: "Self-repairing",
    desc: "Upgrade Health Regen to its maximum value",
    conds: [
      {
        event: "statUpgraded",
        tags: {
          id: 7,
          isMaxLevel: true
        }
      }
    ]
  },
  {
    name: "Fire power",
    desc: "Upgrade to Twin",
    conds: [
      {
        event: "classChange",
        tags: {
          class: 1
        }
      }
    ]
  },
  {
    name: "Eat those bullets",
    desc: "Upgrade to Machine Gun",
    conds: [
      {
        event: "classChange",
        tags: {
          class: 7
        }
      }
    ]
  },
  {
    name: "Snipin'",
    desc: "Upgrade to Sniper",
    conds: [
      {
        event: "classChange",
        tags: {
          class: 6
        }
      }
    ]
  },
  {
    name: "Ain't no one sneaking up on ME",
    desc: "Upgrade to Flank Guard",
    conds: [
      {
        event: "classChange",
        tags: {
          class: 8
        }
      }
    ]
  },
  {
    name: "Three at the same time",
    desc: "Upgrade to Triple Shot",
    conds: [
      {
        event: "classChange",
        tags: {
          class: 3
        }
      }
    ]
  },
  {
    name: "I've got places to be",
    desc: "Upgrade to Tri-Angle",
    conds: [
      {
        event: "classChange",
        tags: {
          class: 9
        }
      }
    ]
  },
  {
    name: "BOOM, you're dead",
    desc: "Upgrade to Destroyer",
    conds: [
      {
        event: "classChange",
        tags: {
          class: 10
        }
      }
    ]
  },
  {
    name: "Drones are love",
    desc: "Upgrade to Overseer",
    conds: [
      {
        event: "classChange",
        tags: {
          class: 11
        }
      }
    ]
  },
  {
    name: "C + E",
    desc: "Upgrade to Quad Tank",
    conds: [
      {
        event: "classChange",
        tags: {
          class: 4
        }
      }
    ]
  },
  {
    name: "Now you really ain't sneaking up on me",
    desc: "Upgrade to Twin Flank",
    conds: [
      {
        event: "classChange",
        tags: {
          class: 13
        }
      }
    ]
  },
  {
    name: "Insert uncreative achievement name here",
    desc: "Upgrade to Assassin",
    conds: [
      {
        event: "classChange",
        tags: {
          class: 15
        }
      }
    ]
  },
  {
    name: "Huntin'",
    desc: "Upgrade to Hunter",
    conds: [
      {
        event: "classChange",
        tags: {
          class: 19
        }
      }
    ]
  },
  {
    name: "Eat those pellets!",
    desc: "Upgrade to Gunner",
    conds: [
      {
        event: "classChange",
        tags: {
          class: 20
        }
      }
    ]
  },
  {
    name: "BUILD A WALL",
    desc: "Upgrade to Trapper",
    conds: [
      {
        event: "classChange",
        tags: {
          class: 31
        }
      }
    ]
  },
  {
    name: "Can't bother using both hands to play?",
    desc: "Upgrade to Auto 3",
    conds: [
      {
        event: "classChange",
        tags: {
          class: 41
        }
      }
    ]
  },
  {
    name: "Where did my cannon go?",
    desc: "Upgrade to Smasher",
    conds: [
      {
        event: "classChange",
        tags: {
          class: 36
        }
      }
    ]
  },
  {
    name: "Try some other classes too",
    desc: "Upgrade to Sniper 100 times",
    conds: [
      {
        event: "classChange",
        type: "counter",
        threshold: 100,
        tags: {
          class: 6
        }
      }
    ]
  },
  {
    name: "Drones are life",
    desc: "Upgrade to Overseer 100 times",
    conds: [
      {
        event: "classChange",
        type: "counter",
        threshold: 100,
        tags: {
          class: 11
        }
      }
    ]
  },
  {
    name: "That was tough",
    desc: "Kill a boss",
    conds: [
      {
        event: "kill",
        tags: {
          "victim.isBoss": true
        }
      }
    ]
  },
  {
    name: "Boss Hunter",
    desc: "Kill 10 bosses",
    conds: [
      {
        event: "kill",
        type: "counter",
        threshold: 10,
        tags: {
          "victim.isBoss": true
        }
      }
    ]
  },
  {
    name: "Eh, you're trying",
    desc: "Reach 1k points",
    conds: [
      {
        event: "score",
        tags: {
          total: ">=1000"
        }
      }
    ]
  },
  {
    name: "Starting to git gud",
    desc: "Reach 10k points",
    conds: [
      {
        event: "score",
        tags: {
          total: ">=10000"
        }
      }
    ]
  },
  {
    name: "You aren't that bad at this",
    desc: "Reach 100k points",
    conds: [
      {
        event: "score",
        tags: {
          total: ">=100000"
        }
      }
    ]
  },
  {
    name: "Okay you're pretty good",
    desc: "Reach 1m points",
    conds: [
      {
        event: "score",
        tags: {
          total: ">=1000000"
        }
      }
    ]
  },
  {
    name: "-2,147,483,647",
    desc: "???",
    conds: [
      {
        event: "score",
        tags: {
          total: ">=2147483000"
        }
      }
    ]
  },
  {
    name: "Jackpot!",
    desc: "Get 20k points in a single kill",
    conds: [
      {
        event: "score",
        tags: {
          delta: ">=20000"
        }
      }
    ]
  },
  {
    name: "LAAAAAAAAAAAAG",
    desc: "Play with over 1000 ms of latency",
    conds: [
      {
        event: "latency",
        tags: {
          value: ">=1000"
        }
      }
    ]
  },
  {
    name: "Shiny!",
    desc: "???",
    conds: [
      {
        event: "kill",
        tags: {
          "victim.isShiny": true
        }
      }
    ]
  },
  {
    name: "There are other classes?",
    desc: "Get to level 45 as a basic tank",
    conds: [
      {
        event: "levelUp",
        tags: {
          level: 45,
          class: 0
        }
      }
    ]
  }
];

// src/Const/Achievements.ts
var NAME_SEED = 170;
var DESC_SEED = 221;
var OP_EQUALS = 0;
var OP_GTE = 1;
var OP_LTE = 2;
var MurMurHash2 = (str, seed) => {
  const m = 1540483477;
  const encoder = new TextEncoder();
  const data = encoder.encode(str);
  let len = data.length;
  let h = seed ^ len;
  let i = 0;
  while (len >= 4) {
    let k = data[i] & 255 | (data[++i] & 255) << 8 | (data[++i] & 255) << 16 | (data[++i] & 255) << 24;
    k = (k & 65535) * m + (((k >>> 16) * m & 65535) << 16);
    k ^= k >>> 24;
    k = (k & 65535) * m + (((k >>> 16) * m & 65535) << 16);
    h = (h & 65535) * m + (((h >>> 16) * m & 65535) << 16) ^ k;
    len -= 4;
    ++i;
  }
  switch (len) {
    case 3:
      h ^= (data[i + 2] & 255) << 16;
    case 2:
      h ^= (data[i + 1] & 255) << 8;
    case 1:
      h ^= data[i] & 255;
      h = (h & 65535) * m + (((h >>> 16) * m & 65535) << 16);
  }
  h ^= h >>> 13;
  h = (h & 65535) * m + (((h >>> 16) * m & 65535) << 16);
  h ^= h >>> 15;
  return h >>> 0;
};
var createAchievementHash = (a) => {
  return `${MurMurHash2(a.name, NAME_SEED).toString(16)}${MurMurHash2(a.desc, DESC_SEED).toString(16)}_1`;
};
var compileConds = (conds) => {
  for (const c of conds) {
    const tags = c.tags;
    for (const key in tags) {
      const value = tags[key];
      if (key === "total" || key === "value" || key === "delta") {
        tags[key] = parseInt(value.slice(2));
        const op = value.slice(0, 2);
        switch (op) {
          case "==":
            c.op = OP_EQUALS;
            break;
          case ">=":
            c.op = OP_GTE;
            break;
          case "<=":
            c.op = OP_LTE;
            break;
          default:
            throw new Error(`Invalid operation: ${op}`);
        }
      }
    }
  }
  return conds;
};
var compileAchievement = (a) => {
  return {
    ...a,
    hash: createAchievementHash(a),
    conds: compileConds(a.conds)
  };
};
var Achievements = Achievements_default.map((a) => compileAchievement(a));
var Achievements_default2 = Achievements;
var achievementEventMap = Achievements.reduce((map, a) => {
  for (const c of a.conds) {
    const byEvent = map.get(c.event);
    if (!byEvent) {
      map.set(c.event, [a]);
      continue;
    }
    byEvent.push(a);
  }
  return map;
}, /* @__PURE__ */ new Map());
var sendAchievementEvent = (client, event, data) => {
  if (!enableAchievements) return;
  const completed = [];
  const achievements = achievementEventMap.get(event);
  if (!achievements) return;
  for (const a of achievements) {
    if (checkCondition(a, data)) {
      completed.push(a.hash);
    }
  }
  if (completed.length) {
    client.giveAchievements(completed);
  }
};
var checkCondition = (achievement, data) => {
  const conds = achievement.conds;
  return conds.every((condition) => parseCondition(condition, data));
};
var parseCondition = (conds, data) => {
  if (!conds) return true;
  const tags = conds.tags;
  for (const key in tags) {
    const value = tags[key];
    const givenValue = data[key];
    if (givenValue === void 0 || givenValue === null) {
      return false;
    }
    if (key === "total" || key === "value" || key === "delta") {
      const op = conds.op;
      switch (op) {
        case OP_EQUALS:
          if (givenValue !== value) return false;
          break;
        case OP_GTE:
          if (givenValue < value) return false;
          break;
        case OP_LTE:
          if (givenValue > value) return false;
          break;
      }
    } else {
      if (givenValue !== value) {
        return false;
      }
    }
  }
  return true;
};
var sendAchievements = (client, hashes) => {
  if (client.terminated) return;
  const w = client.write();
  w.u8(8 /* Achievement */);
  w.vu(hashes.length);
  for (let i = 0; i < hashes.length; ++i) {
    w.stringNT(hashes[i]);
  }
  w.send();
};
var getAchievementByName = (name) => {
  return Achievements.find((a) => a.name === name) || null;
};

// src/Entity/Tank/TankBody.ts
var TankBody = class _TankBody extends LivingEntity {
  constructor(game, camera, inputs) {
    super(game);
    /** Always existant name field group, present on all tanks. */
    this.nameData = new NameGroup(this);
    /** Always existant score field group, present on all tanks. */
    this.scoreData = new ScoreGroup(this);
    /** The tank's barrels, if any. */
    this.barrels = [];
    /** The tank's addons, if any. */
    this.addons = [];
    /** Size of the tank at level 1. Defined by tank loader.  */
    this.baseSize = 50;
    /** The definition of the currentTank */
    this.definition = getTankById(0 /* Basic */);
    /** Reload time base, used for barrel's reloads. */
    this.reloadTime = 15;
    /** The current tank definition / tank id. */
    this._currentTank = 0 /* Basic */;
    /** Sets tanks to be invulnerable - example, godmode, or AC */
    this.isInvulnerable = false;
    this.cameraEntity = camera;
    this.inputs = inputs;
    this.physicsData.values.size = 50;
    this.physicsData.values.sides = 1;
    this.styleData.values.color = 2 /* Tank */;
    this.relationsData.values.team = camera;
    this.relationsData.values.owner = camera;
    this.cameraEntity.cameraData.spawnTick = game.tick;
    this.cameraEntity.cameraData.flags |= 2 /* showingDeathStats */;
    this.cameraEntity.cameraData.killedBy = "";
    this.styleData.values.flags |= 4 /* isFlashing */;
    this.damageReduction = 0;
    if (this.game.playersOnMap) this.setGlobalEntity();
    this.damagePerTick = 5;
    this.maxDamageMultiplier = 6;
    this.setTank(0 /* Basic */);
    this.entityTags |= 2 /* isTank */;
  }
  static isTank(entity) {
    if (!ObjectEntity.isObject(entity)) return false;
    return !!(entity.entityTags & 2 /* isTank */);
  }
  /** The current tank type / tank id. */
  get currentTank() {
    return this._currentTank;
  }
  /** This method allows for changing the current tank. */
  setTank(id) {
    for (let i = 0; i < this.children.length; ++i) {
      this.children[i].isChild = false;
      this.children[i].delete();
    }
    this.children = [];
    this.barrels = [];
    this.addons = [];
    const tank = getTankById(id);
    const camera = this.cameraEntity;
    if (!tank) throw new TypeError(`Invalid tank ID: ${tank}`);
    this.definition = tank;
    if (!Entity.exists(camera)) throw new Error("No camera");
    this.physicsData.sides = tank.sides;
    this.styleData.opacity = 1;
    for (let i = 0; i < StatCount; ++i) {
      const { name, max } = tank.stats[i];
      camera.cameraData.statLimits[i] = max;
      camera.cameraData.statNames[i] = name;
      if (camera.cameraData.statLevels[i] > max) {
        camera.cameraData.statsAvailable += camera.cameraData.statLevels[i] - (camera.cameraData.statLevels[i] = max);
      }
    }
    this.baseSize = tank.baseSizeOverride ?? tank.sides === 4 ? Math.SQRT2 * 32.5 : tank.sides === 16 ? Math.SQRT2 * 25 : 50;
    this.physicsData.size = this.baseSize * this.scaleFactor;
    this.physicsData.absorbtionFactor = this.isInvulnerable ? 0 : tank.absorbtionFactor;
    if (tank.absorbtionFactor === 0) this.positionData.flags |= 2 /* canMoveThroughWalls */;
    else if (this.positionData.flags & 2 /* canMoveThroughWalls */) this.positionData.flags ^= 2 /* canMoveThroughWalls */;
    camera.cameraData.tank = this._currentTank = id;
    const preAddon = tank.preAddon;
    if (preAddon) {
      const AddonConstructor = AddonById[preAddon];
      if (AddonConstructor) this.addons.push(new AddonConstructor(this));
    }
    for (const barrel of tank.barrels) {
      this.barrels.push(new Barrel(this, barrel));
    }
    const postAddon = tank.postAddon;
    if (postAddon) {
      const AddonConstructor = AddonById[postAddon];
      if (AddonConstructor) this.addons.push(new AddonConstructor(this));
    }
    this.cameraEntity.cameraData.tankOverride = tank.name;
    camera.setFieldFactor(tank.fieldFactor);
    this.scale(1);
    this.calculateStatData();
    const client = camera.getClient();
    if (client) {
      if (tank.upgradeMessage) client.notify(tank.upgradeMessage, 0, 1e4);
      if (this.game.enableAchievements) {
        sendAchievementEvent(client, "classChange", {
          "class": id
        });
      }
    }
  }
  /** See LivingEntity.onKill */
  onKill(entity, weapon) {
    if (Entity.exists(this.cameraEntity.cameraData.values.player) && entity !== this) {
      this.cameraEntity.addScore(entity.scoreReward);
    }
    const client = this.cameraEntity.getClient();
    if (client) {
      if (entity.nameData && !(entity.nameData.values.flags & 1 /* hiddenName */)) {
        client.notify(`You've killed ${entity.nameData.values.name || "an unnamed tank"}`);
      }
      if (this.game.enableAchievements) {
        const victimIsTank = _TankBody.isTank(entity);
        sendAchievementEvent(client, "kill", {
          "weapon.isTank": _TankBody.isTank(weapon),
          "victim.arenaMobID": entity.arenaMobID,
          "victim.isTank": victimIsTank,
          "victim.isBoss": AbstractBoss.isBoss(entity),
          "victim.isShiny": !!(entity.entityTags & 16 /* isShiny */),
          "class": this.currentTank,
          "victim.class": victimIsTank ? entity.currentTank : -1
        });
      }
    }
    if (entity.arenaMobID === "square" && this.definition.flags.canClaimSquares && this.barrels.length) {
      const MAX_DRONES_PER_BARREL = 11 + this.cameraEntity.cameraData.values.statLevels.values[1 /* Reload */];
      const barrelsToShoot = this.barrels.filter((e) => e.definition.bullet.type === "necrodrone" && e.droneCount < MAX_DRONES_PER_BARREL);
      if (barrelsToShoot.length) {
        const barrelToShoot = randomFrom(barrelsToShoot);
        entity.destroy(true);
        if (entity.deletionAnimation) {
          entity.deletionAnimation.frame = 0;
          entity.styleData.opacity = 1;
          entity.healthData.flags = 1 /* hiddenHealthbar */;
        }
        const sunchip = NecromancerSquare.fromShape(barrelToShoot, this, this.definition, entity);
      }
    }
  }
  /** See TankBody.isInvulnerable */
  setInvulnerability(invulnerable) {
    if (this.styleData.flags & 4 /* isFlashing */) this.styleData.flags ^= 4 /* isFlashing */;
    if (this.isInvulnerable === invulnerable) return;
    if (invulnerable) {
      this.damageReduction = 0;
      this.physicsData.absorbtionFactor = 0;
    } else {
      this.damageReduction = 1;
      this.physicsData.absorbtionFactor = this.definition.absorbtionFactor;
    }
    this.isInvulnerable = invulnerable;
  }
  /** See LivingEntity.receiveDamage */
  receiveDamage(source, amount) {
    if (amount > 0 && this.damageReduction !== 0) {
      if (this.game.tick !== this.lastDamageTick && this.styleData.values.opacity < 1) {
        this.styleData.opacity += visibilityRateDamage;
      }
      if (this.styleData.values.opacity > 1) this.styleData.opacity = 1;
    }
    super.receiveDamage(source, amount);
  }
  calculateStatData() {
    this.damagePerTick = this.cameraEntity.cameraData.statLevels[5 /* BodyDamage */] + 5 + (this.definition.bodyDamage ?? 0);
    const maxHealthCache = this.healthData.values.maxHealth;
    this.healthData.maxHealth = this.definition.maxHealth + 2 * (this.cameraEntity.cameraData.values.level - 1) + this.cameraEntity.cameraData.values.statLevels.values[6 /* MaxHealth */] * 20;
    if (this.healthData.values.health === maxHealthCache) this.healthData.health = this.healthData.maxHealth;
    else if (this.healthData.values.maxHealth !== maxHealthCache) {
      this.healthData.health *= this.healthData.values.maxHealth / maxHealthCache;
    }
    this.regenPerTick = (this.healthData.values.maxHealth * 4 * this.cameraEntity.cameraData.values.statLevels.values[7 /* HealthRegen */] + this.healthData.values.maxHealth) / 25e3;
    this.reloadTime = 15 * Math.pow(0.914, this.cameraEntity.cameraData.values.statLevels.values[1 /* Reload */]);
    this.cameraEntity.cameraData.movementSpeed = this.definition.speed * 2.55 * Math.pow(1.07, this.cameraEntity.cameraData.values.statLevels.values[0 /* MovementSpeed */]) / Math.pow(1.015, this.cameraEntity.cameraData.values.level - 1);
    for (const barrel of this.barrels) barrel.calculateStatData();
  }
  /** See LivingEntity.onDeath */
  onDeath(killer) {
    const client = this.cameraEntity.getClient();
    if (!client) return this.cameraEntity.delete();
    if (!(this.cameraEntity.cameraData.player === this)) return;
    this.cameraEntity.spectatee = killer;
    this.cameraEntity.cameraData.killedBy = killer.nameData && killer.nameData.values.name || "";
  }
  /** Destroys the tank body. Extends LivivingEntity.destroy(animate); */
  destroy(animate = true) {
    if (!animate && Entity.exists(this.cameraEntity)) {
      if (this.cameraEntity.cameraData.player === this) {
        this.cameraEntity.cameraData.deathTick = this.game.tick;
        this.cameraEntity.cameraData.respawnLevel = Math.min(Math.max(this.cameraEntity.cameraData.values.level - 1, 1), Math.floor(Math.sqrt(this.cameraEntity.cameraData.values.level) * 3.2796));
      }
      this.barrels = [];
      this.addons = [];
    }
    super.destroy(animate);
  }
  delete() {
    if (this.cameraEntity.cameraData.values.player === this) this.cameraEntity.cameraData.FOV = 0.4;
    super.delete();
  }
  tick(tick) {
    this.positionData.angle = Math.atan2(this.inputs.mouse.y - this.positionData.values.y, this.inputs.mouse.x - this.positionData.values.x);
    if (this.isInvulnerable) {
      if (this.game.clients.size !== 1 || this.game.arena.isOpen() === false) {
        const client = this.cameraEntity.getClient();
        if (client && client.accessLevel < 3 /* FullAccess */) this.setInvulnerability(false);
      }
    }
    if (this.deletionAnimation || this.inputs.deleted) this.regenPerTick = 0;
    super.tick(tick);
    if (this.deletionAnimation) return;
    if (this.inputs.deleted) {
      if (this.cameraEntity.cameraData.values.level <= 5) return this.destroy();
      this.lastDamageTick = tick;
      this.healthData.health -= 2 + this.healthData.values.maxHealth / 500;
      if (this.isInvulnerable) this.setInvulnerability(false);
      if (this.styleData.values.flags & 4 /* isFlashing */) {
        this.styleData.flags ^= 4 /* isFlashing */;
        this.damageReduction = 1;
      }
      return;
    }
    if (this.definition.flags.zoomAbility && this.inputs.flags & 128 /* rightclick */) {
      if (!(this.cameraEntity.cameraData.values.flags & 1 /* usesCameraCoords */)) {
        const angle = Math.atan2(this.inputs.mouse.y - this.positionData.values.y, this.inputs.mouse.x - this.positionData.values.x);
        this.cameraEntity.cameraData.cameraX = Math.cos(angle) * 1500 + this.positionData.values.x;
        this.cameraEntity.cameraData.cameraY = Math.sin(angle) * 1500 + this.positionData.values.y;
        this.cameraEntity.cameraData.flags |= 1 /* usesCameraCoords */;
      }
    } else if (this.cameraEntity.cameraData.values.flags & 1 /* usesCameraCoords */) this.cameraEntity.cameraData.flags ^= 1 /* usesCameraCoords */;
    if (this.definition.flags.invisibility) {
      if (this.inputs.flags & 1 /* leftclick */) this.styleData.opacity += this.definition.visibilityRateShooting;
      if (this.inputs.flags & (2 /* up */ | 8 /* down */ | 4 /* left */ | 16 /* right */) || this.inputs.movement.x || this.inputs.movement.y) this.styleData.opacity += this.definition.visibilityRateMoving;
      this.styleData.opacity -= this.definition.invisibilityRate;
      this.styleData.opacity = constrain(this.styleData.values.opacity, 0, 1);
    }
    if (this.styleData.values.flags & 4 /* isFlashing */ && (this.game.tick >= this.cameraEntity.cameraData.values.spawnTick + 374 || this.inputs.attemptingShot() || this.inputs.movement.magnitude > 0)) {
      this.styleData.flags ^= 4 /* isFlashing */;
      this.damageReduction = 1;
    }
    if (this.definition.sides === 2) {
      this.physicsData.width = this.physicsData.size * (this.definition.widthRatio ?? 1);
      if (this.definition.flags.displayAsTrapezoid === true) this.physicsData.flags |= 1 /* isTrapezoid */;
    } else if (this.definition.flags.displayAsStar === true) this.styleData.flags |= 16 /* isStar */;
    this.velocity.add({
      x: this.inputs.movement.x * this.cameraEntity.cameraData.values.movementSpeed,
      y: this.inputs.movement.y * this.cameraEntity.cameraData.values.movementSpeed
    });
    this.inputs.movement.set({
      x: 0,
      y: 0
    });
  }
};

// src/Native/UpcreateCompiler.ts
var compileCreation = (camera, w, entity) => {
  w.entid(entity).u8(1);
  const hasRelations = !!entity.relationsData;
  const hasBarrel = !!entity.barrelData;
  const hasPhysics = !!entity.physicsData;
  const hasHealth = !!entity.healthData;
  const hasArena = !!entity.arenaData;
  const hasName = !!entity.nameData;
  const hasCamera = !!entity.cameraData;
  const hasPosition = !!entity.positionData;
  const hasStyle = !!entity.styleData;
  const hasScore = !!entity.scoreData;
  const hasTeam = !!entity.teamData;
  let at = -1;
  if (hasRelations) {
    w.u8(0 - at ^ 1);
    at = 0;
  }
  ;
  if (hasBarrel) {
    w.u8(2 - at ^ 1);
    at = 2;
  }
  ;
  if (hasPhysics) {
    w.u8(3 - at ^ 1);
    at = 3;
  }
  ;
  if (hasHealth) {
    w.u8(4 - at ^ 1);
    at = 4;
  }
  ;
  if (hasArena) {
    w.u8(7 - at ^ 1);
    at = 7;
  }
  ;
  if (hasName) {
    w.u8(8 - at ^ 1);
    at = 8;
  }
  ;
  if (hasCamera) {
    w.u8(9 - at ^ 1);
    at = 9;
  }
  ;
  if (hasPosition) {
    w.u8(10 - at ^ 1);
    at = 10;
  }
  ;
  if (hasStyle) {
    w.u8(11 - at ^ 1);
    at = 11;
  }
  ;
  if (hasScore) {
    w.u8(13 - at ^ 1);
    at = 13;
  }
  ;
  if (hasTeam) {
    w.u8(14 - at ^ 1);
    at = 14;
  }
  ;
  w.u8(1);
  if (hasPosition) w.vi(entity.positionData.values.y);
  if (hasPosition) w.vi(entity.positionData.values.x);
  if (hasPosition) w.float64Precision(entity.positionData.values.angle);
  if (hasPhysics) w.float(entity.physicsData.values.size);
  if (hasCamera) w.entid(entity.cameraData.values.player);
  if (hasArena) w.vu(entity.arenaData.values.flags);
  if (hasStyle) w.vu(entity.styleData.values.color === 2 /* Tank */ && !(entity.relationsData && entity.relationsData.values.team === (camera.cameraData.values.player && camera.cameraData.values.player.relationsData && camera.cameraData.values.player.relationsData.values.team)) ? 15 /* EnemyTank */ : entity.styleData.values.color);
  if (hasArena) for (at = 0; at < 10; ++at) w.vu(entity.arenaData.values.scoreboardColors.values[at]);
  if (hasCamera) w.stringNT(entity.cameraData.values.killedBy);
  if (hasArena) w.vi(entity.arenaData.values.playersNeeded);
  if (hasPhysics) w.vu(entity.physicsData.values.sides);
  if (hasTeam) w.vu(entity.teamData.values.flags);
  if (hasHealth) w.vu(entity.healthData.values.flags);
  if (hasArena) for (at = 0; at < 10; ++at) w.vi(entity.arenaData.values.scoreboardTanks.values[at]);
  if (hasCamera) w.vi(entity.cameraData.values.respawnLevel);
  if (hasCamera) w.float(entity.cameraData.values.levelbarProgress);
  if (hasCamera) w.vi(entity.cameraData.values.spawnTick);
  if (hasPhysics) w.float(entity.physicsData.values.absorbtionFactor);
  if (hasArena) w.float(entity.arenaData.values.leaderX);
  if (hasHealth) w.float(entity.healthData.values.maxHealth);
  if (hasStyle) w.vu(entity.styleData.values.flags);
  if (hasBarrel) w.float(entity.barrelData.values.trapezoidDirection);
  if (hasPosition) w.vu(entity.positionData.values.flags);
  if (hasArena) for (at = 0; at < 10; ++at) w.stringNT(entity.arenaData.values.scoreboardNames.values[at]);
  if (hasCamera) w.float(entity.cameraData.values.score);
  if (hasTeam) w.float(entity.teamData.values.mothershipY);
  if (hasArena) for (at = 0; at < 10; ++at) w.stringNT(entity.arenaData.values.scoreboardSuffixes.values[at]);
  if (hasName) w.vu(entity.nameData.values.flags);
  if (hasCamera) w.float(entity.cameraData.values.movementSpeed);
  if (hasArena) w.float(entity.arenaData.values.leaderY);
  if (hasArena) w.float(entity.arenaData.values.bottomY);
  if (hasRelations) w.entid(entity.relationsData.values.team);
  if (hasCamera) w.vi(entity.cameraData.values.level);
  if (hasTeam) w.vu(entity.teamData.values.teamColor);
  if (hasCamera) w.float(entity.cameraData.values.FOV);
  if (hasCamera) for (at = 0; at < 8; ++at) w.vi(entity.cameraData.values.statLimits.values[at]);
  if (hasArena) w.float(entity.arenaData.values.leftX);
  if (hasArena) for (at = 0; at < 10; ++at) w.float(entity.arenaData.values.scoreboardScores.values[at]);
  if (hasCamera) for (at = 0; at < 8; ++at) w.vi(entity.cameraData.values.statLevels.values[at]);
  if (hasCamera) w.stringNT(entity.cameraData.values.tankOverride);
  if (hasCamera) w.vi(entity.cameraData.values.tank);
  if (hasStyle) w.float64Precision(entity.styleData.values.borderWidth);
  if (hasCamera) w.vi(entity.cameraData.values.deathTick);
  if (hasPhysics) w.float(entity.physicsData.values.width);
  if (hasCamera) w.vi(entity.cameraData.values.statsAvailable);
  if (hasBarrel) w.vu(entity.barrelData.values.flags);
  if (hasCamera) w.float(entity.cameraData.values.levelbarMax);
  if (hasName) w.stringNT(entity.nameData.values.name);
  if (hasRelations) w.entid(entity.relationsData.values.owner);
  if (hasHealth) w.float(entity.healthData.values.health);
  if (hasCamera) w.float(entity.cameraData.values.cameraY);
  if (hasStyle) w.float(entity.styleData.values.opacity);
  if (hasBarrel) w.float(entity.barrelData.values.reloadTime);
  if (hasCamera) for (at = 0; at < 8; ++at) w.stringNT(entity.cameraData.values.statNames.values[at]);
  if (hasCamera) w.float(entity.cameraData.values.cameraX);
  if (hasTeam) w.float(entity.teamData.values.mothershipX);
  if (hasCamera) w.vu(entity.cameraData.values.unusedClientId);
  if (hasRelations) w.entid(entity.relationsData.values.parent);
  if (hasStyle) w.vu(entity.styleData.values.zIndex);
  if (hasCamera) w.vu(entity.cameraData.values.flags);
  if (hasArena) w.float(entity.arenaData.values.rightX);
  if (hasPhysics) w.float(entity.physicsData.values.pushFactor);
  if (hasPhysics) w.vu(entity.physicsData.values.flags);
  if (hasArena) w.vu(entity.arenaData.values.scoreboardAmount);
  if (hasArena) w.float(entity.arenaData.values.ticksUntilStart);
  if (hasArena) w.float(entity.arenaData.values.topY);
  if (hasScore) w.float(entity.scoreData.values.score);
};
var compileUpdate = (camera, w, entity) => {
  w.entid(entity).raw(0, 1);
  const hasRelations = !!entity.relationsData;
  const hasBarrel = !!entity.barrelData;
  const hasPhysics = !!entity.physicsData;
  const hasHealth = !!entity.healthData;
  const hasArena = !!entity.arenaData;
  const hasName = !!entity.nameData;
  const hasCamera = !!entity.cameraData;
  const hasPosition = !!entity.positionData;
  const hasStyle = !!entity.styleData;
  const hasScore = !!entity.scoreData;
  const hasTeam = !!entity.teamData;
  let at = -1;
  if (hasPosition) {
    if (entity.positionData.state[1]) {
      w.u8(0 - at ^ 1);
      at = 0;
      w.vi(entity.positionData.values.y);
    }
  }
  ;
  if (hasPosition) {
    if (entity.positionData.state[0]) {
      w.u8(1 - at ^ 1);
      at = 1;
      w.vi(entity.positionData.values.x);
    }
  }
  ;
  if (hasPosition) {
    if (entity.positionData.state[2]) {
      w.u8(2 - at ^ 1);
      at = 2;
      w.float64Precision(entity.positionData.values.angle);
    }
  }
  ;
  if (hasPhysics) {
    if (entity.physicsData.state[2]) {
      w.u8(3 - at ^ 1);
      at = 3;
      w.float(entity.physicsData.values.size);
    }
  }
  ;
  if (hasCamera) {
    if (entity.cameraData.state[2]) {
      w.u8(4 - at ^ 1);
      at = 4;
      w.entid(entity.cameraData.values.player);
    }
  }
  ;
  if (hasArena) {
    if (entity.arenaData.state[0]) {
      w.u8(5 - at ^ 1);
      at = 5;
      w.vu(entity.arenaData.values.flags);
    }
  }
  ;
  if (hasStyle) {
    if (entity.styleData.state[1]) {
      w.u8(6 - at ^ 1);
      at = 6;
      w.vu(entity.styleData.values.color === 2 /* Tank */ && !(entity.relationsData && entity.relationsData.values.team === (camera.cameraData.values.player && camera.cameraData.values.player.relationsData && camera.cameraData.values.player.relationsData.values.team)) ? 15 /* EnemyTank */ : entity.styleData.values.color);
    }
  }
  ;
  if (hasArena) {
    if (entity.arenaData.state[8]) {
      w.u8(7 - at ^ 1);
      at = -1;
      if (entity.arenaData.values.scoreboardColors.state[0]) {
        w.u8(0 - at ^ 1);
        w.vu(entity.arenaData.values.scoreboardColors.values[0]);
        at = 0;
      }
      if (entity.arenaData.values.scoreboardColors.state[1]) {
        w.u8(1 - at ^ 1);
        w.vu(entity.arenaData.values.scoreboardColors.values[1]);
        at = 1;
      }
      if (entity.arenaData.values.scoreboardColors.state[2]) {
        w.u8(2 - at ^ 1);
        w.vu(entity.arenaData.values.scoreboardColors.values[2]);
        at = 2;
      }
      if (entity.arenaData.values.scoreboardColors.state[3]) {
        w.u8(3 - at ^ 1);
        w.vu(entity.arenaData.values.scoreboardColors.values[3]);
        at = 3;
      }
      if (entity.arenaData.values.scoreboardColors.state[4]) {
        w.u8(4 - at ^ 1);
        w.vu(entity.arenaData.values.scoreboardColors.values[4]);
        at = 4;
      }
      if (entity.arenaData.values.scoreboardColors.state[5]) {
        w.u8(5 - at ^ 1);
        w.vu(entity.arenaData.values.scoreboardColors.values[5]);
        at = 5;
      }
      if (entity.arenaData.values.scoreboardColors.state[6]) {
        w.u8(6 - at ^ 1);
        w.vu(entity.arenaData.values.scoreboardColors.values[6]);
        at = 6;
      }
      if (entity.arenaData.values.scoreboardColors.state[7]) {
        w.u8(7 - at ^ 1);
        w.vu(entity.arenaData.values.scoreboardColors.values[7]);
        at = 7;
      }
      if (entity.arenaData.values.scoreboardColors.state[8]) {
        w.u8(8 - at ^ 1);
        w.vu(entity.arenaData.values.scoreboardColors.values[8]);
        at = 8;
      }
      if (entity.arenaData.values.scoreboardColors.state[9]) {
        w.u8(9 - at ^ 1);
        w.vu(entity.arenaData.values.scoreboardColors.values[9]);
        at = 9;
      }
      w.u8(1);
      at = 7;
    }
  }
  ;
  if (hasCamera) {
    if (entity.cameraData.state[16]) {
      w.u8(8 - at ^ 1);
      at = 8;
      w.stringNT(entity.cameraData.values.killedBy);
    }
  }
  ;
  if (hasArena) {
    if (entity.arenaData.state[13]) {
      w.u8(9 - at ^ 1);
      at = 9;
      w.vi(entity.arenaData.values.playersNeeded);
    }
  }
  ;
  if (hasPhysics) {
    if (entity.physicsData.state[1]) {
      w.u8(10 - at ^ 1);
      at = 10;
      w.vu(entity.physicsData.values.sides);
    }
  }
  ;
  if (hasTeam) {
    if (entity.teamData.state[3]) {
      w.u8(11 - at ^ 1);
      at = 11;
      w.vu(entity.teamData.values.flags);
    }
  }
  ;
  if (hasHealth) {
    if (entity.healthData.state[0]) {
      w.u8(12 - at ^ 1);
      at = 12;
      w.vu(entity.healthData.values.flags);
    }
  }
  ;
  if (hasArena) {
    if (entity.arenaData.state[10]) {
      w.u8(13 - at ^ 1);
      at = -1;
      if (entity.arenaData.values.scoreboardTanks.state[0]) {
        w.u8(0 - at ^ 1);
        w.vi(entity.arenaData.values.scoreboardTanks.values[0]);
        at = 0;
      }
      if (entity.arenaData.values.scoreboardTanks.state[1]) {
        w.u8(1 - at ^ 1);
        w.vi(entity.arenaData.values.scoreboardTanks.values[1]);
        at = 1;
      }
      if (entity.arenaData.values.scoreboardTanks.state[2]) {
        w.u8(2 - at ^ 1);
        w.vi(entity.arenaData.values.scoreboardTanks.values[2]);
        at = 2;
      }
      if (entity.arenaData.values.scoreboardTanks.state[3]) {
        w.u8(3 - at ^ 1);
        w.vi(entity.arenaData.values.scoreboardTanks.values[3]);
        at = 3;
      }
      if (entity.arenaData.values.scoreboardTanks.state[4]) {
        w.u8(4 - at ^ 1);
        w.vi(entity.arenaData.values.scoreboardTanks.values[4]);
        at = 4;
      }
      if (entity.arenaData.values.scoreboardTanks.state[5]) {
        w.u8(5 - at ^ 1);
        w.vi(entity.arenaData.values.scoreboardTanks.values[5]);
        at = 5;
      }
      if (entity.arenaData.values.scoreboardTanks.state[6]) {
        w.u8(6 - at ^ 1);
        w.vi(entity.arenaData.values.scoreboardTanks.values[6]);
        at = 6;
      }
      if (entity.arenaData.values.scoreboardTanks.state[7]) {
        w.u8(7 - at ^ 1);
        w.vi(entity.arenaData.values.scoreboardTanks.values[7]);
        at = 7;
      }
      if (entity.arenaData.values.scoreboardTanks.state[8]) {
        w.u8(8 - at ^ 1);
        w.vi(entity.arenaData.values.scoreboardTanks.values[8]);
        at = 8;
      }
      if (entity.arenaData.values.scoreboardTanks.state[9]) {
        w.u8(9 - at ^ 1);
        w.vi(entity.arenaData.values.scoreboardTanks.values[9]);
        at = 9;
      }
      w.u8(1);
      at = 13;
    }
  }
  ;
  if (hasCamera) {
    if (entity.cameraData.state[15]) {
      w.u8(14 - at ^ 1);
      at = 14;
      w.vi(entity.cameraData.values.respawnLevel);
    }
  }
  ;
  if (hasCamera) {
    if (entity.cameraData.state[6]) {
      w.u8(15 - at ^ 1);
      at = 15;
      w.float(entity.cameraData.values.levelbarProgress);
    }
  }
  ;
  if (hasCamera) {
    if (entity.cameraData.state[17]) {
      w.u8(16 - at ^ 1);
      at = 16;
      w.vi(entity.cameraData.values.spawnTick);
    }
  }
  ;
  if (hasPhysics) {
    if (entity.physicsData.state[4]) {
      w.u8(17 - at ^ 1);
      at = 17;
      w.float(entity.physicsData.values.absorbtionFactor);
    }
  }
  ;
  if (hasArena) {
    if (entity.arenaData.state[11]) {
      w.u8(18 - at ^ 1);
      at = 18;
      w.float(entity.arenaData.values.leaderX);
    }
  }
  ;
  if (hasHealth) {
    if (entity.healthData.state[2]) {
      w.u8(19 - at ^ 1);
      at = 19;
      w.float(entity.healthData.values.maxHealth);
    }
  }
  ;
  if (hasStyle) {
    if (entity.styleData.state[0]) {
      w.u8(20 - at ^ 1);
      at = 20;
      w.vu(entity.styleData.values.flags);
    }
  }
  ;
  if (hasBarrel) {
    if (entity.barrelData.state[2]) {
      w.u8(22 - at ^ 1);
      at = 22;
      w.float(entity.barrelData.values.trapezoidDirection);
    }
  }
  ;
  if (hasPosition) {
    if (entity.positionData.state[3]) {
      w.u8(23 - at ^ 1);
      at = 23;
      w.vu(entity.positionData.values.flags);
    }
  }
  ;
  if (hasArena) {
    if (entity.arenaData.state[6]) {
      w.u8(24 - at ^ 1);
      at = -1;
      if (entity.arenaData.values.scoreboardNames.state[0]) {
        w.u8(0 - at ^ 1);
        w.stringNT(entity.arenaData.values.scoreboardNames.values[0]);
        at = 0;
      }
      if (entity.arenaData.values.scoreboardNames.state[1]) {
        w.u8(1 - at ^ 1);
        w.stringNT(entity.arenaData.values.scoreboardNames.values[1]);
        at = 1;
      }
      if (entity.arenaData.values.scoreboardNames.state[2]) {
        w.u8(2 - at ^ 1);
        w.stringNT(entity.arenaData.values.scoreboardNames.values[2]);
        at = 2;
      }
      if (entity.arenaData.values.scoreboardNames.state[3]) {
        w.u8(3 - at ^ 1);
        w.stringNT(entity.arenaData.values.scoreboardNames.values[3]);
        at = 3;
      }
      if (entity.arenaData.values.scoreboardNames.state[4]) {
        w.u8(4 - at ^ 1);
        w.stringNT(entity.arenaData.values.scoreboardNames.values[4]);
        at = 4;
      }
      if (entity.arenaData.values.scoreboardNames.state[5]) {
        w.u8(5 - at ^ 1);
        w.stringNT(entity.arenaData.values.scoreboardNames.values[5]);
        at = 5;
      }
      if (entity.arenaData.values.scoreboardNames.state[6]) {
        w.u8(6 - at ^ 1);
        w.stringNT(entity.arenaData.values.scoreboardNames.values[6]);
        at = 6;
      }
      if (entity.arenaData.values.scoreboardNames.state[7]) {
        w.u8(7 - at ^ 1);
        w.stringNT(entity.arenaData.values.scoreboardNames.values[7]);
        at = 7;
      }
      if (entity.arenaData.values.scoreboardNames.state[8]) {
        w.u8(8 - at ^ 1);
        w.stringNT(entity.arenaData.values.scoreboardNames.values[8]);
        at = 8;
      }
      if (entity.arenaData.values.scoreboardNames.state[9]) {
        w.u8(9 - at ^ 1);
        w.stringNT(entity.arenaData.values.scoreboardNames.values[9]);
        at = 9;
      }
      w.u8(1);
      at = 24;
    }
  }
  ;
  if (hasCamera) {
    if (entity.cameraData.state[14]) {
      w.u8(25 - at ^ 1);
      at = 25;
      w.float(entity.cameraData.values.score);
    }
  }
  ;
  if (hasTeam) {
    if (entity.teamData.state[2]) {
      w.u8(26 - at ^ 1);
      at = 26;
      w.float(entity.teamData.values.mothershipY);
    }
  }
  ;
  if (hasArena) {
    if (entity.arenaData.state[9]) {
      w.u8(27 - at ^ 1);
      at = -1;
      if (entity.arenaData.values.scoreboardSuffixes.state[0]) {
        w.u8(0 - at ^ 1);
        w.stringNT(entity.arenaData.values.scoreboardSuffixes.values[0]);
        at = 0;
      }
      if (entity.arenaData.values.scoreboardSuffixes.state[1]) {
        w.u8(1 - at ^ 1);
        w.stringNT(entity.arenaData.values.scoreboardSuffixes.values[1]);
        at = 1;
      }
      if (entity.arenaData.values.scoreboardSuffixes.state[2]) {
        w.u8(2 - at ^ 1);
        w.stringNT(entity.arenaData.values.scoreboardSuffixes.values[2]);
        at = 2;
      }
      if (entity.arenaData.values.scoreboardSuffixes.state[3]) {
        w.u8(3 - at ^ 1);
        w.stringNT(entity.arenaData.values.scoreboardSuffixes.values[3]);
        at = 3;
      }
      if (entity.arenaData.values.scoreboardSuffixes.state[4]) {
        w.u8(4 - at ^ 1);
        w.stringNT(entity.arenaData.values.scoreboardSuffixes.values[4]);
        at = 4;
      }
      if (entity.arenaData.values.scoreboardSuffixes.state[5]) {
        w.u8(5 - at ^ 1);
        w.stringNT(entity.arenaData.values.scoreboardSuffixes.values[5]);
        at = 5;
      }
      if (entity.arenaData.values.scoreboardSuffixes.state[6]) {
        w.u8(6 - at ^ 1);
        w.stringNT(entity.arenaData.values.scoreboardSuffixes.values[6]);
        at = 6;
      }
      if (entity.arenaData.values.scoreboardSuffixes.state[7]) {
        w.u8(7 - at ^ 1);
        w.stringNT(entity.arenaData.values.scoreboardSuffixes.values[7]);
        at = 7;
      }
      if (entity.arenaData.values.scoreboardSuffixes.state[8]) {
        w.u8(8 - at ^ 1);
        w.stringNT(entity.arenaData.values.scoreboardSuffixes.values[8]);
        at = 8;
      }
      if (entity.arenaData.values.scoreboardSuffixes.state[9]) {
        w.u8(9 - at ^ 1);
        w.stringNT(entity.arenaData.values.scoreboardSuffixes.values[9]);
        at = 9;
      }
      w.u8(1);
      at = 27;
    }
  }
  ;
  if (hasName) {
    if (entity.nameData.state[0]) {
      w.u8(28 - at ^ 1);
      at = 28;
      w.vu(entity.nameData.values.flags);
    }
  }
  ;
  if (hasCamera) {
    if (entity.cameraData.state[20]) {
      w.u8(29 - at ^ 1);
      at = 29;
      w.float(entity.cameraData.values.movementSpeed);
    }
  }
  ;
  if (hasArena) {
    if (entity.arenaData.state[12]) {
      w.u8(30 - at ^ 1);
      at = 30;
      w.float(entity.arenaData.values.leaderY);
    }
  }
  ;
  if (hasArena) {
    if (entity.arenaData.state[4]) {
      w.u8(31 - at ^ 1);
      at = 31;
      w.float(entity.arenaData.values.bottomY);
    }
  }
  ;
  if (hasRelations) {
    if (entity.relationsData.state[2]) {
      w.u8(32 - at ^ 1);
      at = 32;
      w.entid(entity.relationsData.values.team);
    }
  }
  ;
  if (hasCamera) {
    if (entity.cameraData.state[4]) {
      w.u8(33 - at ^ 1);
      at = 33;
      w.vi(entity.cameraData.values.level);
    }
  }
  ;
  if (hasTeam) {
    if (entity.teamData.state[0]) {
      w.u8(34 - at ^ 1);
      at = 34;
      w.vu(entity.teamData.values.teamColor);
    }
  }
  ;
  if (hasCamera) {
    if (entity.cameraData.state[3]) {
      w.u8(35 - at ^ 1);
      at = 35;
      w.float(entity.cameraData.values.FOV);
    }
  }
  ;
  if (hasCamera) {
    if (entity.cameraData.state[11]) {
      w.u8(36 - at ^ 1);
      at = -1;
      if (entity.cameraData.values.statLimits.state[0]) {
        w.u8(0 - at ^ 1);
        w.vi(entity.cameraData.values.statLimits.values[0]);
        at = 0;
      }
      if (entity.cameraData.values.statLimits.state[1]) {
        w.u8(1 - at ^ 1);
        w.vi(entity.cameraData.values.statLimits.values[1]);
        at = 1;
      }
      if (entity.cameraData.values.statLimits.state[2]) {
        w.u8(2 - at ^ 1);
        w.vi(entity.cameraData.values.statLimits.values[2]);
        at = 2;
      }
      if (entity.cameraData.values.statLimits.state[3]) {
        w.u8(3 - at ^ 1);
        w.vi(entity.cameraData.values.statLimits.values[3]);
        at = 3;
      }
      if (entity.cameraData.values.statLimits.state[4]) {
        w.u8(4 - at ^ 1);
        w.vi(entity.cameraData.values.statLimits.values[4]);
        at = 4;
      }
      if (entity.cameraData.values.statLimits.state[5]) {
        w.u8(5 - at ^ 1);
        w.vi(entity.cameraData.values.statLimits.values[5]);
        at = 5;
      }
      if (entity.cameraData.values.statLimits.state[6]) {
        w.u8(6 - at ^ 1);
        w.vi(entity.cameraData.values.statLimits.values[6]);
        at = 6;
      }
      if (entity.cameraData.values.statLimits.state[7]) {
        w.u8(7 - at ^ 1);
        w.vi(entity.cameraData.values.statLimits.values[7]);
        at = 7;
      }
      w.u8(1);
      at = 36;
    }
  }
  ;
  if (hasArena) {
    if (entity.arenaData.state[1]) {
      w.u8(37 - at ^ 1);
      at = 37;
      w.float(entity.arenaData.values.leftX);
    }
  }
  ;
  if (hasArena) {
    if (entity.arenaData.state[7]) {
      w.u8(38 - at ^ 1);
      at = -1;
      if (entity.arenaData.values.scoreboardScores.state[0]) {
        w.u8(0 - at ^ 1);
        w.vi(entity.arenaData.values.scoreboardScores.values[0]);
        at = 0;
      }
      if (entity.arenaData.values.scoreboardScores.state[1]) {
        w.u8(1 - at ^ 1);
        w.vi(entity.arenaData.values.scoreboardScores.values[1]);
        at = 1;
      }
      if (entity.arenaData.values.scoreboardScores.state[2]) {
        w.u8(2 - at ^ 1);
        w.vi(entity.arenaData.values.scoreboardScores.values[2]);
        at = 2;
      }
      if (entity.arenaData.values.scoreboardScores.state[3]) {
        w.u8(3 - at ^ 1);
        w.vi(entity.arenaData.values.scoreboardScores.values[3]);
        at = 3;
      }
      if (entity.arenaData.values.scoreboardScores.state[4]) {
        w.u8(4 - at ^ 1);
        w.vi(entity.arenaData.values.scoreboardScores.values[4]);
        at = 4;
      }
      if (entity.arenaData.values.scoreboardScores.state[5]) {
        w.u8(5 - at ^ 1);
        w.vi(entity.arenaData.values.scoreboardScores.values[5]);
        at = 5;
      }
      if (entity.arenaData.values.scoreboardScores.state[6]) {
        w.u8(6 - at ^ 1);
        w.vi(entity.arenaData.values.scoreboardScores.values[6]);
        at = 6;
      }
      if (entity.arenaData.values.scoreboardScores.state[7]) {
        w.u8(7 - at ^ 1);
        w.vi(entity.arenaData.values.scoreboardScores.values[7]);
        at = 7;
      }
      if (entity.arenaData.values.scoreboardScores.state[8]) {
        w.u8(8 - at ^ 1);
        w.vi(entity.arenaData.values.scoreboardScores.values[8]);
        at = 8;
      }
      if (entity.arenaData.values.scoreboardScores.state[9]) {
        w.u8(9 - at ^ 1);
        w.vi(entity.arenaData.values.scoreboardScores.values[9]);
        at = 9;
      }
      w.u8(1);
      at = 38;
    }
  }
  ;
  if (hasCamera) {
    if (entity.cameraData.state[10]) {
      w.u8(39 - at ^ 1);
      at = -1;
      if (entity.cameraData.values.statLevels.state[0]) {
        w.u8(0 - at ^ 1);
        w.vi(entity.cameraData.values.statLevels.values[0]);
        at = 0;
      }
      if (entity.cameraData.values.statLevels.state[1]) {
        w.u8(1 - at ^ 1);
        w.vi(entity.cameraData.values.statLevels.values[1]);
        at = 1;
      }
      if (entity.cameraData.values.statLevels.state[2]) {
        w.u8(2 - at ^ 1);
        w.vi(entity.cameraData.values.statLevels.values[2]);
        at = 2;
      }
      if (entity.cameraData.values.statLevels.state[3]) {
        w.u8(3 - at ^ 1);
        w.vi(entity.cameraData.values.statLevels.values[3]);
        at = 3;
      }
      if (entity.cameraData.values.statLevels.state[4]) {
        w.u8(4 - at ^ 1);
        w.vi(entity.cameraData.values.statLevels.values[4]);
        at = 4;
      }
      if (entity.cameraData.values.statLevels.state[5]) {
        w.u8(5 - at ^ 1);
        w.vi(entity.cameraData.values.statLevels.values[5]);
        at = 5;
      }
      if (entity.cameraData.values.statLevels.state[6]) {
        w.u8(6 - at ^ 1);
        w.vi(entity.cameraData.values.statLevels.values[6]);
        at = 6;
      }
      if (entity.cameraData.values.statLevels.state[7]) {
        w.u8(7 - at ^ 1);
        w.vi(entity.cameraData.values.statLevels.values[7]);
        at = 7;
      }
      w.u8(1);
      at = 39;
    }
  }
  ;
  if (hasCamera) {
    if (entity.cameraData.state[19]) {
      w.u8(40 - at ^ 1);
      at = 40;
      w.stringNT(entity.cameraData.values.tankOverride);
    }
  }
  ;
  if (hasCamera) {
    if (entity.cameraData.state[5]) {
      w.u8(41 - at ^ 1);
      at = 41;
      w.vi(entity.cameraData.values.tank);
    }
  }
  ;
  if (hasStyle) {
    if (entity.styleData.state[2]) {
      w.u8(42 - at ^ 1);
      at = 42;
      w.float64Precision(entity.styleData.values.borderWidth);
    }
  }
  ;
  if (hasCamera) {
    if (entity.cameraData.state[18]) {
      w.u8(43 - at ^ 1);
      at = 43;
      w.vi(entity.cameraData.values.deathTick);
    }
  }
  ;
  if (hasPhysics) {
    if (entity.physicsData.state[3]) {
      w.u8(44 - at ^ 1);
      at = 44;
      w.float(entity.physicsData.values.width);
    }
  }
  ;
  if (hasCamera) {
    if (entity.cameraData.state[8]) {
      w.u8(45 - at ^ 1);
      at = 45;
      w.vi(entity.cameraData.values.statsAvailable);
    }
  }
  ;
  if (hasBarrel) {
    if (entity.barrelData.state[0]) {
      w.u8(46 - at ^ 1);
      at = 46;
      w.vu(entity.barrelData.values.flags);
    }
  }
  ;
  if (hasCamera) {
    if (entity.cameraData.state[7]) {
      w.u8(47 - at ^ 1);
      at = 47;
      w.float(entity.cameraData.values.levelbarMax);
    }
  }
  ;
  if (hasName) {
    if (entity.nameData.state[1]) {
      w.u8(48 - at ^ 1);
      at = 48;
      w.stringNT(entity.nameData.values.name);
    }
  }
  ;
  if (hasRelations) {
    if (entity.relationsData.state[1]) {
      w.u8(49 - at ^ 1);
      at = 49;
      w.entid(entity.relationsData.values.owner);
    }
  }
  ;
  if (hasHealth) {
    if (entity.healthData.state[1]) {
      w.u8(50 - at ^ 1);
      at = 50;
      w.float(entity.healthData.values.health);
    }
  }
  ;
  if (hasCamera) {
    if (entity.cameraData.state[13]) {
      w.u8(51 - at ^ 1);
      at = 51;
      w.float(entity.cameraData.values.cameraY);
    }
  }
  ;
  if (hasStyle) {
    if (entity.styleData.state[3]) {
      w.u8(52 - at ^ 1);
      at = 52;
      w.float(entity.styleData.values.opacity);
    }
  }
  ;
  if (hasBarrel) {
    if (entity.barrelData.state[1]) {
      w.u8(53 - at ^ 1);
      at = 53;
      w.float(entity.barrelData.values.reloadTime);
    }
  }
  ;
  if (hasCamera) {
    if (entity.cameraData.state[9]) {
      w.u8(54 - at ^ 1);
      at = -1;
      if (entity.cameraData.values.statNames.state[0]) {
        w.u8(0 - at ^ 1);
        w.stringNT(entity.cameraData.values.statNames.values[0]);
        at = 0;
      }
      if (entity.cameraData.values.statNames.state[1]) {
        w.u8(1 - at ^ 1);
        w.stringNT(entity.cameraData.values.statNames.values[1]);
        at = 1;
      }
      if (entity.cameraData.values.statNames.state[2]) {
        w.u8(2 - at ^ 1);
        w.stringNT(entity.cameraData.values.statNames.values[2]);
        at = 2;
      }
      if (entity.cameraData.values.statNames.state[3]) {
        w.u8(3 - at ^ 1);
        w.stringNT(entity.cameraData.values.statNames.values[3]);
        at = 3;
      }
      if (entity.cameraData.values.statNames.state[4]) {
        w.u8(4 - at ^ 1);
        w.stringNT(entity.cameraData.values.statNames.values[4]);
        at = 4;
      }
      if (entity.cameraData.values.statNames.state[5]) {
        w.u8(5 - at ^ 1);
        w.stringNT(entity.cameraData.values.statNames.values[5]);
        at = 5;
      }
      if (entity.cameraData.values.statNames.state[6]) {
        w.u8(6 - at ^ 1);
        w.stringNT(entity.cameraData.values.statNames.values[6]);
        at = 6;
      }
      if (entity.cameraData.values.statNames.state[7]) {
        w.u8(7 - at ^ 1);
        w.stringNT(entity.cameraData.values.statNames.values[7]);
        at = 7;
      }
      w.u8(1);
      at = 54;
    }
  }
  ;
  if (hasCamera) {
    if (entity.cameraData.state[12]) {
      w.u8(55 - at ^ 1);
      at = 55;
      w.float(entity.cameraData.values.cameraX);
    }
  }
  ;
  if (hasTeam) {
    if (entity.teamData.state[1]) {
      w.u8(56 - at ^ 1);
      at = 56;
      w.float(entity.teamData.values.mothershipX);
    }
  }
  ;
  if (hasCamera) {
    if (entity.cameraData.state[0]) {
      w.u8(57 - at ^ 1);
      at = 57;
      w.vu(entity.cameraData.values.unusedClientId);
    }
  }
  ;
  if (hasRelations) {
    if (entity.relationsData.state[0]) {
      w.u8(58 - at ^ 1);
      at = 58;
      w.entid(entity.relationsData.values.parent);
    }
  }
  ;
  if (hasStyle) {
    if (entity.styleData.state[4]) {
      w.u8(59 - at ^ 1);
      at = 59;
      w.vu(entity.styleData.values.zIndex);
    }
  }
  ;
  if (hasCamera) {
    if (entity.cameraData.state[1]) {
      w.u8(60 - at ^ 1);
      at = 60;
      w.vu(entity.cameraData.values.flags);
    }
  }
  ;
  if (hasArena) {
    if (entity.arenaData.state[3]) {
      w.u8(61 - at ^ 1);
      at = 61;
      w.float(entity.arenaData.values.rightX);
    }
  }
  ;
  if (hasPhysics) {
    if (entity.physicsData.state[5]) {
      w.u8(62 - at ^ 1);
      at = 62;
      w.float(entity.physicsData.values.pushFactor);
    }
  }
  ;
  if (hasPhysics) {
    if (entity.physicsData.state[0]) {
      w.u8(63 - at ^ 1);
      at = 63;
      w.vu(entity.physicsData.values.flags);
    }
  }
  ;
  if (hasArena) {
    if (entity.arenaData.state[5]) {
      w.u8(64 - at ^ 1);
      at = 64;
      w.vu(entity.arenaData.values.scoreboardAmount);
    }
  }
  ;
  if (hasArena) {
    if (entity.arenaData.state[14]) {
      w.u8(65 - at ^ 1);
      at = 65;
      w.float(entity.arenaData.values.ticksUntilStart);
    }
  }
  ;
  if (hasArena) {
    if (entity.arenaData.state[2]) {
      w.u8(66 - at ^ 1);
      at = 66;
      w.float(entity.arenaData.values.topY);
    }
  }
  ;
  if (hasScore) {
    if (entity.scoreData.state[0]) {
      w.u8(67 - at ^ 1);
      at = 67;
      w.float(entity.scoreData.values.score);
    }
  }
  ;
  w.u8(1);
};

// src/Native/Camera.ts
var CameraEntity = class extends Entity {
  constructor() {
    super(...arguments);
    /** Always existant camera field group. Present in all GUI/camera entities. */
    this.cameraData = new CameraGroup(this);
    /** Always existant relations field group. Present in all GUI/camera entities. */
    this.relationsData = new RelationsGroup(this);
    /** Entity being spectated if any (deathscreen). */
    this.spectatee = null;
  }
  /** Used to set the current camera's level. Should be the only way used to set level. */
  setLevel(level) {
    const previousLevel = this.cameraData.values.level;
    this.cameraData.level = level;
    this.cameraData.levelbarMax = level < maxPlayerLevel ? 1 : 0;
    const levelScore = levelToScore(level);
    const isMaxLevel = level <= maxPlayerLevel;
    const player = this.cameraData.values.player;
    if (isMaxLevel) this.cameraData.score = levelScore;
    if (this.getClient()?.inputs.isPossessing) return;
    if (TankBody.isTank(player)) {
      const scaleFactor = Math.pow(1.01, level - previousLevel);
      player.scale(scaleFactor);
      player.calculateStatData();
      if (isMaxLevel) {
        player.scoreData.score = levelScore;
        player.scoreReward = levelScore;
      }
    }
    const statIncrease = ClientCamera.calculateStatCount(level) - ClientCamera.calculateStatCount(previousLevel);
    this.cameraData.statsAvailable += statIncrease;
    this.setFieldFactor(getTankById(this.cameraData.values.tank)?.fieldFactor ?? 1);
    this.calculateLevelData();
    if (!this.game.enableAchievements) return;
    const client = this.getClient();
    if (!client) return;
    sendAchievementEvent(client, "levelUp", {
      "level": level,
      "class": this.cameraData.values.tank
    });
  }
  /** Returns the camera's client if it exists */
  getClient() {
    return null;
  }
  /** Sets the current FOV by field factor. */
  setFieldFactor(fieldFactor) {
    this.cameraData.FOV = 0.55 * fieldFactor / Math.pow(1.01, (this.cameraData.values.level - 1) / 2);
  }
  addScore(score) {
    this.cameraData.score += score;
    const player = this.cameraData.values.player;
    if (player?.scoreData) player.scoreData.score += score;
    this.calculateLevelData();
    if (!this.game.enableAchievements) return;
    const client = this.getClient();
    if (!client) return;
    sendAchievementEvent(client, "score", {
      "total": this.cameraData.values.score,
      "delta": score,
      "class": this.cameraData.values.tank
    });
  }
  setScore(score) {
    this.cameraData.score = score;
    const player = this.cameraData.values.player;
    if (player?.scoreData) player.scoreData.score = score;
    this.calculateLevelData();
    if (!this.game.enableAchievements) return;
    const client = this.getClient();
    if (!client) return;
    sendAchievementEvent(client, "score", {
      "total": this.cameraData.values.score,
      "delta": score,
      "class": this.cameraData.values.tank
    });
  }
  addStat(statId, amount) {
    this.cameraData.statLevels[statId] += amount;
    const player = this.cameraData.values.player;
    if (TankBody.isTank(player)) player.calculateStatData();
    if (!this.game.enableAchievements) return;
    const client = this.getClient();
    if (!client) return;
    sendAchievementEvent(client, "statUpgraded", {
      "id": statId,
      "isMaxLevel": this.cameraData.values.statLevels[statId] >= this.cameraData.values.statLimits[statId]
    });
  }
  setStat(statId, amount) {
    this.cameraData.statLevels[statId] = amount;
    const player = this.cameraData.values.player;
    if (TankBody.isTank(player)) player.calculateStatData();
    if (!this.game.enableAchievements) return;
    const client = this.getClient();
    if (!client) return;
    sendAchievementEvent(client, "statUpgraded", {
      "id": statId,
      "isMaxLevel": this.cameraData.values.statLevels[statId] >= this.cameraData.values.statLimits[statId]
    });
  }
  calculateLevelData() {
    const player = this.cameraData.values.player;
    if (!TankBody.isTank(player)) return;
    const score = this.cameraData.values.score;
    let newLevel = this.cameraData.values.level;
    while (newLevel < levelToScoreTable.length && score - levelToScore(newLevel + 1) >= 0) newLevel += 1;
    if (newLevel !== this.cameraData.values.level) {
      this.setLevel(newLevel);
      this.cameraData.score = player.scoreData.score = score;
    }
    if (newLevel < levelToScoreTable.length) {
      const levelScore = levelToScore(this.cameraData.values.level);
      this.cameraData.levelbarMax = levelToScore(this.cameraData.values.level + 1) - levelScore;
      this.cameraData.levelbarProgress = score - levelScore;
    }
  }
  tick(tick) {
    if (Entity.exists(this.cameraData.values.player)) {
      const focus = this.cameraData.values.player;
      if (!(this.cameraData.values.flags & 1 /* usesCameraCoords */) && ObjectEntity.isObject(focus)) {
        this.cameraData.cameraX = focus.rootParent.positionData.values.x;
        this.cameraData.cameraY = focus.rootParent.positionData.values.y;
      }
    } else {
      this.cameraData.flags |= 1 /* usesCameraCoords */;
    }
  }
};
var ClientCamera = class extends CameraEntity {
  constructor(game, client) {
    super(game);
    /** All entities in the view of the camera. Represented by id. */
    this.view = [];
    this.client = client;
    this.cameraData.values.respawnLevel = this.cameraData.values.level = this.cameraData.values.score = 1;
    this.cameraData.values.FOV = 0.35;
    this.relationsData.values.team = this;
  }
  /** Calculates the amount of stats available at a specific level. */
  static calculateStatCount(level) {
    if (level <= 0) return 0;
    if (level <= 28) return level - 1;
    return Math.floor(level / 3) + 18;
  }
  /** Returns the camera's client. */
  getClient() {
    return this.client;
  }
  /** Adds an entity the camera's current view. */
  addToView(entity) {
    let c = this.view.find((r) => r.id === entity.id);
    if (c) {
      console.log(c.toString(), entity.toString(), c === entity);
    }
    this.view.push(entity);
  }
  /** Removes an entity the camera's current view. */
  removeFromView(id) {
    const index = this.view.findIndex((r) => r.id === id);
    if (index === -1) return;
    removeFast(this.view, index);
  }
  /** Updates the camera's current view. */
  updateView(tick) {
    const w = this.client.write().u8(0 /* Update */).vu(tick);
    const deletes = [];
    const updates = [];
    const creations = [];
    const fov = this.cameraData.values.FOV;
    const width = 1920 / fov / 1.5;
    const height = 1080 / fov / 1.5;
    const entitiesNearRange = this.game.entities.collisionManager.retrieve(this.cameraData.values.cameraX, this.cameraData.values.cameraY, width, height);
    const entitiesInRange = [];
    const l = this.cameraData.values.cameraX - width;
    const r = this.cameraData.values.cameraX + width;
    const t = this.cameraData.values.cameraY - height;
    const b = this.cameraData.values.cameraY + height;
    for (let i = 0; i < entitiesNearRange.data.length; ++i) {
      let chunk = entitiesNearRange.data[i];
      while (chunk) {
        const bitValue = chunk & -chunk;
        const bitIdx = 31 - Math.clz32(bitValue);
        chunk ^= bitValue;
        const id = 32 * i + bitIdx;
        const entity = this.game.entities.inner[id];
        const width2 = entity.physicsData.values.sides === 2 ? entity.physicsData.values.size / 2 : entity.physicsData.values.size;
        const size = entity.physicsData.values.sides === 2 ? entity.physicsData.values.width / 2 : entity.physicsData.values.size;
        if (entity.positionData.values.x - width2 < r && entity.positionData.values.y + size > t && entity.positionData.values.x + width2 > l && entity.positionData.values.y - size < b) {
          if (entity !== this.cameraData.values.player && !(entity.styleData.values.opacity === 0 && !entity.deletionAnimation)) {
            entitiesInRange.push(entity);
          }
        }
      }
    }
    for (let id = 0; id < this.game.entities.globalEntities.length; ++id) {
      const entity = this.game.entities.inner[this.game.entities.globalEntities[id]];
      if (!entitiesInRange.includes(entity)) entitiesInRange.push(entity);
    }
    if (Entity.exists(this.cameraData.values.player)) entitiesInRange.push(this.cameraData.values.player);
    for (let i = 0; i < this.view.length; ++i) {
      const entity = this.view[i];
      if (ObjectEntity.isObject(entity)) {
        if (!entitiesInRange.includes(entity.rootParent)) {
          deletes.push({ id: entity.id, hash: entity.preservedHash });
          continue;
        }
      }
      if (entity.hash === 0) {
        deletes.push({ id: entity.id, hash: entity.preservedHash });
      } else if (entity.entityState & 2 /* needsCreate */) {
        if (entity.entityState & 4 /* needsDelete */) deletes.push({ hash: entity.hash, id: entity.id, noDelete: true });
        creations.push(entity);
      } else if (entity.entityState & 1 /* needsUpdate */) {
        updates.push(entity);
      }
    }
    w.vu(deletes.length);
    for (let i = 0; i < deletes.length; ++i) {
      w.entid(deletes[i]);
      if (!deletes[i].noDelete) this.removeFromView(deletes[i].id);
    }
    if (this.view.length === 0) {
      creations.push(this.game.arena, this);
      this.view.push(this.game.arena, this);
    }
    const entities = this.game.entities;
    for (const id of this.game.entities.otherEntities) {
      if (this.view.findIndex((r2) => r2.id === id) === -1) {
        const entity = entities.inner[id];
        if (!entity) continue;
        if (entity.cameraData) continue;
        creations.push(entity);
        this.addToView(entity);
      }
    }
    for (const entity of entitiesInRange) {
      if (this.view.indexOf(entity) === -1) {
        creations.push(entity);
        this.addToView(entity);
        if (ObjectEntity.isObject(entity)) {
          if (entity.children.length && !entity.isChild) {
            this.view.push.apply(this.view, entity.children);
            creations.push.apply(creations, entity.children);
          }
        }
      } else {
        if (!Entity.exists(entity)) throw new Error("wtf");
        if (entity.children.length && !entity.isChild) {
          for (const child of entity.children) {
            if (this.view.findIndex((r2) => r2.id === child.id) === -1) {
              this.view.push(child);
              creations.push(child);
            }
          }
        }
      }
    }
    w.vu(creations.length + updates.length);
    for (let i = 0; i < updates.length; ++i) {
      this.compileUpdate(w, updates[i]);
    }
    for (let i = 0; i < creations.length; ++i) {
      this.compileCreation(w, creations[i]);
    }
    w.send();
  }
  /** Entity creation compiler function... Run! */
  compileCreation(w, entity) {
    compileCreation(this, w, entity);
  }
  /** Entity update compiler function... Run! */
  compileUpdate(w, entity) {
    compileUpdate(this, w, entity);
  }
  tick(tick) {
    super.tick(tick);
    if (!Entity.exists(this.cameraData.values.player)) {
      if (Entity.exists(this.spectatee)) {
        const pos = this.spectatee.rootParent.positionData.values;
        this.cameraData.cameraX = pos.x;
        this.cameraData.cameraY = pos.y;
        this.cameraData.flags |= 1 /* usesCameraCoords */;
      }
    }
    this.updateView(tick);
  }
};

// src/Native/Manager.ts
var EntityManager = class {
  constructor(game) {
    /** Keeps a count of how many objects existed. */
    this.zIndex = 0;
    /** Array of all camera entities. */
    this.cameras = [];
    /** List of all not ObjectEntitys */
    this.otherEntities = [];
    /** List of all global entities ids, such as maze walls and team bases. */
    this.globalEntities = [];
    /** List of all Entitys. */
    this.inner = Array(16384);
    /** List of all AIs. */
    this.AIs = [];
    /** The current hash for each id.  */
    this.hashTable = new Uint8Array(16384);
    /** The last used ID */
    this.lastId = -1;
    this.handleCollision = function handleCollision(entityA, entityB) {
      if (!ObjectEntity.isColliding(entityA, entityB)) return;
      ObjectEntity.handleCollision(entityA, entityB);
      if (LivingEntity.isLive(entityA) && LivingEntity.isLive(entityB)) {
        LivingEntity.handleCollision(entityA, entityB);
      }
    }.bind(this);
    this.game = game;
    this.collisionManager = new HashGrid(game);
  }
  /** Adds an entity to the system. */
  add(entity) {
    const lastId = this.lastId + 1;
    for (let id = 0; id <= lastId; ++id) {
      if (this.inner[id]) continue;
      entity.id = id;
      entity.hash = entity.preservedHash = this.hashTable[id] += 1;
      this.inner[id] = entity;
      if (this.collisionManager && entity instanceof ObjectEntity) {
      } else if (entity instanceof CameraEntity) {
        this.cameras.push(id);
      } else {
        this.otherEntities.push(id);
      }
      if (this.lastId < id) this.lastId = entity.id;
      return entity;
    }
    throw new Error("OOEI: Out Of Entity IDs");
  }
  /** Removes an entity from the system. */
  delete(id) {
    const entity = this.inner[id];
    if (!entity) throw new RangeError("Deleting entity that isn't in the game?");
    entity.hash = 0;
    if (this.collisionManager && ObjectEntity.isObject(entity)) {
    } else if (entity.cameraData) removeFast(this.cameras, this.cameras.indexOf(id));
    else removeFast(this.otherEntities, this.otherEntities.indexOf(id));
    this.inner[id] = null;
  }
  /** Wipes all entities from the game. */
  clear() {
    this.lastId = -1;
    this.collisionManager.postTick(this.game.tick);
    this.hashTable.fill(0);
    this.AIs.length = 0;
    this.otherEntities.length = 0;
    this.cameras.length = 0;
    for (let i = 0; i < this.inner.length; ++i) {
      const entity = this.inner[i];
      if (entity) {
        entity.hash = 0;
        this.inner[i] = null;
      }
    }
  }
  preTick(tick) {
    this.collisionManager.preTick(tick);
    while (!this.inner[this.lastId] && this.lastId >= 0) {
      this.lastId -= 1;
    }
    for (let id = 0; id <= this.lastId; ++id) {
      const entity = this.inner[id];
      if (!Entity.exists(entity)) continue;
      if (ObjectEntity.isObject(entity) && entity.isPhysical) {
        this.collisionManager.insert(entity);
      }
    }
  }
  postTick(tick) {
    this.collisionManager.postTick(tick);
    for (let id = 0; id <= this.lastId; ++id) {
      const entity = this.inner[id];
      if (entity) {
        entity.wipeState();
      }
    }
  }
  /** Ticks all entities in the game. */
  tick(tick) {
    this.collisionManager.forEachCollisionPair(this.handleCollision);
    for (let id = 0; id <= this.lastId; ++id) {
      const entity = this.inner[id];
      if (!entity || entity.hash === 0) continue;
      if (entity.cameraData) {
        continue;
      } else if (ObjectEntity.isObject(entity)) {
        if (entity.isPhysical) {
          entity.applyPhysics();
        }
        if (!entity.isChild) {
          entity.tick(tick);
        }
      } else {
        entity.tick(tick);
      }
    }
    for (let i = this.AIs.length; --i >= 0; ) {
      if (!Entity.exists(this.AIs[i].owner)) {
        removeFast(this.game.entities.AIs, i);
        continue;
      }
      this.AIs[i].tick(tick);
    }
    for (let i = 0; i < this.cameras.length; ++i) {
      this.inner[this.cameras[i]].tick(tick);
    }
  }
};

// src/Entity/Shape/AbstractShape.ts
var TURN_TIMEOUT = 300;
var AbstractShape = class extends LivingEntity {
  constructor(game) {
    super(game);
    /** Always existant name field group, present in all shapes. */
    this.nameData = new NameGroup(this);
    /** If the shape is shiny or not */
    this.isShiny = false;
    /** Wether or not to do idle movements */
    this.doIdleRotate = true;
    /** The decided orbit rate, based on the constructor's BASE_ORBIT. */
    /* @ts-ignore */
    this.orbitRate = (Math.random() < 0.5 ? -1 : 1) * this.constructor.BASE_ORBIT;
    /** The decided rotation rate, based on the constructor's BASE_ROTATION. */
    /* @ts-ignore */
    this.rotationRate = (Math.random() < 0.5 ? -1 : 1) * this.constructor.BASE_ROTATION;
    /** The decided velocity of the shape, based on the constructor's BASE_VELOCITY. */
    /* @ts-ignore */
    this.shapeVelocity = this.constructor.BASE_VELOCITY;
    /** Whether or not the tank is turning */
    this.isTurning = 0;
    /** The destination for the angle of the shape's orbit - it slowly becomes this */
    this.targetTurningAngle = 0;
    this.relationsData.values.team = game.arena;
    this.nameData.values.flags = 1 /* hiddenName */;
    this.positionData.values.flags |= 1 /* absoluteRotation */;
    this.orbitAngle = this.positionData.values.angle = Math.random() * PI2;
    this.maxDamageMultiplier = 4;
    this.entityTags |= 1 /* isShape */;
  }
  static {
    /** Used to calculate the speed at which the shape turns. Radians Per Tick. */
    this.BASE_ROTATION = AI.PASSIVE_ROTATION;
  }
  static {
    /** Used to calculate the speed at which the shape orbits. Radians Per Tick. */
    this.BASE_ORBIT = 5e-3;
  }
  static {
    /** The velocity of the shape's orbits. */
    this.BASE_VELOCITY = 1;
  }
  static isShape(entity) {
    if (!ObjectEntity.isObject(entity)) return false;
    return !!(entity.entityTags & 1 /* isShape */);
  }
  turnTo(angle) {
    if (normalizeAngle(this.orbitAngle - angle) < 0.2) return;
    this.targetTurningAngle = angle;
    this.isTurning = TURN_TIMEOUT;
  }
  tick(tick) {
    if (!this.doIdleRotate) {
      return super.tick(tick);
    }
    const y = this.positionData.values.y;
    const x = this.positionData.values.x;
    if (this.isTurning === 0) {
      if (x > this.game.arena.arenaData.values.rightX - 400 || x < this.game.arena.arenaData.values.leftX + 400 || y < this.game.arena.arenaData.values.topY + 400 || y > this.game.arena.arenaData.values.bottomY - 400) {
        this.turnTo(Math.PI + Math.atan2(y, x));
      } else if (x > this.game.arena.arenaData.values.rightX - 500) {
        this.turnTo(Math.sign(this.orbitRate) * Math.PI / 2);
      } else if (x < this.game.arena.arenaData.values.leftX + 500) {
        this.turnTo(-1 * Math.sign(this.orbitRate) * Math.PI / 2);
      } else if (y < this.game.arena.arenaData.values.topY + 500) {
        this.turnTo(this.orbitRate > 0 ? 0 : Math.PI);
      } else if (y > this.game.arena.arenaData.values.bottomY - 500) {
        this.turnTo(this.orbitRate > 0 ? Math.PI : 0);
      }
    }
    this.positionData.angle += this.rotationRate;
    this.orbitAngle += this.orbitRate + (this.isTurning === TURN_TIMEOUT ? this.orbitRate * 10 : 0);
    if (this.isTurning === TURN_TIMEOUT && ((this.orbitAngle - this.targetTurningAngle) % PI2 + PI2) % PI2 < 0.2) {
      this.isTurning -= 1;
    } else if (this.isTurning !== TURN_TIMEOUT && this.isTurning !== 0) this.isTurning -= 1;
    this.maintainVelocity(this.orbitAngle, this.shapeVelocity);
    super.tick(tick);
  }
};

// src/Entity/Shape/Crasher.ts
var Crasher = class extends AbstractShape {
  constructor(game, large = false) {
    super(game);
    this.nameData.values.name = "Crasher";
    this.positionData.values.flags |= 2 /* canMoveThroughWalls */;
    this.healthData.values.health = this.healthData.values.maxHealth = large ? 30 : 10;
    this.physicsData.values.size = (large ? 55 : 35) * Math.SQRT1_2;
    this.physicsData.values.sides = 3;
    this.physicsData.values.absorbtionFactor = large ? 0.1 : 2;
    this.physicsData.values.pushFactor = large ? 12 : 8;
    this.styleData.values.color = 11 /* EnemyCrasher */;
    this.scoreReward = large ? 25 : 15;
    this.damagePerTick = 2;
    this.isLarge = large;
    this.targettingSpeed = large ? 2.64 : 2.602;
    this.ai = new AI(this);
    this.ai.viewRange = 2e3;
    this.ai.aimSpeed = this.ai.movementSpeed = this.targettingSpeed;
    this.ai["_findTargetInterval"] = tps;
    this.arenaMobID = "crasher";
  }
  tick(tick) {
    this.ai.aimSpeed = 0;
    this.ai.movementSpeed = this.targettingSpeed;
    if (this.ai.state === 0 /* idle */) {
      this.doIdleRotate = true;
    } else {
      this.doIdleRotate = false;
      this.positionData.angle = Math.atan2(this.ai.inputs.mouse.y - this.positionData.values.y, this.ai.inputs.mouse.x - this.positionData.values.x);
      this.velocity.add({
        x: this.ai.inputs.movement.x * this.targettingSpeed,
        y: this.ai.inputs.movement.y * this.targettingSpeed
      });
    }
    this.ai.inputs.movement.set({
      x: 0,
      y: 0
    });
    super.tick(tick);
  }
};

// src/Entity/Shape/Hexagon.ts
var Square = class extends AbstractShape {
  constructor(game, shiny = Math.random() < shinyChance) {
    super(game);
    this.nameData.values.name = "Hexagon";
    this.healthData.values.health = this.healthData.values.maxHealth = 1500;
    this.physicsData.values.size = 100 * Math.SQRT1_2;
    this.physicsData.values.sides = 6;
    this.styleData.values.color = shiny ? 7 /* Shiny */ : 18 /* EnemyHexagon */;
    this.damagePerTick = 16;
    this.scoreReward = 1500;
    this.isShiny = shiny;
    if (shiny) {
      this.scoreReward *= 100;
      this.healthData.values.health = this.healthData.values.maxHealth *= 10;
      this.entityTags |= 16 /* isShiny */;
    }
    this.arenaMobID = "hexagon";
  }
};

// src/Entity/Shape/Pentagon.ts
var Pentagon = class extends AbstractShape {
  static {
    this.BASE_ROTATION = AbstractShape.BASE_ROTATION / 2;
  }
  static {
    this.BASE_ORBIT = AbstractShape.BASE_ORBIT / 2;
  }
  static {
    this.BASE_VELOCITY = AbstractShape.BASE_VELOCITY / 2;
  }
  constructor(game, isAlpha = false, shiny = Math.random() < shinyChance && !isAlpha) {
    super(game);
    this.nameData.values.name = isAlpha ? "Alpha Pentagon" : "Pentagon";
    this.healthData.values.health = this.healthData.values.maxHealth = isAlpha ? 3e3 : 100;
    this.physicsData.values.size = (isAlpha ? 200 : 75) * Math.SQRT1_2;
    this.physicsData.values.sides = 5;
    this.styleData.values.color = shiny ? 7 /* Shiny */ : 10 /* EnemyPentagon */;
    this.physicsData.values.absorbtionFactor = isAlpha ? 0.05 : 0.5;
    this.physicsData.values.pushFactor = 11;
    this.isAlpha = isAlpha;
    this.isShiny = shiny;
    this.damagePerTick = isAlpha ? 5 : 3;
    this.scoreReward = isAlpha ? 3e3 : 130;
    if (shiny) {
      this.scoreReward *= 100;
      this.healthData.values.health = this.healthData.values.maxHealth *= 10;
      this.entityTags |= 16 /* isShiny */;
    }
    this.arenaMobID = this.isAlpha ? "alphaPentagon" : "pentagon";
  }
};

// src/Entity/Shape/Triangle.ts
var Triangle = class extends AbstractShape {
  constructor(game, shiny = Math.random() < shinyChance) {
    super(game);
    this.nameData.values.name = "Triangle";
    this.healthData.values.health = this.healthData.values.maxHealth = 30;
    this.physicsData.values.size = 55 * Math.SQRT1_2;
    this.physicsData.values.sides = 3;
    this.styleData.values.color = shiny ? 7 /* Shiny */ : 9 /* EnemyTriangle */;
    this.damagePerTick = 2;
    this.scoreReward = 25;
    this.isShiny = shiny;
    if (shiny) {
      this.scoreReward *= 100;
      this.healthData.values.health = this.healthData.values.maxHealth *= 10;
      this.entityTags |= 16 /* isShiny */;
    }
    this.arenaMobID = "triangle";
  }
};

// src/Entity/Shape/Square.ts
var Square2 = class extends AbstractShape {
  constructor(game, shiny = Math.random() < shinyChance) {
    super(game);
    this.nameData.values.name = "Square";
    this.healthData.values.health = this.healthData.values.maxHealth = 10;
    this.physicsData.values.size = 55 * Math.SQRT1_2;
    this.physicsData.values.sides = 4;
    this.styleData.values.color = shiny ? 7 /* Shiny */ : 8 /* EnemySquare */;
    this.damagePerTick = 2;
    this.scoreReward = 10;
    this.isShiny = shiny;
    if (shiny) {
      this.scoreReward *= 100;
      this.healthData.values.health = this.healthData.values.maxHealth *= 10;
      this.entityTags |= 16 /* isShiny */;
    }
    this.arenaMobID = "square";
  }
};

// src/Misc/ShapeManager.ts
var ShapeManager = class {
  constructor(arena) {
    /** Stores all shapes */
    this.shapes = [];
    this.arena = arena;
    this.game = arena.game;
  }
  /**
   * Spawns a shape in a random location on the map.
   * Determines shape type by the random position chosen.
   */
  spawnShape() {
    let shape;
    const { x, y } = this.arena.findSpawnLocation();
    const rightX = this.arena.arenaData.values.rightX;
    const leftX = this.arena.arenaData.values.leftX;
    if (Math.random() < 8e-4) {
      shape = new Square(this.game);
      shape.positionData.values.x = x;
      shape.positionData.values.y = y;
      shape.relationsData.values.owner = shape.relationsData.values.team = this.arena;
    } else if (Math.max(x, y) < rightX / 10 && Math.min(x, y) > leftX / 10) {
      shape = new Pentagon(this.game, Math.random() <= 0.05);
      shape.positionData.values.x = x;
      shape.positionData.values.y = y;
      shape.relationsData.values.owner = shape.relationsData.values.team = this.arena;
    } else if (Math.max(x, y) < rightX / 5 && Math.min(x, y) > leftX / 5) {
      const isBig = Math.random() < 0.2;
      shape = new Crasher(this.game, isBig);
      shape.positionData.values.x = x;
      shape.positionData.values.y = y;
      shape.relationsData.values.owner = shape.relationsData.values.team = this.arena;
    } else {
      const rand = Math.random();
      if (rand < 0.04) {
        shape = new Pentagon(this.game);
        shape.positionData.values.x = x;
        shape.positionData.values.y = y;
        shape.relationsData.values.owner = shape.relationsData.values.team = this.arena;
      } else if (rand < 0.2) {
        shape = new Triangle(this.game);
        shape.positionData.values.x = x;
        shape.positionData.values.y = y;
        shape.relationsData.values.owner = shape.relationsData.values.team = this.arena;
      } else {
        shape = new Square2(this.game);
        shape.positionData.values.x = x;
        shape.positionData.values.y = y;
        shape.relationsData.values.owner = shape.relationsData.values.team = this.arena;
      }
    }
    shape.scoreReward *= this.arena.shapeScoreRewardMultiplier;
    return shape;
  }
  /** Kills all shapes in the arena */
  killAll() {
    for (let i = 0; i < this.shapes.length; ++i) {
      this.shapes[i]?.delete();
    }
  }
  get wantedShapes() {
    return 1e3;
  }
  tick() {
    for (let i = this.wantedShapes; i-- > 0; ) {
      const shape = this.shapes[i];
      if (!shape || shape.hash === 0) this.shapes[i] = this.spawnShape();
    }
  }
};

// src/Entity/Boss/Guardian.ts
var GuardianSpawnerDefinition = {
  angle: Math.PI,
  offset: 0,
  size: 100,
  width: 71.4,
  delay: 0,
  reload: 0.36,
  recoil: 1,
  isTrapezoid: true,
  trapezoidDirection: 0,
  addon: null,
  droneCount: 24,
  canControlDrones: true,
  bullet: {
    type: "drone",
    sizeRatio: 21 / (71.4 / 2),
    health: 12.5,
    damage: 0.56,
    speed: 1.7,
    scatterRate: 1,
    lifeLength: 1.5,
    absorbtionFactor: 1
  }
};
var GUARDIAN_SIZE = 135;
var Guardian = class extends AbstractBoss {
  constructor(game) {
    super(game);
    this.nameData.values.name = "Guardian";
    this.altName = "Guardian of the Pentagons";
    this.styleData.values.color = 11 /* EnemyCrasher */;
    this.relationsData.values.team = this.game.arena;
    this.physicsData.values.size = GUARDIAN_SIZE * Math.SQRT1_2;
    this.physicsData.values.sides = 3;
    this.barrels.push(new Barrel(this, GuardianSpawnerDefinition));
  }
  get sizeFactor() {
    return this.physicsData.values.size / Math.SQRT1_2 / GUARDIAN_SIZE;
  }
  moveAroundMap() {
    super.moveAroundMap();
    this.positionData.angle = Math.atan2(this.inputs.movement.y, this.inputs.movement.x);
  }
  tick(tick) {
    super.tick(tick);
  }
};

// src/Entity/Boss/Summoner.ts
var SummonerSpawnerDefinition = {
  angle: Math.PI,
  offset: 0,
  size: 135,
  width: 71.4,
  delay: 0,
  reload: 0.36,
  recoil: 1,
  isTrapezoid: true,
  trapezoidDirection: 0,
  addon: null,
  droneCount: 7,
  canControlDrones: true,
  bullet: {
    type: "drone",
    sizeRatio: 55 * Math.SQRT1_2 / (71.4 / 2),
    health: 12.5,
    damage: 0.56,
    speed: 1.7,
    scatterRate: 1,
    lifeLength: -1,
    absorbtionFactor: 1,
    color: 16 /* NecromancerSquare */,
    sides: 4
  }
};
var SUMMONER_SIZE = 150;
var Summoner = class extends AbstractBoss {
  constructor(game) {
    super(game);
    this.nameData.values.name = "Summoner";
    this.styleData.values.color = 8 /* EnemySquare */;
    this.relationsData.values.team = this.game.arena;
    this.physicsData.values.size = SUMMONER_SIZE * Math.SQRT1_2;
    this.physicsData.values.sides = 4;
    const count = this.physicsData.values.sides;
    for (let i = 0; i < count; ++i) {
      this.barrels.push(new Barrel(this, {
        ...SummonerSpawnerDefinition,
        angle: PI2 * (i / 4)
      }));
    }
  }
  get sizeFactor() {
    return this.physicsData.values.size / Math.SQRT1_2 / SUMMONER_SIZE;
  }
  tick(tick) {
    super.tick(tick);
    if (this.ai.state !== 3 /* possessed */) {
      this.positionData.angle += this.ai.passiveRotation;
    }
  }
};

// src/Entity/Boss/FallenOverlord.ts
var FallenOverlord = class extends AbstractBoss {
  constructor(game) {
    super(game);
    this.nameData.values.name = "Fallen Overlord";
    for (const barrelDefinition of TankDefinitions_default2[12 /* Overlord */].barrels) {
      const def = Object.assign({}, barrelDefinition, { droneCount: 7, reload: 0.36 });
      def.bullet = Object.assign({}, def.bullet, { sizeRatio: 0.5, speed: 1.7, damage: 0.56, health: 12.5 });
      this.barrels.push(new Barrel(this, def));
    }
    this.scale(Math.pow(1.01, 75 - 1));
  }
  tick(tick) {
    super.tick(tick);
    if (this.ai.state !== 3 /* possessed */) {
      this.positionData.angle += this.ai.passiveRotation;
    }
  }
};

// src/Entity/Boss/FallenBooster.ts
var FallenBooster = class extends AbstractBoss {
  constructor(game) {
    super(game);
    /** The speed to maintain during movement. */
    this.movementSpeed = 1;
    this.nameData.values.name = "Fallen Booster";
    for (const barrelDefinition of TankDefinitions_default2[23 /* Booster */].barrels) {
      const def = Object.assign({}, barrelDefinition, {});
      def.bullet = Object.assign({}, def.bullet, { speed: 1.7, health: 6.25, damage: def.bullet.damage * 0.8 });
      this.barrels.push(new Barrel(this, def));
    }
    this.scale(Math.pow(1.01, 75 - 1));
  }
  moveAroundMap() {
    const x = this.positionData.values.x, y = this.positionData.values.y;
    if (this.ai.state === 0 /* idle */) {
      super.moveAroundMap();
      this.positionData.angle = Math.atan2(this.inputs.movement.y, this.inputs.movement.x);
    } else {
      this.positionData.angle = Math.atan2(this.ai.inputs.mouse.y - y, this.ai.inputs.mouse.x - x);
    }
  }
  tick(tick) {
    super.tick(tick);
  }
};

// src/Entity/Boss/Defender.ts
var MountedTurretDefinition = {
  ...AutoTurretDefinition,
  bullet: {
    ...AutoTurretDefinition.bullet,
    speed: 2.46,
    damage: 1.2,
    health: 5.75,
    color: 12 /* Neutral */
  }
};
var TrapperDefinition = {
  angle: 0,
  offset: 0,
  size: 120,
  width: 71.4,
  delay: 0,
  reload: 5,
  recoil: 2,
  isTrapezoid: false,
  trapezoidDirection: 0,
  addon: "trapLauncher",
  forceFire: true,
  bullet: {
    type: "trap",
    sizeRatio: 0.8,
    health: 12.5,
    damage: 4,
    speed: 5,
    scatterRate: 1,
    lifeLength: 8,
    absorbtionFactor: 1,
    color: 12 /* Neutral */
  }
};
var DEFENDER_SIZE = 150;
var Defender = class extends AbstractBoss {
  constructor(game) {
    super(game);
    /** See AbstractBoss.movementSpeed */
    this.movementSpeed = 0.2;
    this.nameData.values.name = "Defender";
    this.styleData.values.color = 9 /* EnemyTriangle */;
    this.relationsData.values.team = this.game.arena;
    this.ai.viewRange = 0;
    this.ai.passiveRotation *= 2;
    this.physicsData.values.sides = 3;
    this.physicsData.values.size = DEFENDER_SIZE * Math.SQRT1_2;
    const count = this.physicsData.values.sides;
    const offset = 60 / (DEFENDER_SIZE * Math.SQRT1_2);
    for (let i = 0; i < count; ++i) {
      this.barrels.push(new Barrel(this, {
        ...TrapperDefinition,
        angle: PI2 * (i / count + 1 / (count * 2))
      }));
      const base = new AutoTurret(this, MountedTurretDefinition);
      base.influencedByOwnerInputs = true;
      const angle = base.ai.inputs.mouse.angle = PI2 * (i / count);
      base.positionData.values.y = this.physicsData.values.size * Math.sin(angle) * offset;
      base.positionData.values.x = this.physicsData.values.size * Math.cos(angle) * offset;
      base.physicsData.values.flags |= 1 /* absoluteRotation */;
    }
  }
  tick(tick) {
    super.tick(tick);
    if (this.ai.state !== 3 /* possessed */) {
      this.positionData.angle += this.ai.passiveRotation;
    }
  }
};

// src/Misc/BossManager.ts
var BossManager = class {
  constructor(arena) {
    /** The current boss spawned into the game */
    this.boss = null;
    /** A random boss will be selected out of these. */
    this.bossClasses = [Guardian, Summoner, FallenOverlord, FallenBooster, Defender];
    this.arena = arena;
  }
  findBossSpawnLocation() {
    const width = this.arena.width / 2;
    const height = this.arena.height / 2;
    const pos = this.arena.findSpawnLocation(width, height);
    return pos;
  }
  spawnBoss() {
    const TBoss = this.bossClasses[Math.floor(Math.random() * this.bossClasses.length)];
    this.boss = new TBoss(this.arena.game);
    const { x, y } = this.findBossSpawnLocation();
    this.boss.positionData.values.x = x;
    this.boss.positionData.values.y = y;
    const deleteMixin = this.boss.delete.bind(this.boss);
    this.boss.delete = () => {
      deleteMixin();
      this.boss = null;
    };
  }
  tick(tick) {
    if (tick >= 1 && tick % bossSpawningInterval === 0 && !this.boss) {
      this.spawnBoss();
    }
  }
};

// src/Entity/Misc/ArenaCloser.ts
var ArenaCloser = class _ArenaCloser extends TankBody {
  static {
    /** Size of a level 0 Arena Closer. */
    this.BASE_SIZE = 175;
  }
  constructor(game) {
    const inputs = new Inputs();
    const camera = new CameraEntity(game);
    super(game, camera, inputs);
    camera.cameraData.values.player = this;
    camera.setLevel(300);
    this.scaleFactor = 1;
    this.scale(_ArenaCloser.BASE_SIZE / this.baseSize);
    this.relationsData.values.team = game.arena;
    this.ai = new AI(this);
    this.ai.inputs = inputs;
    this.ai.viewRange = Infinity;
    this.setTank(16 /* ArenaCloser */);
    this.nameData.values.name = "Arena Closer";
    this.styleData.values.color = 12 /* Neutral */;
    this.positionData.values.flags |= 2 /* canMoveThroughWalls */;
    this.physicsData.values.flags |= 256 /* canEscapeArena */;
    for (let i = 0 /* MovementSpeed */; i < 5 /* BodyDamage */; ++i) camera.setStat(i, 7);
    this.ai.aimSpeed = this.barrels[0].bulletAccel * 1.6;
    this.setInvulnerability(true);
    this.ai.movementSpeed = this.cameraEntity.cameraData.values.movementSpeed = 5;
    this.healthData.values.health = this.healthData.values.maxHealth = 1e4;
    this.damagePerTick = 45;
  }
  tick(tick) {
    this.inputs = this.ai.inputs;
    if (this.ai.state === 0 /* idle */) {
      const angle = this.positionData.values.angle + this.ai.passiveRotation;
      const mag = Math.sqrt((this.inputs.mouse.x - this.positionData.values.x) ** 2 + (this.inputs.mouse.y - this.positionData.values.y) ** 2);
      this.inputs.mouse.set({
        x: this.positionData.values.x + Math.cos(angle) * mag,
        y: this.positionData.values.y + Math.sin(angle) * mag
      });
    }
    super.tick(tick);
  }
};

// src/Entity/Misc/TeamEntity.ts
var ColorsTeamName = {
  [0 /* Border */]: "BORDER",
  [1 /* Barrel */]: "BARREL",
  [2 /* Tank */]: "TANK",
  [3 /* TeamBlue */]: "BLUE",
  [4 /* TeamRed */]: "RED",
  [5 /* TeamPurple */]: "PURPLE",
  [6 /* TeamGreen */]: "GREEN",
  [7 /* Shiny */]: "SHINY",
  [8 /* EnemySquare */]: "SQUARE",
  [9 /* EnemyTriangle */]: "TRIANGLE",
  [10 /* EnemyPentagon */]: "PENTAGON",
  [18 /* EnemyHexagon */]: "HEXAGON",
  [11 /* EnemyCrasher */]: "CRASHER",
  [12 /* Neutral */]: "NEUTRAL",
  [13 /* ScoreboardBar */]: "SCOREBOARD",
  [14 /* Box */]: "MAZE",
  [15 /* EnemyTank */]: "ENEMY",
  [16 /* NecromancerSquare */]: "SUNCHIP",
  [17 /* Fallen */]: "FALLEN"
};
var TeamEntity = class extends Entity {
  constructor(game, color, name = ColorsTeamName[color] || "UNKNOWN") {
    super(game);
    /** This group makes `this` a team entity in the first place. */
    this.teamData = new TeamGroup(this);
    /** The team's spawn base. */
    this.base = null;
    this.teamData.values.teamColor = color;
    this.teamName = name;
  }
  static isTeam(entity) {
    if (!entity) return false;
    return !!entity.teamData;
  }
  static setTeam(team, entity) {
    if (!Entity.exists(entity)) return;
    entity.relationsData.values.team = team;
    entity.styleData.color = team.teamData.values.teamColor;
    if (TankBody.isTank(entity)) {
      entity.cameraEntity.relationsData.values.team = team;
    }
  }
};

// src/Native/Arena.ts
var ArenaEntity = class extends Entity {
  constructor(game) {
    super(game);
    /** Always existant arena field group. Present in all arenas. */
    this.arenaData = new ArenaGroup(this);
    /** Always existant team field group. Present in all (or maybe just ffa) arenas. */
    this.teamData = new TeamGroup(this);
    /** Whether or not the arena allows new players to spawn. */
    this.state = -1 /* COUNTDOWN */;
    this.shapeScoreRewardMultiplier = 1;
    /** The boss spawner. Set to null in gamemode file to disable boss spawning. */
    this.bossManager = new BossManager(this);
    /** Scoreboard leader */
    this.leader = null;
    /** Controller of all shapes in the arena. */
    this.shapes = new ShapeManager(this);
    /** Padding between arena size and maximum movement border. */
    this.ARENA_PADDING = 200;
    this.updateBounds(this.width = 22300, this.height = 22300);
    this.arenaData.values.topY = -this.height / 2;
    this.arenaData.values.bottomY = this.height / 2;
    this.arenaData.values.leftX = -this.width / 2;
    this.arenaData.values.rightX = this.width / 2;
    this.arenaData.values.flags = 8 /* gameReadyStart */;
    this.arenaData.values.playersNeeded = 0;
    this.arenaData.values.ticksUntilStart = countdownDuration;
    this.teamData.values.teamColor = 12 /* Neutral */;
  }
  static {
    /** Gamemode id to be used for gamemode listing */
    this.GAMEMODE_ID = null;
  }
  /** Returns if the arena is open */
  isOpen() {
    return this.state === 0 /* OPEN */;
  }
  /** Returns if the arena is counting down to open */
  isCountingDown() {
    return this.state === -1 /* COUNTDOWN */;
  }
  /** Returns if the arena game is over */
  isGameOver() {
    return this.state === 1 /* OVER */;
  }
  /** Returns if the arena is closing */
  isClosing() {
    return this.state === 2 /* CLOSING */;
  }
  /** Returns if the arena is closed */
  isClosed() {
    return this.state === 3 /* CLOSED */;
  }
  /**
   * Finds a spawnable location on the map within the given width and height.
   */
  findSpawnLocation(width = this.width, height = this.height) {
    const pos = {
      x: ~~(Math.random() * width - width / 2),
      y: ~~(Math.random() * height - height / 2)
    };
    for (let i = 0; i < 20; ++i) {
      if (!this.isValidSpawnLocation(pos.x, pos.y)) {
        pos.x = ~~(Math.random() * width - width / 2);
        pos.y = ~~(Math.random() * height - height / 2);
        continue;
      }
      const entity = this.game.entities.collisionManager.getFirstMatch(pos.x, pos.y, 1e3, 1e3, (entity2) => {
        if (!(TankBody.isTank(entity2) || AbstractBoss.isBoss(entity2))) return false;
        const dX = entity2.positionData.values.x - pos.x;
        const dY = entity2.positionData.values.y - pos.y;
        return dX * dX + dY * dY < 1e6;
      });
      if (entity) {
        pos.x = ~~(Math.random() * width - width / 2);
        pos.y = ~~(Math.random() * height - height / 2);
        continue;
      }
      break;
    }
    return pos;
  }
  findPlayerSpawnLocation() {
    let pos = this.findSpawnLocation();
    for (let i = 0; i < 20; ++i) {
      if (Math.max(pos.x, pos.y) < this.arenaData.values.rightX / 2 && Math.min(pos.x, pos.y) > this.arenaData.values.leftX / 2) {
        pos = this.findSpawnLocation();
        continue;
      }
      break;
    }
    return pos;
  }
  /** Checks if players or shapes can spawn at the given coordinates. */
  isValidSpawnLocation(x, y) {
    return true;
  }
  /**
   * Updates the scoreboard / leaderboard arena fields.
   */
  updateScoreboard(scoreboardPlayers) {
    const scoreboardCount = this.arenaData.scoreboardAmount = this.arenaData.values.flags & 4 /* hiddenScores */ ? 0 : Math.min(scoreboardPlayers.length, 10);
    if (!scoreboardCount) {
      if (this.arenaData.values.flags & 2 /* showsLeaderArrow */) {
        this.arenaData.flags ^= 2 /* showsLeaderArrow */;
      }
      return;
    }
    scoreboardPlayers.sort((p1, p2) => p2.scoreData.values.score - p1.scoreData.values.score);
    this.leader = scoreboardPlayers[0];
    this.arenaData.flags |= 2 /* showsLeaderArrow */;
    for (let i = 0; i < scoreboardCount; i = i + 1) {
      const player = scoreboardPlayers[i];
      if (player.styleData.values.color === 2 /* Tank */) this.arenaData.values.scoreboardColors[i] = 13 /* ScoreboardBar */;
      else this.arenaData.values.scoreboardColors[i] = player.styleData.values.color;
      this.arenaData.values.scoreboardNames[i] = player.nameData.values.name;
      this.arenaData.values.scoreboardScores[i] = player.scoreData.values.score;
      this.arenaData.values.scoreboardTanks[i] = player["_currentTank"];
    }
  }
  /** Updates scoreboard and finalizes CLOSING of arena */
  updateArenaState() {
    if (this.game.tick % scoreboardUpdateInterval !== 0) return;
    const players = this.getAlivePlayers();
    this.updateScoreboard(players);
    if (players.length === 0 && this.state === 2 /* CLOSING */) {
      this.state = 3 /* CLOSED */;
      setTimeout(() => {
        this.game.end();
      }, 1e4);
      return;
    }
  }
  /** Deals with countdown screen and game start logic. */
  manageCountdown() {
    const isReady = this.arenaData.values.flags & 8 /* gameReadyStart */;
    if (isReady) this.arenaData.ticksUntilStart--;
    if (this.state === -1 /* COUNTDOWN */ && isReady && this.arenaData.values.ticksUntilStart < 0) {
      this.onGameStarted();
    }
    for (const [client, name] of this.game.clientsAwaitingSpawn) {
      const camera = client.camera;
      if (!Entity.exists(camera)) continue;
      if (this.state === -1 /* COUNTDOWN */) {
        camera.cameraData.flags = 4 /* gameWaitingStart */;
        continue;
      }
      client.createAndSpawnPlayer(name);
      if (camera.cameraData.values.flags & 4 /* gameWaitingStart */) {
        camera.cameraData.values.flags &= ~4 /* gameWaitingStart */;
      }
      this.game.clientsAwaitingSpawn.delete(client);
    }
  }
  /** Returns all alive, player controlled tanks. */
  getAlivePlayers() {
    const players = [];
    for (const client of this.game.clients) {
      const entity = client.camera?.cameraData.values.player;
      if (Entity.exists(entity) && TankBody.isTank(entity)) players.push(entity);
    }
    return players;
  }
  /** Returns all alive, player controlled tanks on the given team */
  getTeamPlayers(team) {
    const players = this.getAlivePlayers();
    const teamPlayers = [];
    for (let i = 0; i < players.length; ++i) {
      const entity = players[i];
      if (entity.relationsData.values.team === team) teamPlayers.push(entity);
    }
    return teamPlayers;
  }
  /**
   * Updates the size of the map. It should be the only way to modify arena size.
   */
  updateBounds(arenaWidth, arenaHeight) {
    this.width = arenaWidth;
    this.height = arenaHeight;
    this.arenaData.topY = -arenaHeight / 2;
    this.arenaData.bottomY = arenaHeight / 2;
    this.arenaData.leftX = -arenaWidth / 2;
    this.arenaData.rightX = arenaWidth / 2;
  }
  /**
   * Allows the arena to decide how players are spawned into the game.
   */
  spawnPlayer(tank, client) {
    const success = this.attemptFactorySpawn(tank);
    if (success) return;
    const { x, y } = this.findPlayerSpawnLocation();
    tank.positionData.values.x = x;
    tank.positionData.values.y = y;
  }
  attemptFactorySpawn(tank) {
    if (Math.random() > factorySpawnChance) return false;
    const team = tank.relationsData.values.team;
    if (!TeamEntity.isTeam(team)) return false;
    const teammates = this.getTeamPlayers(team);
    const factories = [];
    for (const teammate of teammates) {
      if (teammate.currentTank === 52 /* Factory */ && !teammate.deletionAnimation) {
        factories.push(teammate);
      }
    }
    if (factories.length === 0) return false;
    const factory = randomFrom(factories);
    const { x, y } = factory.getWorldPosition();
    const barrel = factory.barrels[0];
    const shootAngle = barrel.definition.angle + factory.positionData.values.angle;
    tank.positionData.values.x = x + Math.cos(shootAngle) * barrel.physicsData.values.size - Math.sin(shootAngle) * barrel.definition.offset * factory.scaleFactor;
    tank.positionData.values.y = y + Math.sin(shootAngle) * barrel.physicsData.values.size + Math.cos(shootAngle) * barrel.definition.offset * factory.scaleFactor;
    tank.addVelocity(shootAngle, 25);
    return true;
  }
  /**
   * Closes the arena.
   */
  close() {
    for (const client of this.game.clients) {
      client.notify("Arena closed: No players can join", 16711680, -1);
    }
    this.state = 2 /* CLOSING */;
    this.arenaData.flags |= 1 /* noJoining */;
    const acCount = Math.floor(Math.sqrt(this.width) / 10);
    const radius = this.width * Math.SQRT1_2 + 5e3;
    for (let i = 0; i < acCount; ++i) {
      const ac = new ArenaCloser(this.game);
      const angle = i / acCount * PI2;
      ac.positionData.values.x = Math.cos(angle) * radius;
      ac.positionData.values.y = Math.sin(angle) * radius;
      ac.positionData.values.angle = angle + Math.PI;
    }
    saveToLog("Arena Closing", "Arena running at `" + this.game.gamemode + "` is now closing.", 16771177);
  }
  /** This code will be executed once per game, when the countdown ends and players are spawned into the game. */
  onGameStarted() {
    this.state = 0 /* OPEN */;
  }
  tick(tick) {
    this.shapes.tick();
    this.updateArenaState();
    this.manageCountdown();
    if (this.leader && this.arenaData.values.flags & 2 /* showsLeaderArrow */) {
      this.arenaData.leaderX = this.leader.positionData.values.x;
      this.arenaData.leaderY = this.leader.positionData.values.y;
    }
    this.bossManager?.tick(tick);
  }
};

// src/Gamemodes/FFA.ts
var FFAArena = class extends ArenaEntity {
  static {
    this.GAMEMODE_ID = "ffa";
  }
};

// src/Gamemodes/Survival.ts
var MIN_PLAYERS = 4;
var SCORE_PER_TICK = 0.2;
var SurvivalShapeManager = class extends ShapeManager {
  get wantedShapes() {
    const ratio = Math.ceil(Math.pow(this.game.arena.width / 2500, 2));
    return Math.floor(12.5 * ratio);
  }
};
var SurvivalArena = class extends ArenaEntity {
  constructor(game) {
    super(game);
    /** Limits shape count to floor(12.5 * player count) */
    this.shapes = new SurvivalShapeManager(this);
    this.shapeScoreRewardMultiplier = 3;
    this.arenaData.values.flags &= ~8 /* gameReadyStart */;
    this.arenaData.values.playersNeeded = MIN_PLAYERS;
    this.setSurvivalArenaSize(0);
  }
  static {
    this.GAMEMODE_ID = "survival";
  }
  updateArenaState() {
    const players = this.getAlivePlayers();
    const aliveCount = players.length;
    this.setSurvivalArenaSize(aliveCount);
    if (this.game.tick % scoreboardUpdateInterval === 0) {
      this.updateScoreboard(players);
    }
    if (aliveCount <= 1 && this.state === 0 /* OPEN */) {
      this.state = 1 /* OVER */;
      this.close();
    }
    if (aliveCount === 0 && this.state === 2 /* CLOSING */) {
      this.state = 3 /* CLOSED */;
      setTimeout(() => {
        this.game.end();
      }, 5e3);
      return;
    }
  }
  setSurvivalArenaSize(playerCount) {
    const arenaSize5 = Math.floor(25 * Math.sqrt(Math.max(playerCount, 1))) * 100;
    this.updateBounds(arenaSize5, arenaSize5);
  }
  manageCountdown() {
    if (this.state === -1 /* COUNTDOWN */) {
      this.arenaData.playersNeeded = MIN_PLAYERS - this.game.clientsAwaitingSpawn.size;
      if (this.arenaData.values.playersNeeded <= 0) {
        this.arenaData.flags |= 8 /* gameReadyStart */;
      } else {
        this.arenaData.ticksUntilStart = countdownDuration;
        if (this.arenaData.flags & 8 /* gameReadyStart */) this.arenaData.flags &= ~8 /* gameReadyStart */;
      }
    }
    super.manageCountdown();
  }
  onGameStarted() {
    super.onGameStarted();
    this.setSurvivalArenaSize(this.game.clientsAwaitingSpawn.size);
    this.arenaData.flags |= 1 /* noJoining */;
  }
  tick(tick) {
    for (const client of this.game.clients) {
      const camera = client.camera;
      if (camera && Entity.exists(camera.cameraData.values.player)) camera.addScore(SCORE_PER_TICK);
    }
    super.tick(tick);
  }
};

// src/Entity/Misc/BaseDrones.ts
var DroneSpawnerDefinition = (count) => ({
  angle: 0,
  offset: 0,
  size: 95,
  width: 42,
  delay: 0,
  reload: 0,
  recoil: 0,
  isTrapezoid: true,
  trapezoidDirection: 0,
  addon: null,
  droneCount: count,
  canControlDrones: true,
  bullet: {
    type: "drone",
    sizeRatio: 1,
    health: 1e3,
    damage: 1,
    speed: 2.7,
    scatterRate: 1,
    lifeLength: -1,
    absorbtionFactor: 1
  }
});
var BaseDrones = class extends ObjectEntity {
  constructor(base, droneCount = 12) {
    super(base.game);
    /** Fake camera entity, needed for BarrelBase. */
    this.cameraEntity = this;
    /** Base reload value for internal calculations. */
    this.reloadTime = 15;
    /** Needed for BarrelBase */
    this.inputs = new Inputs();
    this.isPhysical = false;
    this.physicsData.values.sides = 0;
    this.physicsData.values.size = 50;
    this.physicsData.values.absorbtionFactor = 0;
    this.physicsData.values.pushFactor = 0;
    this.physicsData.values.flags |= 64 /* isBase */;
    this.positionData.values.x = base.positionData.values.x;
    this.positionData.values.y = base.positionData.values.y;
    this.relationsData.values.owner = base;
    this.relationsData.values.team = base.relationsData.values.team;
    this.styleData.values.color = base.styleData.values.color;
    this.droneSpawner = new Barrel(this, DroneSpawnerDefinition(droneCount));
    this.droneSpawner.styleData.values.flags = this.styleData.values.flags ^= 1 /* isVisible */;
  }
};

// src/Entity/Misc/TeamBase.ts
var TeamBase = class extends LivingEntity {
  constructor(game, team, x, y, width, height, shielded = true, droneSpawnerCount = 1, droneCount = 12) {
    super(game);
    this.setGlobalEntity();
    this.relationsData.values.team = team;
    if (team instanceof TeamEntity) team.base = this;
    this.positionData.values.x = x;
    this.positionData.values.y = y;
    this.physicsData.values.width = width;
    this.physicsData.values.size = height;
    this.physicsData.values.sides = 2;
    this.physicsData.values.flags |= 8 /* noOwnTeamCollision */ | 64 /* isBase */;
    this.physicsData.values.pushFactor = 2;
    this.physicsData.values.absorbtionFactor = 0;
    this.styleData.values.opacity = 0.1;
    this.styleData.values.borderWidth = 0;
    this.styleData.values.color = team.teamData.teamColor;
    this.styleData.values.flags |= 8 /* renderFirst */ | 128 /* hasNoDmgIndicator */;
    this.damagePerTick = 5;
    this.minDamageMultiplier = 1;
    this.maxDamageMultiplier = 1;
    this.damageReduction = 0;
    if (!shielded) {
      this.physicsData.values.pushFactor = 0;
      this.damagePerTick = 0;
    } else {
      this.createDrones(droneSpawnerCount, droneCount);
    }
    this.healthData.flags |= 1 /* hiddenHealthbar */;
    this.healthData.health = this.healthData.values.maxHealth = 703743;
  }
  createDrones(droneSpawnerCount, droneCount) {
    for (let i = 0; i < droneSpawnerCount; ++i) {
      const droneSpawner = new BaseDrones(this, droneCount);
      droneSpawner.positionData.values.x = this.positionData.values.x;
      droneSpawner.positionData.values.y = this.physicsData.values.width === this.physicsData.values.size ? this.positionData.values.y : this.physicsData.values.width * (i + 1) / (droneSpawnerCount + 1) - this.physicsData.values.width / 2;
    }
  }
  tick(tick) {
    this.healthData.health = this.healthData.values.maxHealth;
    this.lastDamageTick = tick;
  }
};

// src/Gamemodes/Team2.ts
var arenaSize = 11150;
var baseWidth = arenaSize / (3 + 1 / 3) * 0.6;
var Teams2Arena = class extends ArenaEntity {
  constructor(game) {
    super(game);
    /** Maps clients to their teams */
    this.playerTeamMap = /* @__PURE__ */ new WeakMap();
    this.updateBounds(arenaSize * 2, arenaSize * 2);
    this.blueTeamEntity = new TeamEntity(this.game, 3 /* TeamBlue */);
    this.redTeamEntity = new TeamEntity(this.game, 4 /* TeamRed */);
    new TeamBase(game, this.blueTeamEntity, -arenaSize + baseWidth / 2, 0, arenaSize * 2, baseWidth, true, 12, 2);
    new TeamBase(game, this.redTeamEntity, arenaSize - baseWidth / 2, 0, arenaSize * 2, baseWidth, true, 12, 2);
  }
  static {
    this.GAMEMODE_ID = "teams";
  }
  decideTeam(client) {
    const team = this.playerTeamMap.get(client) || randomFrom([this.blueTeamEntity, this.redTeamEntity]);
    this.playerTeamMap.set(client, team);
    return team;
  }
  spawnPlayer(tank, client) {
    const team = this.decideTeam(client);
    TeamEntity.setTeam(team, tank);
    const success = this.attemptFactorySpawn(tank);
    if (success) return;
    const base = team.base;
    if (!base) return super.spawnPlayer(tank, client);
    const pos = getRandomPosition(base);
    tank.positionData.x = pos.x;
    tank.positionData.y = pos.y;
  }
};

// src/Gamemodes/Team4.ts
var arenaSize2 = 11150;
var baseSize = arenaSize2 / (3 + 1 / 3);
var Teams4Arena = class extends ArenaEntity {
  constructor(game) {
    super(game);
    /** Maps clients to their teams */
    this.playerTeamMap = /* @__PURE__ */ new WeakMap();
    this.updateBounds(arenaSize2 * 2, arenaSize2 * 2);
    this.blueTeamEntity = new TeamEntity(this.game, 3 /* TeamBlue */);
    this.redTeamEntity = new TeamEntity(this.game, 4 /* TeamRed */);
    this.purpleTeamEntity = new TeamEntity(this.game, 5 /* TeamPurple */);
    this.greenTeamEntity = new TeamEntity(this.game, 6 /* TeamGreen */);
    new TeamBase(game, this.blueTeamEntity, -arenaSize2 + baseSize / 2, -arenaSize2 + baseSize / 2, baseSize, baseSize);
    new TeamBase(game, this.redTeamEntity, arenaSize2 - baseSize / 2, arenaSize2 - baseSize / 2, baseSize, baseSize);
    new TeamBase(game, this.purpleTeamEntity, arenaSize2 - baseSize / 2, -arenaSize2 + baseSize / 2, baseSize, baseSize);
    new TeamBase(game, this.greenTeamEntity, -arenaSize2 + baseSize / 2, arenaSize2 - baseSize / 2, baseSize, baseSize);
  }
  static {
    this.GAMEMODE_ID = "4teams";
  }
  decideTeam(client) {
    const team = this.playerTeamMap.get(client) || randomFrom([this.blueTeamEntity, this.redTeamEntity, this.purpleTeamEntity, this.greenTeamEntity]);
    this.playerTeamMap.set(client, team);
    return team;
  }
  spawnPlayer(tank, client) {
    const team = this.decideTeam(client);
    TeamEntity.setTeam(team, tank);
    const success = this.attemptFactorySpawn(tank);
    if (success) return;
    const base = team.base;
    if (!base) return super.spawnPlayer(tank, client);
    const pos = getRandomPosition(base);
    tank.positionData.x = pos.x;
    tank.positionData.y = pos.y;
  }
};

// src/Entity/Misc/Dominator.ts
var Dominator = class _Dominator extends TankBody {
  constructor(arena, base, pTankId = null) {
    const tankId = pTankId || randomFrom(_Dominator.DOMINATOR_CLASSES);
    const inputs = new Inputs();
    const camera = new CameraEntity(arena.game);
    super(arena.game, camera, inputs);
    this.prefix = "";
    camera.cameraData.values.player = this;
    camera.setLevel(75);
    this.scaleFactor = 1;
    this.scale(_Dominator.SIZE / this.baseSize);
    this.setTank(tankId);
    this.relationsData.values.team = arena;
    this.physicsData.values.size = _Dominator.SIZE;
    this.styleData.values.color = 12 /* Neutral */;
    this.ai = new AI(this, true);
    this.ai.inputs = inputs;
    this.ai.movementSpeed = 0;
    this.ai.viewRange = 2e3;
    this.ai.doAimPrediction = true;
    const def = this.definition = Object.assign({}, this.definition);
    def.speed = camera.cameraData.values.movementSpeed = 0;
    this.nameData.values.name = "Dominator";
    this.nameData.values.flags |= 1 /* hiddenName */;
    this.physicsData.values.absorbtionFactor = 0;
    this.positionData.values.x = base.positionData.values.x;
    this.positionData.values.y = base.positionData.values.y;
    this.scoreReward = 0;
    camera.cameraData.values.player = this;
    this.base = base;
    this.damagePerTick = 10;
    if (this.styleData.values.flags & 4 /* isFlashing */) {
      this.styleData.values.flags ^= 4 /* isFlashing */;
      this.damageReduction = 1;
    }
    this.entityTags |= 4 /* isDominator */;
  }
  static {
    /** Size of a dominator */
    this.SIZE = 160;
  }
  static {
    /** All dominator tank classes */
    this.DOMINATOR_CLASSES = [45 /* DominatorD */, 46 /* DominatorG */, 47 /* DominatorT */];
  }
  static isDominator(entity) {
    if (!ObjectEntity.isObject(entity)) return false;
    return !!(entity.entityTags & 4 /* isDominator */);
  }
  onDeath(killer) {
    const killerTeam = killer.relationsData.values.team;
    if (TeamEntity.isTeam(killerTeam) && this.relationsData.values.team === this.game.arena) {
      this.relationsData.team = killerTeam;
      this.styleData.color = killerTeam.teamData.values.teamColor;
      this.game.broadcast().u8(3 /* Notification */).stringNT(`The ${this.prefix}${this.nameData.values.name} is now controlled by ${killerTeam.teamName || "a mysterious group"}`).u32(ColorsHexCode[killerTeam.teamData.values.teamColor]).float(7500).stringNT("").send();
      for (const client of this.game.clients) {
        const camera = client.camera;
        if (!camera) continue;
        if (camera.relationsData.values.team === this.relationsData.values.team) {
          client.notify(`Press H to take control of the ${this.nameData.values.name}`, ColorsHexCode[killerTeam.teamData.values.teamColor]);
        }
      }
    } else {
      this.relationsData.team = this.game.arena;
      this.styleData.color = this.game.arena.teamData.teamColor;
      this.game.broadcast().u8(3 /* Notification */).stringNT(`The ${this.prefix}${this.nameData.values.name} is being contested`).u32(ColorsHexCode[12 /* Neutral */]).float(7500).stringNT("").send();
    }
    this.base.styleData.color = this.styleData.values.color;
    this.base.relationsData.team = this.relationsData.values.team;
    this.healthData.health = this.healthData.values.maxHealth;
    for (let i = 1; i <= this.game.entities.lastId; ++i) {
      const entity = this.game.entities.inner[i];
      if (entity instanceof Bullet && entity.relationsData.values.owner === this) entity.destroy();
    }
    if (this.ai.state === 3 /* possessed */) {
      this.ai.inputs.deleted = true;
      this.ai.inputs = this.inputs = new Inputs();
      this.ai.state = 0 /* idle */;
    }
  }
  tick(tick) {
    if (!this.barrels.length) return super.tick(tick);
    this.ai.aimSpeed = this.barrels[0].bulletAccel;
    this.inputs = this.ai.inputs;
    if (this.ai.state === 0 /* idle */) {
      const angle = this.positionData.values.angle + this.ai.passiveRotation;
      const mag = Math.sqrt((this.inputs.mouse.x - this.positionData.values.x) ** 2 + (this.inputs.mouse.y - this.positionData.values.y) ** 2);
      this.inputs.mouse.set({
        x: this.positionData.values.x + Math.cos(angle) * mag,
        y: this.positionData.values.y + Math.sin(angle) * mag
      });
    }
    super.tick(tick);
  }
};

// src/Gamemodes/Domination.ts
var arenaSize3 = 11150;
var baseSize2 = arenaSize3 / (3 + 1 / 3);
var domBaseSize = baseSize2 / 2;
var enableScoreboard = false;
var TEAM_COLORS = [3 /* TeamBlue */, 4 /* TeamRed */];
var DominationArena = class extends ArenaEntity {
  constructor(game) {
    super(game);
    /** All dominators in game */
    this.dominators = [];
    /** All team entities in game */
    this.teams = [];
    /** Maps clients to their teams */
    this.playerTeamMap = /* @__PURE__ */ new WeakMap();
    this.shapeScoreRewardMultiplier = 2;
    this.updateBounds(arenaSize3 * 2, arenaSize3 * 2);
    this.arenaData.values.flags |= 4 /* hiddenScores */;
    let flipLeft = Math.random() > 0.5 ? 1 : -1;
    let flipRight = Math.random() > 0.5 ? -1 : 1;
    for (let i = 0; i < TEAM_COLORS.length; i++) {
      const teamColor = TEAM_COLORS[i];
      const team = new TeamEntity(this.game, teamColor);
      const side = i % 2 !== 0 ? 1 : -1;
      const x = side * arenaSize3 - side * baseSize2 / 2;
      const y = side * (side === 1 ? flipLeft : flipRight) * (arenaSize3 - baseSize2 / 2);
      flipLeft *= side;
      flipRight *= -side;
      const teamBase = new TeamBase(game, team, x, y, baseSize2, baseSize2);
      this.teams.push(team);
    }
    const SE = new Dominator(this, new TeamBase(game, this, arenaSize3 / 2.5, arenaSize3 / 2.5, domBaseSize, domBaseSize, false));
    SE.prefix = "SE ";
    const SW = new Dominator(this, new TeamBase(game, this, arenaSize3 / -2.5, arenaSize3 / 2.5, domBaseSize, domBaseSize, false));
    SW.prefix = "SW ";
    const NW = new Dominator(this, new TeamBase(game, this, arenaSize3 / -2.5, arenaSize3 / -2.5, domBaseSize, domBaseSize, false));
    NW.prefix = "NW ";
    const NE = new Dominator(this, new TeamBase(game, this, arenaSize3 / 2.5, arenaSize3 / -2.5, domBaseSize, domBaseSize, false));
    NE.prefix = "NE ";
    this.dominators.push(SE, SW, NW, NE);
  }
  static {
    this.GAMEMODE_ID = "dom";
  }
  decideTeam(client) {
    const team = this.playerTeamMap.get(client) || randomFrom(this.teams);
    this.playerTeamMap.set(client, team);
    return team;
  }
  spawnPlayer(tank, client) {
    const team = this.decideTeam(client);
    TeamEntity.setTeam(team, tank);
    const success = this.attemptFactorySpawn(tank);
    if (success) return;
    const teamBase = team.base;
    if (!teamBase) return super.spawnPlayer(tank, client);
    const pos = getRandomPosition(teamBase);
    tank.positionData.values.x = pos.x;
    tank.positionData.values.y = pos.y;
  }
  getTeamDominatorCount(team) {
    let doms = 0;
    for (const dominator of this.dominators) {
      if (dominator.relationsData.values.team === team) doms++;
    }
    return doms;
  }
  updateScoreboard() {
    this.dominators.sort((d1, d2) => d2.healthData.values.health - d1.healthData.values.health);
    const length = Math.min(10, this.dominators.length);
    for (let i = 0; i < length; ++i) {
      const dom = this.dominators[i];
      const team = dom.relationsData.values.team;
      const isTeamATeam = team instanceof TeamEntity;
      if (dom.styleData.values.color === 2 /* Tank */) this.arenaData.values.scoreboardColors[i] = 13 /* ScoreboardBar */;
      else this.arenaData.values.scoreboardColors[i] = dom.styleData.values.color;
      this.arenaData.values.scoreboardNames[i] = dom.prefix || dom.nameData.values.name;
      this.arenaData.values.scoreboardTanks[i] = -1;
      this.arenaData.values.scoreboardScores[i] = dom.healthData.values.health;
      this.arenaData.values.scoreboardSuffixes[i] = " HP";
    }
    this.arenaData.scoreboardAmount = length;
  }
  updateArenaState() {
    if (enableScoreboard) this.updateScoreboard();
    const dominatorCount = this.dominators.length;
    for (const team of this.teams) {
      if (this.getTeamDominatorCount(team) === dominatorCount) {
        if (this.state === 0 /* OPEN */) {
          this.game.broadcast().u8(3 /* Notification */).stringNT(`${team.teamName} HAS WON THE GAME!`).u32(ColorsHexCode[team.teamData.values.teamColor]).float(-1).stringNT("").send();
          this.state = 1 /* OVER */;
          setTimeout(() => {
            this.close();
          }, 5e3);
        }
      }
    }
    for (let i = this.dominators.length; i-- > 0; ) {
      const dom = this.dominators[i];
      if (!Entity.exists(dom)) {
        const pop = this.dominators.pop();
        if (pop && i < this.dominators.length) this.dominators[i] = pop;
      }
    }
    if (this.state === 2 /* CLOSING */ && this.getAlivePlayers().length === 0) {
      this.state = 3 /* CLOSED */;
      setTimeout(() => {
        this.game.end();
      }, 1e4);
      return;
    }
  }
};

// src/Gamemodes/Tag.ts
var TEAM_COLORS2 = [3 /* TeamBlue */, 4 /* TeamRed */, 5 /* TeamPurple */, 6 /* TeamGreen */];
var MIN_PLAYERS2 = TEAM_COLORS2.length * 1;
var ARENA_SIZE = 11150;
var SHRINK_AMOUNT = 100;
var SHRINK_INTERVAL = 15 * tps;
var MIN_SIZE = 6600;
var ENABLE_DOMINATOR = false;
var TagShapeManager = class extends ShapeManager {
  get wantedShapes() {
    const size = (this.game.arena.width + this.game.arena.height) / 2;
    const ratio = Math.ceil(Math.pow(size / 2500, 2));
    return Math.floor(12.5 * ratio);
  }
};
var TagArena = class extends ArenaEntity {
  constructor(game) {
    super(game);
    this.shapes = new TagShapeManager(this);
    /** All team entities in game */
    this.teams = [];
    /** Maps teams to their total score. */
    this.teamScoreMap = /* @__PURE__ */ new Map();
    /** Maps clients to their team */
    this.playerTeamMap = /* @__PURE__ */ new WeakMap();
    this.shapeScoreRewardMultiplier = 3;
    this.arenaData.values.flags |= 4 /* hiddenScores */;
    const teamOrder = TEAM_COLORS2.slice();
    shuffleArray(teamOrder);
    for (const teamColor of teamOrder) {
      const team = new TeamEntity(this.game, teamColor);
      this.teams.push(team);
    }
    if (ENABLE_DOMINATOR) {
      const domBaseSize2 = 3345 / 2;
      new Dominator(this, new TeamBase(game, this, 0, 0, domBaseSize2, domBaseSize2, false));
    }
    this.updateBounds(ARENA_SIZE * 2, ARENA_SIZE * 2);
  }
  static {
    this.GAMEMODE_ID = "tag";
  }
  decideTeam(client) {
    const team = this.playerTeamMap.get(client) || (this.getAlivePlayers().length <= MIN_PLAYERS2 ? this.teams[this.teams.length - 1] : this.teams[0]);
    this.playerTeamMap.set(client, team);
    return team;
  }
  spawnPlayer(tank, client) {
    const deathMixin = tank.onDeath.bind(tank);
    tank.onDeath = (killer) => {
      deathMixin(killer);
      if (this.game.clients.size < MIN_PLAYERS2) return;
      const team2 = tank.relationsData.values.team;
      const killerTeam = killer.relationsData.values.team;
      const playerIsATeam = team2 instanceof TeamEntity && this.teams.includes(team2);
      if (!playerIsATeam) return;
      const killerTeamIsATeam = killerTeam instanceof TeamEntity && this.teams.includes(killerTeam);
      if (killerTeamIsATeam) this.playerTeamMap.set(client, killerTeam);
      else this.playerTeamMap.set(client, team2);
    };
    const team = this.decideTeam(client);
    TeamEntity.setTeam(team, tank);
    this.updateTeamScores();
    const success = this.attemptFactorySpawn(tank);
    if (success) return;
    const { x, y } = this.findPlayerSpawnLocation();
    tank.positionData.values.x = x;
    tank.positionData.values.y = y;
  }
  updateScoreboard() {
    const length = Math.min(10, this.teams.length);
    for (let i = 0; i < length; ++i) {
      const team = this.teams[i];
      const playerCount = this.getTeamScore(team);
      this.arenaData.values.scoreboardColors[i] = team.teamData.values.teamColor;
      this.arenaData.values.scoreboardNames[i] = team.teamName;
      this.arenaData.values.scoreboardTanks[i] = -1;
      this.arenaData.values.scoreboardScores[i] = playerCount;
      this.arenaData.values.scoreboardSuffixes[i] = playerCount === 1 ? " player" : " players";
    }
    this.arenaData.scoreboardAmount = Math.min(10, length);
  }
  getTeamScore(team) {
    return this.teamScoreMap.get(team) || 0;
  }
  updateTeamScores() {
    for (let i = 0; i < this.teams.length; ++i) {
      const team = this.teams[i];
      this.teamScoreMap.set(team, this.getTeamPlayers(team).length);
    }
    this.teams.sort((t1, t2) => this.getTeamScore(t2) - this.getTeamScore(t1));
  }
  updateArenaState() {
    this.updateTeamScores();
    const length = Math.min(10, this.teams.length);
    const arenaPlayerCount = this.getAlivePlayers().length;
    const leaderTeam = this.teams[0];
    for (let i = 0; i < length; ++i) {
      const team = this.teams[i];
      if (this.state === 0 /* OPEN */ && this.getTeamScore(leaderTeam) === arenaPlayerCount && arenaPlayerCount >= MIN_PLAYERS2) {
        this.game.broadcastMessage(
          `${leaderTeam.teamName} HAS WON THE GAME!`,
          ColorsHexCode[leaderTeam.teamData.values.teamColor],
          -1
        );
        this.state = 1 /* OVER */;
        setTimeout(() => {
          this.close();
        }, 5e3);
      }
    }
    if (arenaPlayerCount === 0 && this.state === 2 /* CLOSING */) {
      this.state = 3 /* CLOSED */;
      setTimeout(() => {
        this.game.end();
      }, 1e4);
      return;
    }
    if (this.game.tick % scoreboardUpdateInterval === 0) {
      this.updateScoreboard();
    }
  }
  tick(tick) {
    super.tick(tick);
    if (tick % SHRINK_INTERVAL === 0 && this.width > MIN_SIZE) {
      this.updateBounds(this.width - SHRINK_AMOUNT, this.height - SHRINK_AMOUNT);
    }
  }
};

// src/Entity/Misc/Mothership.ts
var POSSESSION_TIMER = tps * 60 * 5;
var Mothership = class extends TankBody {
  constructor(game) {
    const inputs = new Inputs();
    const camera = new CameraEntity(game);
    super(game, camera, inputs);
    /** If the mothership's AI ever gets possessed, this is the tick that the possession started. */
    this.possessionStartTick = -1;
    this.relationsData.values.team = game.arena;
    this.styleData.values.color = 12 /* Neutral */;
    this.ai = new AI(this, true);
    this.ai.inputs = inputs;
    this.ai.viewRange = 2e3;
    camera.cameraData.values.player = this;
    this.setTank(27 /* Mothership */);
    camera.setLevel(140);
    this.nameData.values.name = "Mothership";
    this.scoreReward = 0;
    camera.cameraData.values.player = this;
    for (let i = 0 /* MovementSpeed */; i < 7 /* HealthRegen */; ++i) camera.setStat(i, 7);
    camera.setStat(7 /* HealthRegen */, 1);
    this.healthData.values.health = this.healthData.values.maxHealth = 7e3;
  }
  onDeath(killer) {
    if (this.game.arena.state >= 1 /* OVER */) return;
    const team = this.relationsData.values.team;
    const teamIsATeam = TeamEntity.isTeam(team);
    const killerTeam = killer.relationsData.values.team;
    const killerTeamIsATeam = TeamEntity.isTeam(killerTeam);
    this.game.broadcast().u8(3 /* Notification */).stringNT(`${killerTeamIsATeam ? killerTeam.teamName || "a mysterious group" : killer.nameData?.values.name || "an unnamed tank"} has destroyed ${teamIsATeam ? (team.teamName || "a mysterious group") + "'s" : "a"} Mothership!`).u32(killerTeamIsATeam ? ColorsHexCode[killerTeam.teamData.values.teamColor] : 0).float(-1).stringNT("").send();
  }
  delete() {
    if (this.relationsData.values.team?.teamData) this.relationsData.values.team.teamData.flags &= ~1 /* hasMothership */;
    super.delete();
  }
  tick(tick) {
    if (!this.barrels.length) return super.tick(tick);
    this.inputs = this.ai.inputs;
    if (this.ai.state === 0 /* idle */) {
      const angle = this.positionData.values.angle + this.ai.passiveRotation;
      const mag = Math.sqrt((this.inputs.mouse.x - this.positionData.values.x) ** 2 + (this.inputs.mouse.y - this.positionData.values.y) ** 2);
      this.inputs.mouse.set({
        x: this.positionData.values.x + Math.cos(angle) * mag,
        y: this.positionData.values.y + Math.sin(angle) * mag
      });
    } else if (this.ai.state === 3 /* possessed */ && this.possessionStartTick === -1) {
      this.possessionStartTick = tick;
    }
    if (this.possessionStartTick !== -1 && this.ai.state !== 3 /* possessed */) {
      this.possessionStartTick = -1;
    }
    if (this.possessionStartTick !== -1) {
      if (this.possessionStartTick !== -1 && this.ai.state !== 3 /* possessed */) {
        this.possessionStartTick = -1;
      } else if (this.inputs instanceof ClientInputs) {
        if (tick - this.possessionStartTick >= POSSESSION_TIMER) {
          this.inputs.deleted = true;
        } else if (tick - this.possessionStartTick === Math.floor(POSSESSION_TIMER - 10 * tps)) {
          this.inputs.client.notify("You only have 10 seconds left in control of the Mothership", ColorsHexCode[this.styleData.values.color], 5e3, "");
        }
      }
    }
    const team = this.relationsData.values.team;
    if (team?.teamData) {
      team.teamData.mothershipX = this.positionData.values.x;
      team.teamData.mothershipY = this.positionData.values.y;
      team.teamData.flags |= 1 /* hasMothership */;
    }
    super.tick(tick);
  }
};

// src/Gamemodes/Mothership.ts
var arenaSize4 = 11150;
var TEAM_COLORS3 = [3 /* TeamBlue */, 4 /* TeamRed */];
var MothershipArena = class extends ArenaEntity {
  constructor(game) {
    super(game);
    /** All team entities in game */
    this.teams = [];
    /** Motherships in game */
    this.motherships = [];
    /** Maps clients to their team */
    this.playerTeamMap = /* @__PURE__ */ new WeakMap();
    this.updateBounds(arenaSize4 * 2, arenaSize4 * 2);
    this.shapeScoreRewardMultiplier = 3;
    this.arenaData.values.flags |= 4 /* hiddenScores */;
    let randAngle = Math.random() * PI2;
    for (const teamColor of TEAM_COLORS3) {
      const team = new TeamEntity(this.game, teamColor);
      this.teams.push(team);
      const mot = new Mothership(this.game);
      this.motherships.push(mot);
      mot.relationsData.values.team = team;
      mot.styleData.values.color = team.teamData.values.teamColor;
      mot.positionData.values.x = Math.cos(randAngle) * arenaSize4 * 0.8;
      mot.positionData.values.y = Math.sin(randAngle) * arenaSize4 * 0.8;
      randAngle += PI2 / TEAM_COLORS3.length;
    }
  }
  static {
    this.GAMEMODE_ID = "mot";
  }
  decideTeam(client) {
    const team = this.playerTeamMap.get(client) || randomFrom(this.teams);
    this.playerTeamMap.set(client, team);
    return team;
  }
  spawnPlayer(tank, client) {
    const team = this.decideTeam(client);
    TeamEntity.setTeam(team, tank);
    const success = this.attemptFactorySpawn(tank);
    if (success) return;
    const { x, y } = this.findPlayerSpawnLocation();
    tank.positionData.values.x = x;
    tank.positionData.values.y = y;
  }
  updateScoreboard() {
    this.motherships.sort((m1, m2) => m2.healthData.values.health - m1.healthData.values.health);
    const length = Math.min(10, this.motherships.length);
    for (let i = 0; i < length; ++i) {
      const mothership = this.motherships[i];
      const team = mothership.relationsData.values.team;
      const isTeamATeam = TeamEntity.isTeam(team);
      if (mothership.styleData.values.color === 2 /* Tank */) this.arenaData.values.scoreboardColors[i] = 13 /* ScoreboardBar */;
      else this.arenaData.values.scoreboardColors[i] = mothership.styleData.values.color;
      this.arenaData.values.scoreboardNames[i] = isTeamATeam ? team.teamName : `Mothership ${i + 1}`;
      this.arenaData.values.scoreboardTanks[i] = -1;
      this.arenaData.values.scoreboardScores[i] = mothership.healthData.values.health;
      this.arenaData.values.scoreboardSuffixes[i] = " HP";
    }
    this.arenaData.scoreboardAmount = length;
  }
  updateArenaState() {
    for (let i = this.motherships.length; i-- > 0; ) {
      const mot = this.motherships[i];
      if (!Entity.exists(mot)) {
        const pop = this.motherships.pop();
        if (pop && i < this.motherships.length) this.motherships[i] = pop;
      }
    }
    if (this.motherships.length <= 1) {
      if (this.state === 0 /* OPEN */) {
        this.state = 1 /* OVER */;
        setTimeout(() => {
          this.close();
        }, 5e3);
      }
    }
    const players = this.getAlivePlayers();
    if (players.length === 0 && this.state === 2 /* CLOSING */) {
      this.state = 3 /* CLOSED */;
      setTimeout(() => {
        this.game.end();
      }, 1e4);
      return;
    }
    this.updateScoreboard();
  }
};

// src/Misc/MazeGenerator.ts
var MAZE_CELL_EMPTY = 0;
var MAZE_CELL_WALL = 1;
var MAZE_CELL_ACCESSIBLE = 2;
var MAZE_CELL_PLACED_WALL = 3;
var MazeGenerator = class {
  constructor(config2) {
    this.config = config2;
    this.maze = new Uint8Array(config2.size * config2.size);
  }
  /** Builds the maze */
  generate() {
    const seeds = [];
    const seedCount = this.config.baseSeedCount + Math.floor((Math.random() - 0.5) * this.config.seedCountVariation);
    const maxSeedCount = this.config.baseSeedCount + this.config.seedCountVariation;
    for (let i = 0; i < 1e4; i++) {
      if (seeds.length >= seedCount) break;
      let seed = {
        x: Math.floor(Math.random() * this.config.size - 1),
        y: Math.floor(Math.random() * this.config.size - 1)
      };
      if (seeds.some((a) => Math.abs(seed.x - a.x) <= 3 && Math.abs(seed.y - a.y) <= 3)) continue;
      if (seed.x <= 0 || seed.y <= 0 || seed.x >= this.config.size - 1 || seed.y >= this.config.size - 1) continue;
      seeds.push(seed);
      this.set(seed.x, seed.y, MAZE_CELL_WALL);
    }
    const direction = [
      [-1, 0],
      [1, 0],
      // left and right
      [0, -1],
      [0, 1]
      // up and down
    ];
    for (let seed of seeds) {
      let dir = direction[Math.floor(Math.random() * 4)];
      let termination = 1;
      while (termination >= this.config.terminationChance) {
        termination = Math.random();
        let [x, y] = dir;
        seed.x += x;
        seed.y += y;
        if (seed.x <= 0 || seed.y <= 0 || seed.x >= this.config.size - 1 || seed.y >= this.config.size - 1) break;
        this.set(seed.x, seed.y, MAZE_CELL_WALL);
        if (Math.random() <= this.config.branchChance) {
          if (seeds.length > maxSeedCount) continue;
          let [xx, yy] = direction.filter((a) => a.every((b, c) => b !== dir[c]))[Math.floor(Math.random() * 2)];
          let newSeed = {
            x: seed.x + xx,
            y: seed.y + yy
          };
          seeds.push(newSeed);
          this.set(seed.x, seed.y, MAZE_CELL_WALL);
        } else if (Math.random() <= this.config.turnChance) {
          dir = direction.filter((a) => a.every((b, c) => b !== dir[c]))[Math.floor(Math.random() * 2)];
        }
      }
    }
    for (let i = 0; i < 10; i++) {
      let seed = {
        x: Math.floor(Math.random() * this.config.size - 1),
        y: Math.floor(Math.random() * this.config.size - 1)
      };
      if (this.mapValues().some(([x, y, r]) => r === 1 && (Math.abs(seed.x - x) <= 3 && Math.abs(seed.y - y) <= 3))) continue;
      if (seed.x <= 0 || seed.y <= 0 || seed.x >= this.config.size - 1 || seed.y >= this.config.size - 1) continue;
      this.set(seed.x, seed.y, MAZE_CELL_WALL);
    }
    let queue = [[0, 0]];
    this.set(0, 0, MAZE_CELL_ACCESSIBLE);
    let checkedIndices = /* @__PURE__ */ new Set([0]);
    for (let i = 0; i < 3e3 && queue.length > 0; i++) {
      let next = queue.shift();
      if (next == null) break;
      let [x, y] = next;
      for (let [nx, ny] of [
        [x - 1, y],
        // left
        [x + 1, y],
        // right
        [x, y - 1],
        // top
        [x, y + 1]
        // bottom
      ]) {
        if (nx < 0 || ny < 0 || nx >= this.config.size || ny >= this.config.size) continue;
        if (this.get(nx, ny) !== MAZE_CELL_EMPTY) continue;
        let i2 = ny * this.config.size + nx;
        if (checkedIndices.has(i2)) continue;
        checkedIndices.add(i2);
        queue.push([nx, ny]);
        this.set(nx, ny, MAZE_CELL_ACCESSIBLE);
      }
    }
    for (const [x, y, value] of this.mapValues()) {
      if (value === MAZE_CELL_WALL || value === MAZE_CELL_ACCESSIBLE) continue;
      this.set(x, y, MAZE_CELL_WALL);
    }
  }
  convertToWalls() {
    for (const [x, y, value] of this.mapValues()) {
      if (value !== MAZE_CELL_PLACED_WALL) continue;
      this.set(x, y, MAZE_CELL_WALL);
    }
    const walls = [];
    for (let x = 0; x < this.config.size; x++) {
      for (let y = 0; y < this.config.size; y++) {
        if (this.get(x, y) !== MAZE_CELL_WALL) continue;
        const chunk = { x, y, width: 0, height: 1 };
        while (this.get(x + chunk.width, y) === MAZE_CELL_WALL) {
          this.set(x + chunk.width, y, MAZE_CELL_PLACED_WALL);
          chunk.width++;
        }
        outer: while (true) {
          for (let i = 0; i < chunk.width; i++)
            if (this.get(x + i, y + chunk.height) !== MAZE_CELL_WALL) break outer;
          for (let i = 0; i < chunk.width; i++)
            this.set(x + i, y + chunk.height, MAZE_CELL_PLACED_WALL);
          chunk.height++;
        }
        walls.push(chunk);
      }
    }
    return walls;
  }
  placeWalls(arena) {
    const walls = this.convertToWalls();
    for (const wall of walls) {
      this.buildWallFromGridCoord(arena, wall.x, wall.y, wall.width, wall.height);
    }
  }
  /** Creates a maze wall from cell coords */
  buildWallFromGridCoord(arena, gridX, gridY, gridW, gridH) {
    const { x: minX, y: minY } = this.scaleGridToArenaPosition(arena, gridX, gridY);
    const { x: maxX, y: maxY } = this.scaleGridToArenaPosition(arena, gridX + gridW, gridY + gridH);
    return MazeWall.newFromBounds(arena, minX, minY, maxX, maxY);
  }
  /** Allows for easier (x, y) based getting of maze cells */
  get(x, y) {
    return this.maze[y * this.config.size + x];
  }
  /** Checks if a cell is occupied on grid */
  isCellOccupied(x, y) {
    return this.get(x, y) === MAZE_CELL_PLACED_WALL;
  }
  /** Allows for easier (x, y) based setting of maze cells */
  set(x, y, value) {
    return this.maze[y * this.config.size + x] = value;
  }
  /** Converts MAZE grid into an array of set and unset bits for ease of use */
  mapValues() {
    const values = Array(this.maze.length);
    for (let i = 0; i < this.maze.length; ++i) values[i] = [i % this.config.size, Math.floor(i / this.config.size), this.maze[i]];
    return values;
  }
  scaleArenaToGridPosition(arena, x, y) {
    const gridCellWidth = arena.width / this.config.size;
    const gridCellHeight = arena.height / this.config.size;
    const gridX = (x + arena.width / 2) / gridCellWidth;
    const gridY = (y + arena.height / 2) / gridCellHeight;
    return { gridX, gridY };
  }
  getGridCell(arena, x, y) {
    const { gridX, gridY } = this.scaleArenaToGridPosition(arena, x, y);
    return {
      gridX: Math.floor(gridX),
      gridY: Math.floor(gridY)
    };
  }
  scaleGridToArenaPosition(arena, gridX, gridY) {
    const gridCellWidth = arena.width / this.config.size;
    const gridCellHeight = arena.height / this.config.size;
    const x = gridX * gridCellWidth + arena.arenaData.values.leftX;
    const y = gridY * gridCellHeight + arena.arenaData.values.topY;
    return { x, y };
  }
};

// src/Gamemodes/Maze.ts
var MazeShapeManager = class extends ShapeManager {
  get wantedShapes() {
    return 1300;
  }
};
var GRID_SIZE = 40;
var CELL_SIZE2 = 635;
var ARENA_SIZE2 = GRID_SIZE * CELL_SIZE2;
var config = {
  size: GRID_SIZE,
  baseSeedCount: 45,
  seedCountVariation: 30,
  turnChance: 0.2,
  branchChance: 0.2,
  terminationChance: 0.2
};
var MazeArena = class extends ArenaEntity {
  constructor(game) {
    super(game);
    this.shapes = new MazeShapeManager(this);
    this.mazeGenerator = new MazeGenerator(config);
    this.updateBounds(ARENA_SIZE2, ARENA_SIZE2);
    this.mazeGenerator.generate();
    this.mazeGenerator.placeWalls(this);
    this.bossManager = null;
  }
  static {
    this.GAMEMODE_ID = "maze";
  }
  isValidSpawnLocation(x, y) {
    const { gridX, gridY } = this.mazeGenerator.getGridCell(this, x, y);
    return this.mazeGenerator.isCellOccupied(gridX, gridY) === false;
  }
};

// src/Gamemodes/Sandbox.ts
var SandboxShapeManager = class extends ShapeManager {
  get wantedShapes() {
    let i = 0;
    for (const client of this.game.clients) {
      if (client.camera) i += 1;
    }
    return Math.floor(i * 12.5);
  }
};
var EXPShapeManager = class extends ShapeManager {
  get wantedShapes() {
    let i = 0;
    for (const client of this.game.clients) {
      if (client.camera) i += 1;
    }
    return Math.floor(i * 15);
  }
};
var SandboxArena = class extends ArenaEntity {
  constructor(game) {
    super(game);
    /** Limits shape count to floor(12.5 * player count) */
    this.shapes = new SandboxShapeManager(this);
    this.arenaData.values.flags |= 16 /* canUseCheats */;
    this.state = 0 /* OPEN */;
    this.game.enableAchievements = false;
    this.setSandboxArenaSize(0);
  }
  static {
    this.GAMEMODE_ID = "sandbox";
  }
  setSandboxArenaSize(playerCount) {
    const arenaSize5 = Math.floor(25 * Math.sqrt(Math.max(playerCount, 1))) * 100;
    this.updateBounds(arenaSize5, arenaSize5);
  }
  tick(tick) {
    this.setSandboxArenaSize(this.game.clients.size);
    super.tick(tick);
  }
};
// src/Gamemodes/Misc/Ball.ts
var BallArena = class extends ArenaEntity {
  constructor(game) {
    super(game);
    this.shapes = new EXPShapeManager(this);
    this.state = 0;
    this.game.enableAchievements = true;
    this.setEXPArenaSize(this.game.clients.size);
  }
  static {
    this.GAMEMODE_ID = "ball";
  }
  setEXPArenaSize(playerCount) {
    const arenaSize5 = Math.floor(25 * Math.sqrt(Math.max(playerCount, 1))) * 100;
    this.updateBounds(arenaSize5, arenaSize5);
  }
  tick(tick) {
    this.setEXPArenaSize(this.game.clients.size);
    super.tick(tick);
  }
};
// src/Gamemodes/Misc/DomTest.ts
var DomTestArena = class extends ArenaEntity {
  constructor(game) {
    super(game);
    this.shapes = new EXPShapeManager(this);
    this.state = 0;
    this.game.enableAchievements = true;
    this.setEXPArenaSize(this.game.clients.size);
  }
  static {
    this.GAMEMODE_ID = "domtest";
  }
  setEXPArenaSize(playerCount) {
    const arenaSize5 = Math.floor(25 * Math.sqrt(Math.max(playerCount, 1))) * 100;
    this.updateBounds(arenaSize5, arenaSize5);
  }
  tick(tick) {
    this.setEXPArenaSize(this.game.clients.size);
    super.tick(tick);
  }
};
// src/Gamemodes/Misc/FactoryTest.ts
var FactoryTestArena = class extends ArenaEntity {
  constructor(game) {
    super(game);
    this.shapes = new EXPShapeManager(this);
    this.state = 0;
    this.game.enableAchievements = true;
    this.setEXPArenaSize(this.game.clients.size);
  }
  static {
    this.GAMEMODE_ID = "factorytest";
  }
  setEXPArenaSize(playerCount) {
    const arenaSize5 = Math.floor(25 * Math.sqrt(Math.max(playerCount, 1))) * 100;
    this.updateBounds(arenaSize5, arenaSize5);
  }
  tick(tick) {
    this.setEXPArenaSize(this.game.clients.size);
    super.tick(tick);
  }
};
// src/Gamemodes/Misc/Jungle.ts
var JungleArena = class extends ArenaEntity {
  constructor(game) {
    super(game);
    this.shapes = new EXPShapeManager(this);
    this.state = 0;
    this.game.enableAchievements = true;
    this.setEXPArenaSize(this.game.clients.size);
  }
  static {
    this.GAMEMODE_ID = "jungle";
  }
  setEXPArenaSize(playerCount) {
    const arenaSize5 = Math.floor(25 * Math.sqrt(Math.max(playerCount, 1))) * 100;
    this.updateBounds(arenaSize5, arenaSize5);
  }
  tick(tick) {
    this.setEXPArenaSize(this.game.clients.size);
    super.tick(tick);
  }
};
// src/Gamemodes/Misc/Spikebox.ts
var SpikeboxArena = class extends ArenaEntity {
  constructor(game) {
    super(game);
    this.shapes = new EXPShapeManager(this);
    this.state = 0;
    this.game.enableAchievements = true;
    this.setEXPArenaSize(this.game.clients.size);
  }
  static {
    this.GAMEMODE_ID = "spikebox";
  }
  setEXPArenaSize(playerCount) {
    const arenaSize5 = Math.floor(25 * Math.sqrt(Math.max(playerCount, 1))) * 100;
    this.updateBounds(arenaSize5, arenaSize5);
  }
  tick(tick) {
    this.setEXPArenaSize(this.game.clients.size);
    super.tick(tick);
  }
};
// src/Gamemodes/Misc/Ball.ts
var TestingArena = class extends ArenaEntity {
  constructor(game) {
    super(game);
    this.shapes = new EXPShapeManager(this);
    this.state = 0;
    this.game.enableAchievements = true;
    this.setEXPArenaSize(this.game.clients.size);
  }
  static {
    this.GAMEMODE_ID = "testing";
  }
  setEXPArenaSize(playerCount) {
    const arenaSize5 = Math.floor(25 * Math.sqrt(Math.max(playerCount, 1))) * 100;
    this.updateBounds(arenaSize5, arenaSize5);
  }
  tick(tick) {
    this.setEXPArenaSize(this.game.clients.size);
    super.tick(tick);
  }
};
// src/Game.ts
var WSSWriterStream = class extends Writer {
  constructor(game) {
    super();
    this.game = game;
  }
  send() {
    const bytes = this.write();
    for (let client of this.game.clients) {
      client.send(bytes);
    }
  }
};
var GamemodeToArenaClass = {
  "ffa": FFAArena,
  "survival": SurvivalArena,
  "teams": Teams2Arena,
  "4teams": Teams4Arena,
  "dom": DominationArena,
  "tag": TagArena,
  "mot": MothershipArena,
  "maze": MazeArena,
  "sandbox": SandboxArena,
  "ball": BallArena,
  "domtest": DomTestArena,
  "factorytest": FactoryTestArena,
  "jungle": JungleArena,
  "spikebox": SpikeboxArena,
  "testing": TestingArena
};
var GameServer = class _GameServer {
  constructor(ArenaClass, name) {
    /** Whether or not the game server is running. */
    this.running = true;
    /** Whether or not to put players on the map. */
    this.playersOnMap = false;
    /** All clients and usernames waiting to spawn while a countdown is active. */
    this.clientsAwaitingSpawn = /* @__PURE__ */ new Map();
    /** If achievements can be earned on this game. */
    this.enableAchievements = enableAchievements;
    if (typeof ArenaClass === "string") {
      this.gamemode = ArenaClass;
      ArenaClass = GamemodeToArenaClass[ArenaClass] ?? SandboxArena;
    } else if (!ArenaClass.GAMEMODE_ID) {
      const defaultArenaId = ArenaClass.name.toLowerCase().replace("arena", "");
      warn(`Missing gamemode ID for arena class, defaulting to '${defaultArenaId}'`);
      this.gamemode = defaultArenaId;
    } else {
      this.gamemode = ArenaClass.GAMEMODE_ID;
    }
    this.name = name;
    this.clients = /* @__PURE__ */ new Set();
    const _add = this.clients.add;
    this.clients.add = (client) => {
      _GameServer.globalPlayerCount += 1;
      _GameServer.broadcastPlayerCount();
      return _add.call(this.clients, client);
    };
    const _delete = this.clients.delete;
    this.clients.delete = (client) => {
      let success = _delete.call(this.clients, client);
      if (success) {
        _GameServer.globalPlayerCount -= 1;
        _GameServer.broadcastPlayerCount();
        this.clientsAwaitingSpawn.delete(client);
      }
      return success;
    };
    const _clear = this.clients.clear;
    this.clients.clear = () => {
      _GameServer.globalPlayerCount -= this.clients.size;
      _GameServer.broadcastPlayerCount();
      this.clientsAwaitingSpawn.clear();
      return _clear.call(this.clients);
    };
    this.entities = new EntityManager(this);
    this.tick = 0;
    this._arenaClass = ArenaClass;
    this.arena = new ArenaClass(this);
    this._tickInterval = setInterval(() => {
      if (this.clients.size) this.tickLoop();
    }, mspt);
    _GameServer.games.push(this);
  }
  static {
    /** All game servers. */
    this.games = [];
  }
  static {
    /** Stores total player count. */
    this.globalPlayerCount = 0;
  }
  /** Returns a WebSocketServer Writer Broadcast Stream. */
  broadcast() {
    return new WSSWriterStream(this);
  }
  /** Broadcasts a player count packet. */
  static broadcastPlayerCount() {
    for (const game of _GameServer.games) {
      game.broadcast().vu(10 /* PlayerCount */).vu(_GameServer.globalPlayerCount).send();
    }
  }
  /** Sends a notification to all clients connected to this game server. */
  broadcastMessage(text, color = 0, time = 5e3, id = "") {
    this.broadcast().u8(3 /* Notification */).stringNT(text).u32(color).float(time).stringNT(id).send();
  }
  /** Ends the game instance. */
  end() {
    saveToLog("Game Instance Ending", "Game running " + this.gamemode + " at `" + this.gamemode + "` is now closing.", 15614258);
    log("Ending Game instance");
    clearInterval(this._tickInterval);
    this.tick = 0;
    this.entities.clear();
    this.running = false;
    this.onEnd();
  }
  /** Can be overwritten to call things when the game is over */
  onEnd() {
    log("Game instance is now over");
    this.start();
  }
  /** Reinitializes a game instance */
  start() {
    if (this.running) return;
    log("New game instance booting up");
    this.entities = new EntityManager(this);
    this.tick = 0;
    const ArenaClass = this._arenaClass;
    this.arena = new ArenaClass(this);
    for (const client of this.clients) {
      client.acceptClient();
    }
    this._tickInterval = setInterval(() => {
      if (this.clients.size) this.tickLoop();
    }, mspt);
  }
  /** Ticks the game. */
  tickLoop() {
    this.tick += 1;
    this.entities.preTick(this.tick);
    for (const client of this.clients) client.tick(this.tick);
    this.entities.tick(this.tick);
    this.entities.postTick(this.tick);
  }
};

// src/Entity/Misc/Boss/FallenAC.ts
var FallenAC = class extends AbstractBoss {
  constructor(game) {
    super(game);
    this.nameData.values.name = "Fallen Arena Closer";
    this.movementSpeed = 20;
    for (const barrelDefinition of TankDefinitions_default2[16 /* ArenaCloser */].barrels) {
      this.barrels.push(new Barrel(this, barrelDefinition));
    }
    this.scale(Math.pow(1.01, 75 - 1));
  }
  get sizeFactor() {
    return this.physicsData.values.size / 50;
  }
  moveAroundMap() {
    if (this.ai.state === 0 /* idle */) {
      this.positionData.angle += this.ai.passiveRotation;
      this.setVelocity(0, 0);
    } else {
      const x = this.positionData.values.x, y = this.positionData.values.y;
      this.positionData.angle = Math.atan2(this.ai.inputs.mouse.y - y, this.ai.inputs.mouse.x - x);
    }
  }
  tick(tick) {
    super.tick(tick);
  }
};

// src/Entity/Misc/Boss/FallenSpike.ts
var FallenSpike = class extends AbstractBoss {
  constructor(game) {
    super(game);
    this.movementSpeed = 3;
    this.nameData.values.name = "Fallen Spike";
    this.damagePerTick *= 2;
    if (AddonById.spike) new AddonById["spike"](this);
    this.scale(Math.pow(1.01, 75 - 1));
  }
  get sizeFactor() {
    return this.physicsData.values.size / 50;
  }
  moveAroundMap() {
    if (this.ai.state === 0 /* idle */) {
      this.positionData.angle += this.ai.passiveRotation;
      this.setVelocity(0, 0);
    } else {
      const x = this.positionData.values.x, y = this.positionData.values.y;
      this.positionData.angle = Math.atan2(this.ai.inputs.mouse.y - y, this.ai.inputs.mouse.x - x);
    }
  }
  tick(tick) {
    super.tick(tick);
  }
};

// src/Entity/Misc/Boss/FallenMegaTrapper.ts
var FallenMegaTrapper = class extends AbstractBoss {
  constructor(game) {
    super(game);
    /** The speed to maintain during movement. */
    this.movementSpeed = 1;
    this.nameData.values.name = "Fallen Mega Trapper";
    for (const barrelDefinition of TankDefinitions_default2[34 /* MegaTrapper */].barrels) {
      const def = Object.assign({}, barrelDefinition, { reload: 4 });
      def.bullet = Object.assign({}, def.bullet, { speed: 1.7, damage: 20, health: 20 });
      this.barrels.push(new Barrel(this, def));
    }
    this.scale(Math.pow(1.01, 75 - 1));
    this.ai.aimSpeed = this.barrels[0].bulletAccel;
  }
  get sizeFactor() {
    return this.physicsData.values.size / 50;
  }
  moveAroundMap() {
    if (this.ai.state === 0 /* idle */) {
      this.positionData.angle += this.ai.passiveRotation;
      this.setVelocity(0, 0);
    } else {
      const x = this.positionData.values.x, y = this.positionData.values.y;
      this.positionData.angle = Math.atan2(this.ai.inputs.mouse.y - y, this.ai.inputs.mouse.x - x);
    }
  }
  tick(tick) {
    super.tick(tick);
  }
};

// src/Const/Commands.ts
var RELATIVE_POS_REGEX = new RegExp(/~(-?\d+)?/);
var commandDefinitions = {
  game_set_tank: {
    id: "game_set_tank" /* gameSetTank */,
    usage: "[tank]",
    description: "Changes your tank to the given class",
    permissionLevel: 2 /* BetaAccess */,
    isCheat: true
  },
  game_set_level: {
    id: "game_set_level" /* gameSetLevel */,
    usage: "[level]",
    description: "Changes your level to the given integer",
    permissionLevel: 2 /* BetaAccess */,
    isCheat: true
  },
  game_set_score: {
    id: "game_set_score" /* gameSetScore */,
    usage: "[score]",
    description: "Changes your score to the given integer",
    permissionLevel: 2 /* BetaAccess */,
    isCheat: true
  },
  game_set_stat: {
    id: "game_set_stat" /* gameSetStat */,
    usage: "[stat num] [points]",
    description: "Set the value of the given attribute. Values can be greater than the maximum capacity. [stat num] is equivalent to the number that appears in the UI",
    permissionLevel: 3 /* FullAccess */,
    isCheat: true
  },
  game_set_stat_max: {
    id: "game_set_stat_max" /* gameSetStatMax */,
    usage: "[stat num] [max]",
    description: "Sets the max value of the given attribute. [stat num] is equivalent to the number that appears in the UI",
    permissionLevel: 3 /* FullAccess */,
    isCheat: true
  },
  game_add_upgrade_points: {
    id: "game_add_upgrade_points" /* gameAddUpgradePoints */,
    usage: "[points]",
    description: "Adds upgrade points",
    permissionLevel: 3 /* FullAccess */,
    isCheat: true
  },
  game_teleport: {
    id: "game_teleport" /* gameTeleport */,
    usage: "[x] [y]",
    description: "Teleports you to the given position",
    permissionLevel: 3 /* FullAccess */,
    isCheat: true
  },
  game_claim: {
    id: "game_claim" /* gameClaim */,
    usage: "[entityName]",
    description: "Attempts claiming an entity of the given type",
    permissionLevel: 2 /* BetaAccess */,
    isCheat: false
  },
  game_godmode: {
    id: "game_godmode" /* gameGodmode */,
    usage: "[?value]",
    description: "Toggles godmode.",
    permissionLevel: 3 /* FullAccess */,
    isCheat: true
  },
  game_announce: {
    id: "game_announce" /* gameAnnounce */,
    usage: "[message] [?color] [?time] [?id]",
    description: "Announce a message to the current game server. Example usage: 'Hello World' 0xFF0000 3000 msgId",
    permissionLevel: 3 /* FullAccess */,
    isCheat: false
  },
  game_golden_name: {
    id: "game_golden_name" /* gameGoldenName */,
    description: "Toggles the golden nickname color that appears upon using cheats",
    permissionLevel: 3 /* FullAccess */,
    isCheat: false
  },
  game_neutral: {
    id: "game_neutral" /* gameNeutral */,
    description: "Sets your tank's team to the neutral team",
    permissionLevel: 3 /* FullAccess */,
    isCheat: false
  },
  game_achievement: {
    id: "game_achievement" /* gameAchievement */,
    usage: "[achievementName]",
    description: 'Increments the given achievement. Example usage: game_achievement "Shiny!"',
    permissionLevel: 3 /* FullAccess */,
    isCheat: false
  },
  admin_summon: {
    id: "admin_summon" /* adminSummon */,
    usage: "[entityName] [?count] [?x] [?y]",
    description: "Spawns entities at the given coordinates",
    permissionLevel: 3 /* FullAccess */,
    isCheat: false
  },
  admin_kill_all: {
    id: "admin_kill_all" /* adminKillAll */,
    description: "Kills all living entities in the arena",
    permissionLevel: 3 /* FullAccess */,
    isCheat: false
  },
  admin_kill_entity: {
    id: "admin_kill_entity" /* adminKillEntity */,
    usage: "[entityName]",
    description: "Kills all entities of the given type (might include self)",
    permissionLevel: 3 /* FullAccess */,
    isCheat: false
  },
  admin_close_arena: {
    id: "admin_close_arena" /* adminCloseArena */,
    description: "Closes the current arena",
    permissionLevel: 3 /* FullAccess */,
    isCheat: false
  }
};
var commandCallbacks = {
  game_set_tank: (client, tankNameArg) => {
    const tankDef = getTankByName(tankNameArg);
    const player = client.camera?.cameraData.player;
    if (!tankDef || !Entity.exists(player) || !TankBody.isTank(player)) return;
    if (tankDef.flags.devOnly && client.accessLevel !== 3 /* FullAccess */) return;
    player.setTank(tankDef.id);
  },
  game_set_level: (client, levelArg) => {
    const level = parseInt(levelArg);
    const player = client.camera?.cameraData.player;
    if (!isFinite(level) || !Entity.exists(player) || !TankBody.isTank(player)) return;
    const finalLevel = client.accessLevel == 3 /* FullAccess */ ? level : Math.min(maxPlayerLevel, level);
    client.camera?.setLevel(finalLevel);
  },
  game_set_score: (client, scoreArg) => {
    const score = parseInt(scoreArg);
    const camera = client.camera;
    const cameraData = camera?.cameraData;
    const player = cameraData?.player;
    if (!isFinite(score) || score > Number.MAX_SAFE_INTEGER || score < Number.MIN_SAFE_INTEGER || !Entity.exists(player) || !TankBody.isTank(player) || !camera) return;
    camera.setScore(score);
  },
  game_set_stat_max: (client, statIdArg, statMaxArg) => {
    const statId = StatCount - parseInt(statIdArg);
    const statMax = parseInt(statMaxArg);
    const camera = client.camera?.cameraData;
    const player = client.camera?.cameraData.player;
    if (statId < 0 || statId >= StatCount || !isFinite(statId) || !isFinite(statMax) || !Entity.exists(player) || !TankBody.isTank(player) || !camera) return;
    const clampedStatMax = Math.max(statMax, 0);
    camera.statLimits[statId] = clampedStatMax;
    camera.statLevels[statId] = Math.min(camera.statLevels[statId], clampedStatMax);
  },
  game_set_stat: (client, statIdArg, statPointsArg) => {
    const statId = StatCount - parseInt(statIdArg);
    const statPoints = parseInt(statPointsArg);
    const camera = client.camera;
    const cameraData = camera?.cameraData;
    const player = camera?.cameraData.player;
    if (statId < 0 || statId >= StatCount || !isFinite(statId) || !isFinite(statPoints) || !Entity.exists(player) || !TankBody.isTank(player) || !camera) return;
    camera.setStat(statId, statPoints);
  },
  game_add_upgrade_points: (client, pointsArg) => {
    const points = parseInt(pointsArg);
    const camera = client.camera;
    const cameraData = camera?.cameraData;
    const player = cameraData?.player;
    if (!isFinite(points) || points > Number.MAX_SAFE_INTEGER || points < Number.MIN_SAFE_INTEGER || !Entity.exists(player) || !TankBody.isTank(player) || !camera || !cameraData) return;
    cameraData.statsAvailable += points;
  },
  game_teleport: (client, xArg, yArg) => {
    const player = client.camera?.cameraData.player;
    if (!Entity.exists(player) || !ObjectEntity.isObject(player)) return;
    if (!xArg || !yArg) return;
    const x = xArg.match(RELATIVE_POS_REGEX) ? player.positionData.x + parseInt(xArg.slice(1) || "0", 10) : parseInt(xArg, 10);
    const y = yArg.match(RELATIVE_POS_REGEX) ? player.positionData.y + parseInt(yArg.slice(1) || "0", 10) : parseInt(yArg, 10);
    if (!isFinite(x) || !isFinite(y)) return;
    player.positionData.x = x;
    player.positionData.y = y;
    player.setVelocity(0, 0);
    player.entityState |= 2 /* needsCreate */ | 4 /* needsDelete */;
  },
  game_claim: (client, entityArg) => {
    const TEntity = (/* @__PURE__ */ new Map([
      ["ArenaCloser", ArenaCloser],
      ["Dominator", Dominator],
      ["Mothership", Mothership],
      ["Shape", AbstractShape],
      ["Boss", AbstractBoss],
      ["AutoTurret", AutoTurret]
    ])).get(entityArg);
    if (!TEntity || !client.camera?.game.entities.AIs.length) return;
    const AIs = Array.from(client.camera.game.entities.AIs);
    for (let i = 0; i < AIs.length; ++i) {
      if (!(AIs[i].owner instanceof TEntity) || AIs[i].state === 3 /* possessed */) continue;
      client.possess(AIs[i]);
      return;
    }
  },
  game_godmode: (client, activeArg) => {
    const player = client.camera?.cameraData.player;
    if (!Entity.exists(player) || !TankBody.isTank(player)) return;
    switch (activeArg) {
      case "on":
        player.setInvulnerability(true);
        break;
      case "off":
        player.setInvulnerability(false);
        break;
      default:
        player.setInvulnerability(!player.isInvulnerable);
        break;
    }
    const godmodeState = player.isInvulnerable ? "ON" : "OFF";
    return `God mode: ${godmodeState}`;
  },
  game_announce: (client, message = "", color = "0x000000", time = "15000", id = "") => {
    const game = client.camera?.game;
    if (!game) return;
    game.broadcast().u8(3 /* Notification */).stringNT(message).u32(parseInt(color)).float(parseInt(time)).stringNT(id).send();
  },
  game_golden_name: (client) => {
    client.setHasCheated(!client.hasCheated());
  },
  game_neutral: (client) => {
    const team = client.camera?.game.arena;
    const player = client.camera?.cameraData.values.player;
    if (!team || !player) return;
    if (!ObjectEntity.isObject(player)) return;
    TeamEntity.setTeam(team, player);
  },
  game_achievement: (client, nameArg) => {
    const achievement = getAchievementByName(nameArg);
    if (!achievement) return;
    sendAchievements(client, [achievement.hash]);
  },
  admin_summon: (client, entityArg, countArg, xArg, yArg) => {
    const count = countArg ? parseInt(countArg) : 1;
    let x = parseInt(xArg || "0", 10);
    let y = parseInt(yArg || "0", 10);
    const player = client.camera?.cameraData.player;
    if (Entity.exists(player) && ObjectEntity.isObject(player)) {
      if (xArg && xArg.match(RELATIVE_POS_REGEX)) {
        x = player.positionData.x + parseInt(xArg.slice(1) || "0", 10);
      }
      if (yArg && yArg.match(RELATIVE_POS_REGEX)) {
        y = player.positionData.y + parseInt(yArg.slice(1) || "0", 10);
      }
    }
    const game = client.camera?.game;
    const TEntity = (/* @__PURE__ */ new Map([
      ["Defender", Defender],
      ["Summoner", Summoner],
      ["Guardian", Guardian],
      ["FallenOverlord", FallenOverlord],
      ["FallenBooster", FallenBooster],
      ["FallenAC", FallenAC],
      ["FallenSpike", FallenSpike],
      ["FallenMegaTrapper", FallenMegaTrapper],
      ["ArenaCloser", ArenaCloser],
      ["Mothership", Mothership],
      ["Crasher", Crasher],
      ["Pentagon", Pentagon],
      ["Square", Square2],
      ["Triangle", Triangle]
    ])).get(entityArg);
    if (!isFinite(count) || count < 0 || !game || !TEntity) return;
    for (let i = 0; i < count; ++i) {
      const boss = new TEntity(game);
      if (isFinite(x) && isFinite(y)) {
        boss.positionData.x = x;
        boss.positionData.y = y;
      }
    }
  },
  admin_kill_all: (client) => {
    const game = client.camera?.game;
    if (!game) return;
    for (let id = 0; id <= game.entities.lastId; ++id) {
      const entity = game.entities.inner[id];
      if (Entity.exists(entity) && LivingEntity.isLive(entity) && entity !== client.camera?.cameraData.player && !(entity.physicsData.values.flags & 2 /* showsOnMap */)) entity.destroy();
    }
  },
  admin_close_arena: (client) => {
    client?.camera?.game.arena.close();
  },
  admin_kill_entity: (client, entityArg) => {
    const TEntity = (/* @__PURE__ */ new Map([
      ["ArenaCloser", ArenaCloser],
      ["Dominator", Dominator],
      ["Bullet", Bullet],
      ["Tank", TankBody],
      ["Shape", AbstractShape],
      ["Boss", AbstractBoss]
    ])).get(entityArg);
    const game = client.camera?.game;
    if (!TEntity || !game) return;
    for (let id = 0; id <= game.entities.lastId; ++id) {
      const entity = game.entities.inner[id];
      if (Entity.exists(entity) && entity instanceof TEntity) entity.destroy();
    }
  }
};
var executeCommand = (client, cmd, args) => {
  if (!commandDefinitions.hasOwnProperty(cmd) || !commandCallbacks.hasOwnProperty(cmd)) {
    return saveToVLog(`${client.toString()} tried to run the invalid command ${cmd}`);
  }
  if (client.accessLevel < commandDefinitions[cmd].permissionLevel) {
    return saveToVLog(`${client.toString()} tried to run the command ${cmd} with a permission that was too low`);
  }
  const commandDefinition = commandDefinitions[cmd];
  if (commandDefinition.isCheat) client.setHasCheated(true);
  const response = commandCallbacks[cmd](client, ...args);
  if (response) {
    client.notify(response, 65440, 5e3, `cmd-callback${commandDefinition.id}`);
  }
};

// src/Client.ts
var TANK_XOR = magicNum % TankCount;
var STAT_XOR = magicNum % StatCount;
var PING_PACKET = new Uint8Array([5 /* Ping */]);
var WSWriterStream = class extends Writer {
  constructor(client) {
    super();
    this.client = client;
  }
  send() {
    this.client.send(this.write());
  }
};
var ClientInputs = class extends Inputs {
  constructor(client) {
    super();
    /** Used to store flags and apply once a tick. */
    this.cachedFlags = 0;
    /** Just a place to store whether or not the client is possessing an AI. */
    this.isPossessing = false;
    this.client = client;
  }
};
var Client = class {
  constructor(ws, game) {
    /** Set to true if the client socket has been terminated. */
    this.terminated = false;
    /** The client's access level. */
    this.accessLevel = -1 /* NoAccess */;
    /** Cache of all incoming packets of the current tick. */
    this.incomingCache = [];
    /** The parsed input data from the socket. */
    this.inputs = new ClientInputs(this);
    /** Client's camera entity. */
    this.camera = null;
    /** Whether or not the player has used in game dev cheats before (such as level up or godmode). */
    this.devCheatsUsed = false;
    /** Wether or not the player is in godmode. */
    this.isInvulnerable = false;
    /** Achievements unlocked this tick */
    this.pendingAchievements = [];
    this.game = game;
    this.game.clients.add(this);
    this.ws = ws;
    this.lastPingTick = this.connectTick = game.tick;
  }
  /** Returns a new writer stream connected to the socket. */
  write() {
    return new WSWriterStream(this);
  }
  /** Accepts the client and creates a camera for it. */
  acceptClient() {
    this.write().u8(4 /* ServerInfo */).stringNT(this.game.gamemode).stringNT(host).send();
    this.write().u8(10 /* PlayerCount */).vu(GameServer.globalPlayerCount).send();
    this.write().u8(7 /* Accept */).vi(this.accessLevel).send();
    this.camera = new ClientCamera(this.game, this);
  }
  /** Sends data to client. */
  send(data) {
    const ws = this.ws;
    if (!ws) throw new Error("Can't write to a closed websocket - shouldn't be referencing a closed client");
    ws.send(data, true, true);
  }
  /** Handles close event. */
  onClose(code, message) {
    this.ws = null;
    this.terminate();
  }
  /** Terminates the connection and related things. */
  terminate() {
    if (this.terminated) return;
    if (this.ws) return this.ws.close();
    this.terminated = true;
    this.game.clients.delete(this);
    this.inputs.deleted = true;
    this.inputs.movement.magnitude = 0;
    if (Entity.exists(this.camera)) this.camera.delete();
  }
  /** Handles to incoming messages. */
  onMessage(buffer, isBinary) {
    if (!isBinary) return this.terminate();
    const data = new Uint8Array(buffer).slice();
    if (data[0] === 0 && data.byteLength === 1) return this.terminate();
    const header = data[0];
    if (header === 5 /* Ping */) {
      this.lastPingTick = this.game.tick;
      this.send(PING_PACKET);
    } else {
      if (!this.incomingCache[header]) this.incomingCache[header] = [];
      if (this.incomingCache[header].length) {
        if (header === 1 /* Input */) {
          const r = new Reader(data);
          r.at = 1;
          const flags = r.vu();
          this.inputs.cachedFlags |= flags & 3553;
        } else if (header === 3 /* StatUpgrade */) {
          this.incomingCache[header].push(data);
        }
        return;
      }
      this.incomingCache[header][0] = data;
    }
  }
  /** Parses incoming packets. */
  handleIncoming(header, data) {
    if (this.terminated) return;
    const r = new Reader(data);
    r.at = 1;
    const camera = this.camera;
    if (header === 0 /* Init */) {
      if (camera) return this.terminate();
      const buildHash2 = r.stringNT();
      const pw = r.stringNT();
      if (buildHash2 !== buildHash) {
        log("Kicking client. Invalid build hash " + JSON.stringify(buildHash2));
        saveToVLog(this.toString() + " being kicked, wrong version hash " + JSON.stringify(buildHash2));
        this.write().u8(1 /* OutdatedClient */).stringNT(buildHash).send();
        setTimeout(() => this.terminate(), 100);
        return;
      }
      if (devPasswordHash && (0, import_crypto.createHash)("sha256").update(pw).digest("hex") === devPasswordHash) {
        this.accessLevel = 3 /* FullAccess */;
        saveToLog("Developer Connected", "A client connected to the server (`" + this.game.gamemode + "`) with `full` access.", 5924330);
      } else {
        this.accessLevel = defaultAccessLevel;
      }
      if (this.accessLevel === -1 /* NoAccess */) {
        saveToVLog("Possibly unknown, client terminated due to lack of authentication:: " + this.toString());
        return this.terminate();
      }
      this.acceptClient();
      return;
    }
    if (!Entity.exists(camera)) return;
    switch (header) {
      case 1 /* Input */: {
        const previousFlags = this.inputs.flags;
        const flags = this.inputs.flags = r.vu() | this.inputs.cachedFlags;
        this.inputs.cachedFlags = 0;
        const fov = camera.cameraData.values.FOV;
        const width = 1920 / fov / 2;
        const height = 1080 / fov / 2;
        const minX = camera.cameraData.values.cameraX - width;
        const maxX = camera.cameraData.values.cameraX + width;
        const minY = camera.cameraData.values.cameraY - height;
        const maxY = camera.cameraData.values.cameraY + height;
        const mouseX = r.vf();
        const mouseY = r.vf();
        if (!Number.isFinite(mouseX) || !Number.isFinite(mouseY)) break;
        this.inputs.mouse.x = constrain(mouseX, minX, maxX);
        this.inputs.mouse.y = constrain(mouseY, minY, maxY);
        const player = camera.cameraData.values.player;
        if (!Entity.exists(player) || !TankBody.isTank(player)) return;
        if (this.inputs.isPossessing && this.accessLevel !== 3 /* FullAccess */) return;
        if (flags & 32 /* godmode */) {
          if (this.accessLevel >= 2 /* BetaAccess */) {
            this.setHasCheated(true);
            player.setTank(player.currentTank < 0 ? 0 /* Basic */ : -1 /* Developer */);
          } else if (this.game.arena.arenaData.values.flags & 16 /* canUseCheats */) {
            if (this.game.clients.size === 1 && this.game.arena.isOpen()) {
              this.setHasCheated(true);
              player.setInvulnerability(!player.isInvulnerable);
              this.notify(`God mode: ${player.isInvulnerable ? "ON" : "OFF"}`, 0, 5e3, "godmode_toggle");
            }
          }
        }
        if (flags & 128 /* rightclick */ && !(previousFlags & 128 /* rightclick */) && (player.currentTank === -1 /* Developer */ || player.currentTank === -12 /* Spectator */)) {
          player.positionData.x = this.inputs.mouse.x;
          player.positionData.y = this.inputs.mouse.y;
          player.setVelocity(0, 0);
          player.entityState |= 2 /* needsCreate */ | 4 /* needsDelete */;
        }
        if (flags & 1024 /* switchtank */ && !(previousFlags & 1024 /* switchtank */)) {
          if (this.accessLevel >= 2 /* BetaAccess */ || this.game.arena.arenaData.values.flags & 16 /* canUseCheats */) {
            this.setHasCheated(true);
            let tank = player.currentTank;
            if (tank >= 0) {
              tank = (tank + TankDefinitions_default2.length - 1) % TankDefinitions_default2.length;
              while (!TankDefinitions_default2[tank] || TankDefinitions_default2[tank]?.flags.devOnly && this.accessLevel < 3 /* FullAccess */) {
                tank = (tank + TankDefinitions_default2.length - 1) % TankDefinitions_default2.length;
              }
            } else {
              const isDeveloper = this.accessLevel === 3 /* FullAccess */;
              tank = ~tank;
              tank = (tank + 1) % DevTankDefinitions_default.length;
              while (!DevTankDefinitions_default[tank] || DevTankDefinitions_default[tank].flags.devOnly === true && !isDeveloper) {
                tank = (tank + 1) % DevTankDefinitions_default.length;
              }
              tank = ~tank;
            }
            player.setTank(tank);
          }
        }
        if (flags & InputFlags.levelup) {
          if (this.accessLevel === 3 /* FullAccess */ || camera.cameraData.values.level < maxPlayerLevel && (this.game.arena.arenaData.values.flags & 16 /* canUseCheats */ || this.accessLevel === 2 /* BetaAccess */)) {
            this.setHasCheated(true);
            camera.setLevel(camera.cameraData.values.level + 1);
          }
        }
        if (flags & 64 /* suicide */ && !player.deletionAnimation) {
          if (this.accessLevel >= 2 /* BetaAccess */ || this.game.arena.arenaData.values.flags & 16 /* canUseCheats */) {
            this.setHasCheated(true);
            player.destroy();
            player.onDeath(player);
            player.onKill(player, player);
          }
        }
        return;
      }
      case 2 /* Spawn */: {
        log("Client wants to spawn");
        if (this.game.arena.arenaData.values.flags & 1 /* noJoining */) return;
        if (Entity.exists(camera.cameraData.values.player)) return;
        const name = r.stringNT().slice(0, 16);
        this.game.clientsAwaitingSpawn.set(this, name);
        return;
      }
      case 3 /* StatUpgrade */: {
        if (camera.cameraData.statsAvailable <= 0) return;
        const player = camera.cameraData.values.player;
        if (!TankBody.isTank(player)) return;
        const definition = getTankById(player.currentTank);
        if (!definition || !definition.stats.length) return;
        const statId = r.vi() ^ STAT_XOR;
        if (statId < 0 || statId >= StatCount) return;
        const statLimit = camera.cameraData.values.statLimits.values[statId];
        if (camera.cameraData.values.statLevels.values[statId] >= statLimit) return;
        camera.addStat(statId, 1);
        camera.cameraData.statsAvailable -= 1;
        return;
      }
      case 4 /* TankUpgrade */: {
        const player = camera.cameraData.values.player;
        if (!TankBody.isTank(player)) return;
        const definition = getTankById(player.currentTank);
        const tankId = r.vi() ^ TANK_XOR;
        const tankDefinition = getTankById(tankId);
        if (!definition || !definition.upgrades.includes(tankId) || !tankDefinition || tankDefinition.levelRequirement > camera.cameraData.values.level) return;
        player.setTank(tankId);
        return;
      }
      case 7 /* ExtensionFound */: {
        log("Someone is cheating");
        this.ban();
        return;
      }
      case 8 /* ToRespawn */: {
        camera.cameraData.flags &= ~2 /* showingDeathStats */;
        return;
      }
      case 9 /* TakeTank */: {
        if (!Entity.exists(camera.cameraData.player)) return;
        if (!this.game.entities.AIs.length) return this.notify("Someone has already taken this tank", 0, 5e3, "cant_claim_info");
        if (!this.inputs.isPossessing) {
          const x = camera.cameraData.player.positionData?.values.x || 0;
          const y = camera.cameraData.player.positionData?.values.y || 0;
          const AIs = Array.from(this.game.entities.AIs);
          AIs.sort((a, b) => {
            const { x: x1, y: y1 } = a.owner.getWorldPosition();
            const { x: x2, y: y2 } = b.owner.getWorldPosition();
            return (x1 - x) ** 2 + (y1 - y) ** 2 - ((x2 - x) ** 2 + (y2 - y) ** 2);
          });
          for (let i = 0; i < AIs.length; ++i) {
            if (AIs[i].state !== 3 /* possessed */ && (AIs[i].owner.relationsData.values.team === camera.relationsData.values.team && AIs[i].isClaimable || this.accessLevel === 3 /* FullAccess */)) {
              if (!this.possess(AIs[i])) continue;
              return;
            }
          }
          this.notify("Someone has already taken that tank", 0, 5e3, "cant_claim_info");
        } else {
          camera.cameraData.FOV = 0.35;
          this.inputs.deleted = true;
        }
        return;
      }
      case 6 /* TCPInit */:
        if (!enableCommands) return;
        const cmd = r.stringNT();
        const argsLength = r.u8();
        const args = [];
        for (let i = 0; i < argsLength; ++i) {
          args.push(r.stringNT());
        }
        executeCommand(this, cmd, args);
        return;
      default:
        log("Suspicious activies have been evaded");
        return this.ban();
    }
  }
  /** Defines whether the player used cheats or not. This also defines whether the name is highlighted or not. */
  setHasCheated(value) {
    const player = this.camera?.cameraData.values.player;
    if (player && player.nameData) {
      if (value) player.nameData.flags |= 2 /* highlightedName */;
      else player.nameData.flags &= ~2 /* highlightedName */;
    }
    this.devCheatsUsed = value;
  }
  /** Exposes devCheatsUsed */
  hasCheated() {
    return this.devCheatsUsed;
  }
  /** Attempts possession of an AI */
  possess(ai) {
    if (!this.camera?.cameraData || ai.state === 3 /* possessed */) return false;
    this.inputs.deleted = true;
    ai.inputs = this.inputs = new ClientInputs(this);
    this.inputs.isPossessing = true;
    ai.state = 3 /* possessed */;
    if (ObjectEntity.isObject(this.camera?.cameraData.values.player)) {
      const color = this.camera.cameraData.values.player.styleData.values.color;
      this.camera.cameraData.values.player.styleData.values.color = -1;
      this.camera.cameraData.values.player.styleData.color = color;
    }
    this.camera.cameraData.tankOverride = ai.owner.nameData?.values.name || "";
    this.camera.cameraData.tank = 53;
    for (let i = 0; i < StatCount; ++i) this.camera.cameraData.statLevels[i] = 0;
    for (let i = 0; i < StatCount; ++i) this.camera.cameraData.statLimits[i] = 7;
    for (let i = 0; i < StatCount; ++i) this.camera.cameraData.statNames[i] = "";
    this.camera.cameraData.killedBy = "";
    this.camera.cameraData.player = ai.owner;
    this.camera.cameraData.movementSpeed = ai.movementSpeed;
    if (TankBody.isTank(ai.owner)) {
      this.camera.cameraData.tank = ai.owner.cameraEntity.cameraData.values.tank;
      this.camera.setLevel(ai.owner.cameraEntity.cameraData.values.level);
      for (let i = 0; i < StatCount; ++i) this.camera.cameraData.statLevels[i] = ai.owner.cameraEntity.cameraData.statLevels.values[i];
      for (let i = 0; i < StatCount; ++i) this.camera.cameraData.statLimits[i] = ai.owner.cameraEntity.cameraData.statLimits.values[i];
      for (let i = 0; i < StatCount; ++i) this.camera.cameraData.statNames[i] = ai.owner.cameraEntity.cameraData.statNames.values[i];
      this.camera.cameraData.FOV = ai.owner.cameraEntity.cameraData.FOV;
    } else if (AbstractBoss.isBoss(ai.owner)) {
      this.camera.setLevel(75);
      this.camera.cameraData.FOV = 0.35;
    } else {
      this.camera.setLevel(30);
      this.camera.cameraData.FOV = 0.35;
    }
    this.camera.cameraData.statsAvailable = 0;
    this.camera.cameraData.score = 0;
    this.camera.entityState = 2 /* needsCreate */ | 4 /* needsDelete */;
    this.notify("Press H to surrender control of the tank", 0, 15e3);
    return true;
  }
  /** Sends a notification packet to the client. */
  notify(text, color = 0, time = 5e3, id = "") {
    const ws = this.ws;
    if (!ws) return;
    this.write().u8(3 /* Notification */).stringNT(text).u32(color).float(time).stringNT(id).send();
  }
  giveAchievements(achievements) {
    this.pendingAchievements.push(...achievements);
  }
  /** Bans the ip from all servers until restart. */
  ban() {
    const ws = this.ws;
    if (!ws) return;
    saveToLog("IP Banned", "Banned " + ws.getUserData().ipAddress + this.toString(true), 15610474);
    if (this.accessLevel >= unbannableLevelMinimum) {
      saveToLog("IP Ban Cancelled", "Cancelled ban on " + ws.getUserData().ipAddress + this.toString(true), 6959854);
      return;
    }
    bannedClients.add(ws.getUserData().ipAddress);
    for (const client of this.game.clients) {
      if (client.ws?.getUserData().ipAddress === ws.getUserData().ipAddress) client.terminate();
    }
  }
  createAndSpawnPlayer(name) {
    const camera = this.camera;
    if (!Entity.exists(camera)) return;
    camera.cameraData.values.statsAvailable = 0;
    camera.cameraData.values.level = 1;
    for (let i = 0; i < StatCount; ++i) {
      camera.cameraData.values.statLevels.values[i] = 0;
    }
    const tank = camera.cameraData.player = camera.relationsData.owner = camera.relationsData.parent = new TankBody(this.game, camera, this.inputs);
    tank.setTank(0 /* Basic */);
    tank.nameData.values.name = name;
    camera.setLevel(camera.cameraData.values.respawnLevel);
    if (this.hasCheated()) this.setHasCheated(true);
    camera.entityState = 2 /* needsCreate */ | 4 /* needsDelete */;
    camera.spectatee = null;
    this.inputs.isPossessing = false;
    this.inputs.movement.magnitude = 0;
    this.game.arena.spawnPlayer(tank, this);
  }
  tick(tick) {
    const movement = { x: 0, y: 0 };
    if (this.inputs.flags & 2 /* up */) movement.y -= 1;
    if (this.inputs.flags & 8 /* down */) movement.y += 1;
    if (this.inputs.flags & 16 /* right */) movement.x += 1;
    if (this.inputs.flags & 4 /* left */) movement.x -= 1;
    if (movement.x || movement.y) {
      const angle = Math.atan2(movement.y, movement.x);
      const magnitude = constrain(Math.sqrt(movement.x ** 2 + movement.y ** 2), -1, 1);
      this.inputs.movement.magnitude = magnitude;
      this.inputs.movement.angle = angle;
    }
    for (let header = 0; header <= this.incomingCache.length; ++header) {
      if (header === 5 /* Ping */) continue;
      if (this.incomingCache[header]?.length === 1) this.handleIncoming(header, this.incomingCache[header][0]);
      else if (this.incomingCache[header]?.length > 1) {
        for (let i = 0, len = this.incomingCache[header].length; i < len; ++i) this.handleIncoming(header, this.incomingCache[header][i]);
      } else continue;
      this.incomingCache[header] = [];
    }
    if (!this.camera) {
      if (tick === this.connectTick + 300) {
        return this.terminate();
      }
    } else if (this.inputs.deleted) {
      this.inputs = new ClientInputs(this);
      this.camera.cameraData.player = null;
      this.camera.cameraData.respawnLevel = 0;
      this.camera.cameraData.cameraX = this.camera.cameraData.cameraY = 0;
      this.camera.cameraData.flags &= ~2 /* showingDeathStats */;
    }
    if (tick >= this.lastPingTick + 60 * tps) {
      return this.terminate();
    }
    if (this.pendingAchievements.length) {
      sendAchievements(this, this.pendingAchievements);
      this.pendingAchievements.length = 0;
    }
  }
  /** toString override from base Object. Adds debug info */
  toString(verbose = false) {
    const tokens = [];
    if (this.camera?.cameraData?.player?.nameData?.name) tokens.push("name=" + JSON.stringify(this.camera?.cameraData?.player?.nameData?.name));
    if (verbose) {
      if (this.ws) tokens.push("ip=" + this.ws.getUserData().ipAddress);
      if (this.game.gamemode) tokens.push("game.gamemode=" + this.game.gamemode);
    }
    if (this.terminated) tokens.push("(terminated)");
    if (!tokens.length) return `Client(${this.accessLevel}) {}`;
    return `Client(${this.accessLevel}) { ${tokens.join(", ")} }`;
  }
};

// src/index.ts
var PORT = serverPort;
var ENABLE_API = enableApi && apiLocation;
var ENABLE_CLIENT = enableClient && clientLocation && fs.existsSync(clientLocation);
if (ENABLE_API) log(`Rest API hosting is enabled and is now being hosted at /${apiLocation}`);
if (ENABLE_CLIENT) log(`Client hosting is enabled and is now being hosted from ${clientLocation}`);
var bannedClients = /* @__PURE__ */ new Set();
var connections = /* @__PURE__ */ new Map();
var allClients = /* @__PURE__ */ new Set();
var app = (0, import_uWebSockets.App)({});
app.ws("/*", {
  compression: import_uWebSockets.SHARED_COMPRESSOR,
  sendPingsAutomatically: true,
  maxPayloadLength: wssMaxMessageSize,
  idleTimeout: 10,
  upgrade: (res, req, context) => {
    res.upgrade(
      { client: null, ipAddress: "", gamemode: req.getUrl().slice(1) },
      req.getHeader("sec-websocket-key"),
      req.getHeader("sec-websocket-protocol"),
      req.getHeader("sec-websocket-extensions"),
      context
    );
  },
  open: (ws) => {
    const ipAddress = Buffer.from(ws.getRemoteAddressAsText()).toString();
    let conns = 0;
    if (connections.has(ipAddress)) conns = connections.get(ipAddress);
    if (conns >= connectionsPerIp || bannedClients.has(ipAddress)) {
      return ws.close();
    }
    connections.set(ipAddress, conns + 1);
    const game = GameServer.games.find(({ gamemode }) => gamemode === ws.getUserData().gamemode);
    if (!game) {
      return ws.close();
    }
    const client = new Client(ws, game);
    allClients.add(client);
    ws.getUserData().ipAddress = ipAddress;
    ws.getUserData().client = client;
  },
  message: (ws, message, isBinary) => {
    const { client } = ws.getUserData();
    if (!client) throw new Error("Unexistant client for websocket");
    client.onMessage(message, isBinary);
  },
  close: (ws, code, message) => {
    const { client, ipAddress } = ws.getUserData();
    if (client) {
      connections.set(ipAddress, connections.get(ipAddress) - 1);
      client.onClose(code, message);
      allClients.delete(client);
    }
  }
});
app.get("/*", (res, req) => {
  saveToVLog("Incoming request to " + req.getUrl());
  res.onAborted(() => {
  });
  if (ENABLE_API && req.getUrl().startsWith(`/${apiLocation}`)) {
    switch (req.getUrl().slice(apiLocation.length + 1)) {
      case "/":
        res.writeStatus("200 OK").end();
        return;
      case "/tanks":
        res.writeStatus("200 OK").end(JSON.stringify(TankDefinitions_default2));
        return;
      case "/servers":
        res.writeStatus("200 OK").end(JSON.stringify(GameServer.games.map(({ gamemode, name }) => ({ gamemode, name }))));
        return;
      case "/commands":
        res.writeStatus("200 OK").end(JSON.stringify(enableCommands ? Object.values(commandDefinitions) : []));
        return;
      case "/colors":
        res.writeStatus("200 OK").end(JSON.stringify(ColorsHexCode));
        return;
      case "/achievements":
        res.writeStatus("200 OK").end(JSON.stringify(Achievements_default2));
        return;
    }
  }
  if (ENABLE_CLIENT) {
    let file = null;
    let contentType = "text/html; charset=utf-8";
    switch (req.getUrl()) {
      case "/":
        file = clientLocation + "/index.html";
        contentType = "text/html; charset=utf-8";
        break;
      case "/game_load.js":
        file = clientLocation + "/game_load.js";
        contentType = "application/javascript; charset=utf-8";
        break;
      case "/input.js":
        file = clientLocation + "/input.js";
        contentType = "application/javascript; charset=utf-8";
        break;
      case "/dma.js":
        file = clientLocation + "/dma.js";
        contentType = "application/javascript; charset=utf-8";
        break;
      case "/config.js":
        file = clientLocation + "/config.js";
        contentType = "application/javascript; charset=utf-8";
        break;
      case "/game.wasm":
        file = clientLocation + "/game.wasm";
        contentType = "application/wasm";
        break;
      case "/convert.html":
        file = clientLocation + "/convert.html";
        break;
    }
    res.writeHeader("Content-Type", contentType);
    if (file && fs.existsSync(file)) {
      res.writeStatus("200 OK").end(fs.readFileSync(file));
      return;
    }
    res.writeStatus("404 Not Found").end(fs.readFileSync(clientLocation + "/404.html"));
    return;
  }
});
app.listen(PORT, (success) => {
  if (!success) throw new Error("Server failed");
  log(`Listening on port ${PORT}`);
  const ffa = new GameServer(FFAArena, "FFA");
  const team2 = new GameServer(Teams2Arena, "2 Teams");
  const team4 = new GameServer(Teams4Arena, "4 Teams");
  const maze = new GameServer(MazeArena, "Maze");
  const survival = new GameServer(SurvivalArena, "Survival");
  const mothership = new GameServer(MothershipArena, "Mothership");
  const domination = new GameServer(DominationArena, "Domination");
  const tag = new GameServer(TagArena, "Tag");
  const sandbox = new GameServer(SandboxArena, "Sandbox");
  const ball = new GameServer(BallArena, "Ball (Exp)");
  const domtest = new GameServer(DomTestArena, "DomTest (Exp)");
  const factorytest = new GameServer(FactoryTestArena, "FactoryTest (Exp)");
  const jungle = new GameServer(JungleArena, "Jungle (Exp)");
  const spikebox = new GameServer(SpikeboxArena, "Spikebox (Exp)");
  const testing = new GameServer(TestingArena, "Testing (Exp)");
  saveToLog("Servers up", "All servers booted up.", 3667284);
  log("Dumping endpoint -> gamemode routing table");
  for (const game of GameServer.games) console.log("> " + `localhost:${serverPort}/${game.gamemode}`.padEnd(40, " ") + " -> " + game.name);
});
process.on("uncaughtException", (error) => {
  saveToLog("Uncaught Exception", "```\n" + error.stack + "\n```", 16711680);
  throw error;
});
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  bannedClients
});
