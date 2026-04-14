interface ColorPickerProps {
  hex: string;
  onChange: (hex: string) => void;
}

export function ColorPicker({ hex, onChange }: ColorPickerProps) {
  return (
    <div className="flex items-center gap-3">
      <label className="text-sm font-medium text-gray-600 dark:text-gray-400 shrink-0">
        カラーピッカー
      </label>
      <input
        type="color"
        value={hex}
        onChange={(e) => onChange(e.target.value)}
        className="w-12 h-10 rounded-lg cursor-pointer border border-gray-300 dark:border-gray-600 bg-transparent"
      />
    </div>
  );
}
