import { getContrastColor } from "../utils/colorUtils";

interface ColorPreviewProps {
  hex: string;
}

export function ColorPreview({ hex }: ColorPreviewProps) {
  const textColor = getContrastColor(hex);

  return (
    <div
      className="rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden transition-all"
      style={{ backgroundColor: hex }}
    >
      <div className="h-40 sm:h-48 flex items-center justify-center">
        <span
          className="text-2xl sm:text-3xl font-bold tracking-wider opacity-90"
          style={{ color: textColor }}
        >
          {hex}
        </span>
      </div>
    </div>
  );
}
