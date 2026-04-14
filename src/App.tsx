import { useState, useCallback } from "react";
import { Header } from "./components/Header";
import { DarkModeToggle } from "./components/DarkModeToggle";
import { ColorPreview } from "./components/ColorPreview";
import { ColorPicker } from "./components/ColorPicker";
import { ColorSearch } from "./components/ColorSearch";
import { ColorInputGroup } from "./components/ColorInputGroup";
import { HslSliders } from "./components/HslSliders";
import { ColorHistory } from "./components/ColorHistory";
import { Toast } from "./components/Toast";
import { NameSettingModal } from "./components/NameSettingModal";
import { useColorConverter } from "./hooks/useColorConverter";
import { useUserName } from "./hooks/useUserName";
import { useDarkMode } from "./hooks/useDarkMode";

export default function App() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showNameModal, setShowNameModal] = useState(false);

  const {
    color,
    history,
    updateFromHex,
    updateFromRgb,
    updateFromHsl,
    updateFromString,
    updateFromPicker,
  } = useColorConverter();

  const { userName, updateUserName, isLocked } = useUserName();
  const { isDark, toggleDarkMode } = useDarkMode();

  const handleShowToast = useCallback((message: string) => {
    setToastMessage(null);
    requestAnimationFrame(() => setToastMessage(message));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <DarkModeToggle isDark={isDark} onToggle={toggleDarkMode} />

      <div className="max-w-3xl mx-auto px-4 pb-12">
        <Header
          userName={userName}
          isLocked={isLocked}
          onOpenSettings={() => setShowNameModal(true)}
        />

        <div className="space-y-5">
          <ColorPreview hex={color.hex} />

          <div className="flex items-center justify-between">
            <ColorPicker hex={color.hex} onChange={updateFromPicker} />
          </div>

          <ColorSearch
            onSearch={updateFromString}
            onShowToast={handleShowToast}
          />

          <ColorInputGroup
            color={color}
            onUpdateHex={updateFromHex}
            onUpdateRgb={updateFromRgb}
            onUpdateHsl={updateFromHsl}
            onShowToast={handleShowToast}
          />

          <HslSliders hsl={color.hsl} onChange={updateFromHsl} />

          <ColorHistory
            history={history}
            currentHex={color.hex}
            onSelect={updateFromPicker}
          />
        </div>

        <footer className="mt-10 text-center text-xs text-gray-400 dark:text-gray-500">
          {!isLocked && (
            <button
              onClick={() => setShowNameModal(true)}
              className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
            >
              名前を設定する
            </button>
          )}
          <p className="mt-2">&copy; OFFICENN</p>
        </footer>
      </div>

      {showNameModal && !isLocked && (
        <NameSettingModal
          currentName={userName}
          onSave={updateUserName}
          onClose={() => setShowNameModal(false)}
        />
      )}

      {toastMessage && (
        <Toast
          message={toastMessage}
          onClose={() => setToastMessage(null)}
        />
      )}
    </div>
  );
}
