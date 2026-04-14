import { useState, useEffect, useCallback } from "react";
import type { ColorValues, RGB, HSL } from "../utils/colorUtils";
import { formatRgb, formatHsl } from "../utils/colorUtils";

interface ColorInputGroupProps {
  color: ColorValues;
  onUpdateHex: (hex: string) => void;
  onUpdateRgb: (rgb: RGB) => void;
  onUpdateHsl: (hsl: HSL) => void;
  onShowToast: (message: string) => void;
}

function CopyButton({ text, onShowToast }: { text: string; onShowToast: (msg: string) => void }) {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      onShowToast("コピーしました");
    } catch {
      onShowToast("コピーに失敗しました");
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="shrink-0 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 transition-colors"
      aria-label="コピー"
      title="コピー"
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" strokeWidth="2" />
        <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" strokeWidth="2" />
      </svg>
    </button>
  );
}

export function ColorInputGroup({
  color,
  onUpdateHex,
  onUpdateRgb,
  onUpdateHsl,
  onShowToast,
}: ColorInputGroupProps) {
  const [hexInput, setHexInput] = useState(color.hex);
  const [rInput, setRInput] = useState(String(color.rgb.r));
  const [gInput, setGInput] = useState(String(color.rgb.g));
  const [bInput, setBInput] = useState(String(color.rgb.b));
  const [hInput, setHInput] = useState(String(color.hsl.h));
  const [sInput, setSInput] = useState(String(color.hsl.s));
  const [lInput, setLInput] = useState(String(color.hsl.l));

  useEffect(() => {
    setHexInput(color.hex);
    setRInput(String(color.rgb.r));
    setGInput(String(color.rgb.g));
    setBInput(String(color.rgb.b));
    setHInput(String(color.hsl.h));
    setSInput(String(color.hsl.s));
    setLInput(String(color.hsl.l));
  }, [color]);

  const handleHexBlur = useCallback(() => {
    let val = hexInput.trim();
    if (!val.startsWith("#")) val = `#${val}`;
    onUpdateHex(val);
  }, [hexInput, onUpdateHex]);

  const handleRgbBlur = useCallback(() => {
    const r = parseInt(rInput) || 0;
    const g = parseInt(gInput) || 0;
    const b = parseInt(bInput) || 0;
    onUpdateRgb({
      r: Math.min(255, Math.max(0, r)),
      g: Math.min(255, Math.max(0, g)),
      b: Math.min(255, Math.max(0, b)),
    });
  }, [rInput, gInput, bInput, onUpdateRgb]);

  const handleHslBlur = useCallback(() => {
    const h = parseInt(hInput) || 0;
    const s = parseInt(sInput) || 0;
    const l = parseInt(lInput) || 0;
    onUpdateHsl({
      h: Math.min(360, Math.max(0, h)),
      s: Math.min(100, Math.max(0, s)),
      l: Math.min(100, Math.max(0, l)),
    });
  }, [hInput, sInput, lInput, onUpdateHsl]);

  const handleKeyDown = (e: React.KeyboardEvent, onBlur: () => void) => {
    if (e.key === "Enter") onBlur();
  };

  const inputClass =
    "w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors";

  const smallInputClass =
    "w-full px-2 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm text-center focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors";

  const labelClass = "block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1";

  return (
    <div className="space-y-4">
      {/* HEX */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">HEX</span>
          <CopyButton text={color.hex} onShowToast={onShowToast} />
        </div>
        <input
          type="text"
          value={hexInput}
          onChange={(e) => setHexInput(e.target.value)}
          onBlur={handleHexBlur}
          onKeyDown={(e) => handleKeyDown(e, handleHexBlur)}
          className={inputClass}
          placeholder="#3B82F6"
        />
      </div>

      {/* RGB */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">RGB</span>
          <CopyButton text={formatRgb(color.rgb)} onShowToast={onShowToast} />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <label className={labelClass}>R</label>
            <input
              type="number"
              min="0"
              max="255"
              value={rInput}
              onChange={(e) => setRInput(e.target.value)}
              onBlur={handleRgbBlur}
              onKeyDown={(e) => handleKeyDown(e, handleRgbBlur)}
              className={smallInputClass}
            />
          </div>
          <div>
            <label className={labelClass}>G</label>
            <input
              type="number"
              min="0"
              max="255"
              value={gInput}
              onChange={(e) => setGInput(e.target.value)}
              onBlur={handleRgbBlur}
              onKeyDown={(e) => handleKeyDown(e, handleRgbBlur)}
              className={smallInputClass}
            />
          </div>
          <div>
            <label className={labelClass}>B</label>
            <input
              type="number"
              min="0"
              max="255"
              value={bInput}
              onChange={(e) => setBInput(e.target.value)}
              onBlur={handleRgbBlur}
              onKeyDown={(e) => handleKeyDown(e, handleRgbBlur)}
              className={smallInputClass}
            />
          </div>
        </div>
      </div>

      {/* HSL */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">HSL</span>
          <CopyButton text={formatHsl(color.hsl)} onShowToast={onShowToast} />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <label className={labelClass}>H</label>
            <input
              type="number"
              min="0"
              max="360"
              value={hInput}
              onChange={(e) => setHInput(e.target.value)}
              onBlur={handleHslBlur}
              onKeyDown={(e) => handleKeyDown(e, handleHslBlur)}
              className={smallInputClass}
            />
          </div>
          <div>
            <label className={labelClass}>S%</label>
            <input
              type="number"
              min="0"
              max="100"
              value={sInput}
              onChange={(e) => setSInput(e.target.value)}
              onBlur={handleHslBlur}
              onKeyDown={(e) => handleKeyDown(e, handleHslBlur)}
              className={smallInputClass}
            />
          </div>
          <div>
            <label className={labelClass}>L%</label>
            <input
              type="number"
              min="0"
              max="100"
              value={lInput}
              onChange={(e) => setLInput(e.target.value)}
              onBlur={handleHslBlur}
              onKeyDown={(e) => handleKeyDown(e, handleHslBlur)}
              className={smallInputClass}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
