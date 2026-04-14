export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface HSL {
  h: number;
  s: number;
  l: number;
}

export interface ColorValues {
  hex: string;
  rgb: RGB;
  hsl: HSL;
}

export function hexToRgb(hex: string): RGB | null {
  const cleaned = hex.replace(/^#/, "");
  let full = cleaned;

  if (full.length === 3) {
    full = full[0] + full[0] + full[1] + full[1] + full[2] + full[2];
  }

  if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;

  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

export function rgbToHex(rgb: RGB): string {
  const toHex = (n: number) =>
    Math.max(0, Math.min(255, Math.round(n)))
      .toString(16)
      .padStart(2, "0");
  return `#${toHex(rgb.r)}${toHex(rgb.g)}${toHex(rgb.b)}`.toUpperCase();
}

export function rgbToHsl(rgb: RGB): HSL {
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;

  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (delta !== 0) {
    s = l > 0.5 ? delta / (2 - max - min) : delta / (max + min);

    if (max === r) {
      h = ((g - b) / delta + (g < b ? 6 : 0)) / 6;
    } else if (max === g) {
      h = ((b - r) / delta + 2) / 6;
    } else {
      h = ((r - g) / delta + 4) / 6;
    }
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export function hslToRgb(hsl: HSL): RGB {
  const h = hsl.h / 360;
  const s = hsl.s / 100;
  const l = hsl.l / 100;

  if (s === 0) {
    const val = Math.round(l * 255);
    return { r: val, g: val, b: val };
  }

  const hue2rgb = (p: number, q: number, t: number) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };

  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;

  return {
    r: Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, h) * 255),
    b: Math.round(hue2rgb(p, q, h - 1 / 3) * 255),
  };
}

export function parseHex(input: string): ColorValues | null {
  const rgb = hexToRgb(input);
  if (!rgb) return null;
  return { hex: rgbToHex(rgb), rgb, hsl: rgbToHsl(rgb) };
}

export function parseRgbString(input: string): ColorValues | null {
  const match = input.match(
    /rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)/i
  );
  if (!match) return null;

  const r = parseInt(match[1]);
  const g = parseInt(match[2]);
  const b = parseInt(match[3]);

  if (r > 255 || g > 255 || b > 255) return null;

  const rgb: RGB = { r, g, b };
  return { hex: rgbToHex(rgb), rgb, hsl: rgbToHsl(rgb) };
}

export function parseHslString(input: string): ColorValues | null {
  const match = input.match(
    /hsla?\(\s*(\d{1,3})\s*,\s*(\d{1,3})%?\s*,\s*(\d{1,3})%?\s*\)/i
  );
  if (!match) return null;

  const h = parseInt(match[1]);
  const s = parseInt(match[2]);
  const l = parseInt(match[3]);

  if (h > 360 || s > 100 || l > 100) return null;

  const hsl: HSL = { h, s, l };
  const rgb = hslToRgb(hsl);
  return { hex: rgbToHex(rgb), rgb, hsl };
}

export function formatRgb(rgb: RGB): string {
  return `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
}

export function formatHsl(hsl: HSL): string {
  return `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
}

export function getContrastColor(hex: string): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return "#000000";
  const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
  return luminance > 0.5 ? "#000000" : "#FFFFFF";
}

const CSS_COLORS: Record<string, string> = {
  red: "#FF0000",
  green: "#008000",
  blue: "#0000FF",
  white: "#FFFFFF",
  black: "#000000",
  yellow: "#FFFF00",
  cyan: "#00FFFF",
  magenta: "#FF00FF",
  orange: "#FFA500",
  purple: "#800080",
  pink: "#FFC0CB",
  gray: "#808080",
  grey: "#808080",
  brown: "#A52A2A",
  navy: "#000080",
  teal: "#008080",
  olive: "#808000",
  maroon: "#800000",
  lime: "#00FF00",
  aqua: "#00FFFF",
  silver: "#C0C0C0",
  coral: "#FF7F50",
  salmon: "#FA8072",
  gold: "#FFD700",
  indigo: "#4B0082",
  violet: "#EE82EE",
  tomato: "#FF6347",
  turquoise: "#40E0D0",
  chocolate: "#D2691E",
  crimson: "#DC143C",
  khaki: "#F0E68C",
  orchid: "#DA70D6",
  plum: "#DDA0DD",
  sienna: "#A0522D",
  skyblue: "#87CEEB",
  tan: "#D2B48C",
  thistle: "#D8BFD8",
  wheat: "#F5DEB3",
};

export function parseCssColorName(input: string): ColorValues | null {
  const hex = CSS_COLORS[input.trim().toLowerCase()];
  if (!hex) return null;
  return parseHex(hex);
}

export function parseAnyColor(input: string): ColorValues | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  return (
    parseHex(trimmed) ??
    parseRgbString(trimmed) ??
    parseHslString(trimmed) ??
    parseCssColorName(trimmed)
  );
}
