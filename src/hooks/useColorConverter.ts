import { useState, useCallback } from "react";
import {
  type ColorValues,
  type RGB,
  type HSL,
  rgbToHex,
  rgbToHsl,
  hslToRgb,
  hexToRgb,
  parseAnyColor,
} from "../utils/colorUtils";

const DEFAULT_COLOR: ColorValues = {
  hex: "#3B82F6",
  rgb: { r: 59, g: 130, b: 246 },
  hsl: { h: 217, s: 91, l: 60 },
};

export function useColorConverter() {
  const [color, setColor] = useState<ColorValues>(DEFAULT_COLOR);
  const [history, setHistory] = useState<ColorValues[]>([DEFAULT_COLOR]);

  const addToHistory = useCallback((newColor: ColorValues) => {
    setHistory((prev) => {
      const filtered = prev.filter((c) => c.hex !== newColor.hex);
      return [newColor, ...filtered].slice(0, 12);
    });
  }, []);

  const updateFromHex = useCallback(
    (hex: string) => {
      const rgb = hexToRgb(hex);
      if (!rgb) return;
      const newColor: ColorValues = {
        hex: hex.toUpperCase().startsWith("#")
          ? hex.toUpperCase()
          : `#${hex.toUpperCase()}`,
        rgb,
        hsl: rgbToHsl(rgb),
      };
      setColor(newColor);
      addToHistory(newColor);
    },
    [addToHistory]
  );

  const updateFromRgb = useCallback(
    (rgb: RGB) => {
      const newColor: ColorValues = {
        hex: rgbToHex(rgb),
        rgb,
        hsl: rgbToHsl(rgb),
      };
      setColor(newColor);
      addToHistory(newColor);
    },
    [addToHistory]
  );

  const updateFromHsl = useCallback(
    (hsl: HSL) => {
      const rgb = hslToRgb(hsl);
      const newColor: ColorValues = {
        hex: rgbToHex(rgb),
        rgb,
        hsl,
      };
      setColor(newColor);
      addToHistory(newColor);
    },
    [addToHistory]
  );

  const updateFromString = useCallback(
    (input: string) => {
      const parsed = parseAnyColor(input);
      if (!parsed) return false;
      setColor(parsed);
      addToHistory(parsed);
      return true;
    },
    [addToHistory]
  );

  const updateFromPicker = useCallback(
    (hex: string) => {
      const rgb = hexToRgb(hex);
      if (!rgb) return;
      const newColor: ColorValues = {
        hex: hex.toUpperCase(),
        rgb,
        hsl: rgbToHsl(rgb),
      };
      setColor(newColor);
      addToHistory(newColor);
    },
    [addToHistory]
  );

  return {
    color,
    history,
    updateFromHex,
    updateFromRgb,
    updateFromHsl,
    updateFromString,
    updateFromPicker,
  };
}
