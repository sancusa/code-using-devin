import { useState, useCallback } from 'react';
import { loadSettings, saveSettings } from '../utils/storage.js';

export function useSettings() {
  const [settings, setSettingsState] = useState(() => loadSettings());

  const updateSettings = useCallback((updates) => {
    setSettingsState((prev) => {
      const next = { ...prev, ...updates };
      saveSettings(next);
      return next;
    });
  }, []);

  const resetSettings = useCallback(() => {
    const defaults = {
      warningThreshold: 120,
      normalColor: '#22c55e',
      warningColor: '#eab308',
      expiredColor: '#ef4444',
      showProgressBar: true,
      progressBarType: 'horizontal',
      soundEnabled: true,
      fontScale: 1,
      logoUrl: null,
      defaultDuration: 300,
    };
    setSettingsState(defaults);
    saveSettings(defaults);
  }, []);

  return { settings, updateSettings, resetSettings };
}
