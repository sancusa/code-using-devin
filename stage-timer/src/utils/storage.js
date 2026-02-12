const SETTINGS_KEY = 'stageTimer_settings';
const TIMER_STATE_KEY = 'stageTimer_state';

const DEFAULT_SETTINGS = {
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

export function loadSettings() {
  try {
    const stored = localStorage.getItem(SETTINGS_KEY);
    if (stored) {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
    }
  } catch {
    // ignore parse errors
  }
  return { ...DEFAULT_SETTINGS };
}

export function saveSettings(settings) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage errors
  }
}

export function loadTimerState() {
  try {
    const stored = localStorage.getItem(TIMER_STATE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {
    // ignore parse errors
  }
  return null;
}

export function saveTimerState(state) {
  try {
    localStorage.setItem(TIMER_STATE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}
