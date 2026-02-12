import { useState, useRef } from 'react';

export function SettingsPanel({ settings, updateSettings, resetSettings, onClose }) {
  const [warningMin, setWarningMin] = useState(Math.floor(settings.warningThreshold / 60));
  const [warningSec, setWarningSec] = useState(settings.warningThreshold % 60);
  const fileInputRef = useRef(null);

  const handleWarningChange = (min, sec) => {
    setWarningMin(min);
    setWarningSec(sec);
    updateSettings({ warningThreshold: min * 60 + sec });
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      updateSettings({ logoUrl: ev.target.result });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80" onClick={onClose}>
      <div
        className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 w-full max-w-md max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Settings</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-2xl leading-none px-2"
          >
            &times;
          </button>
        </div>

        <div className="space-y-5">
          <div>
            <label className="block text-sm text-gray-400 mb-2">Warning Threshold</label>
            <div className="flex gap-2 items-center">
              <input
                type="number"
                min={0}
                max={59}
                value={warningMin}
                onChange={(e) => handleWarningChange(Number(e.target.value), warningSec)}
                className="bg-[#0a0a0a] border border-[#2a2a2a] rounded px-3 py-2 w-20 text-white text-center"
              />
              <span className="text-gray-400">min</span>
              <input
                type="number"
                min={0}
                max={59}
                value={warningSec}
                onChange={(e) => handleWarningChange(warningMin, Number(e.target.value))}
                className="bg-[#0a0a0a] border border-[#2a2a2a] rounded px-3 py-2 w-20 text-white text-center"
              />
              <span className="text-gray-400">sec</span>
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Timer Colors</label>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <span className="text-xs text-gray-500 block mb-1">Normal</span>
                <input
                  type="color"
                  value={settings.normalColor}
                  onChange={(e) => updateSettings({ normalColor: e.target.value })}
                  className="w-full h-10 rounded cursor-pointer bg-transparent border border-[#2a2a2a]"
                />
              </div>
              <div>
                <span className="text-xs text-gray-500 block mb-1">Warning</span>
                <input
                  type="color"
                  value={settings.warningColor}
                  onChange={(e) => updateSettings({ warningColor: e.target.value })}
                  className="w-full h-10 rounded cursor-pointer bg-transparent border border-[#2a2a2a]"
                />
              </div>
              <div>
                <span className="text-xs text-gray-500 block mb-1">Expired</span>
                <input
                  type="color"
                  value={settings.expiredColor}
                  onChange={(e) => updateSettings({ expiredColor: e.target.value })}
                  className="w-full h-10 rounded cursor-pointer bg-transparent border border-[#2a2a2a]"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Progress Bar</label>
            <div className="flex gap-2">
              <button
                onClick={() => updateSettings({ showProgressBar: !settings.showProgressBar })}
                className={`px-4 py-2 rounded text-sm ${
                  settings.showProgressBar
                    ? 'bg-blue-600 text-white'
                    : 'bg-[#0a0a0a] text-gray-400 border border-[#2a2a2a]'
                }`}
              >
                {settings.showProgressBar ? 'Visible' : 'Hidden'}
              </button>
              {settings.showProgressBar && (
                <select
                  value={settings.progressBarType}
                  onChange={(e) => updateSettings({ progressBarType: e.target.value })}
                  className="bg-[#0a0a0a] border border-[#2a2a2a] rounded px-3 py-2 text-white text-sm"
                >
                  <option value="horizontal">Horizontal</option>
                  <option value="circular">Circular</option>
                </select>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Sound Alerts</label>
            <button
              onClick={() => updateSettings({ soundEnabled: !settings.soundEnabled })}
              className={`px-4 py-2 rounded text-sm ${
                settings.soundEnabled
                  ? 'bg-blue-600 text-white'
                  : 'bg-[#0a0a0a] text-gray-400 border border-[#2a2a2a]'
              }`}
            >
              {settings.soundEnabled ? 'Enabled' : 'Disabled'}
            </button>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Font Scale: {settings.fontScale.toFixed(1)}x
            </label>
            <input
              type="range"
              min={0.5}
              max={2}
              step={0.1}
              value={settings.fontScale}
              onChange={(e) => updateSettings({ fontScale: Number(e.target.value) })}
              className="w-full accent-blue-600"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Stage Logo</label>
            <div className="flex gap-2 items-center">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 bg-[#0a0a0a] border border-[#2a2a2a] rounded text-sm text-gray-300 hover:text-white"
              >
                Upload Logo
              </button>
              {settings.logoUrl && (
                <button
                  onClick={() => updateSettings({ logoUrl: null })}
                  className="px-3 py-2 text-red-400 text-sm hover:text-red-300"
                >
                  Remove
                </button>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                className="hidden"
              />
            </div>
            {settings.logoUrl && (
              <img src={settings.logoUrl} alt="Logo preview" className="mt-2 max-h-12 opacity-70" />
            )}
          </div>

          <div className="pt-3 border-t border-[#2a2a2a]">
            <button
              onClick={resetSettings}
              className="px-4 py-2 bg-red-900/30 border border-red-900/50 rounded text-sm text-red-400 hover:bg-red-900/50"
            >
              Reset to Defaults
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
