import { useState, useCallback } from "react";

interface ColorSearchProps {
  onSearch: (input: string) => boolean;
  onShowToast: (message: string) => void;
}

export function ColorSearch({ onSearch, onShowToast }: ColorSearchProps) {
  const [input, setInput] = useState("");

  const handleSearch = useCallback(() => {
    if (!input.trim()) return;
    const success = onSearch(input.trim());
    if (success) {
      setInput("");
    } else {
      onShowToast("認識できないカラー形式です");
    }
  }, [input, onSearch, onShowToast]);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700">
      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
        カラーコードを入力
      </label>
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="#FF5733, rgb(255,87,51), hsl(11,100%,60%), red ..."
          className="flex-1 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
        />
        <button
          onClick={handleSearch}
          className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors shadow-sm shrink-0"
        >
          変換
        </button>
      </div>
      <p className="mt-2 text-xs text-gray-400 dark:text-gray-500">
        HEX / RGB / HSL / CSS色名 に対応
      </p>
    </div>
  );
}
