import type { ColorValues } from "../utils/colorUtils";

interface ColorHistoryProps {
  history: ColorValues[];
  currentHex: string;
  onSelect: (hex: string) => void;
}

export function ColorHistory({ history, currentHex, onSelect }: ColorHistoryProps) {
  if (history.length <= 1) return null;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700">
      <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
        変換履歴
      </h3>
      <div className="flex flex-wrap gap-2">
        {history.map((c) => (
          <button
            key={c.hex}
            onClick={() => onSelect(c.hex)}
            className={`w-10 h-10 rounded-lg border-2 transition-all hover:scale-110 ${
              c.hex === currentHex
                ? "border-blue-500 ring-2 ring-blue-500/30"
                : "border-gray-300 dark:border-gray-600"
            }`}
            style={{ backgroundColor: c.hex }}
            title={c.hex}
          />
        ))}
      </div>
    </div>
  );
}
