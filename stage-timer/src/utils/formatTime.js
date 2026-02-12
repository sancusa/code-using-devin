export function formatTime(totalSeconds, showOvertime = false) {
  const isOvertime = totalSeconds < 0;
  const abs = Math.abs(totalSeconds);
  const hours = Math.floor(abs / 3600);
  const minutes = Math.floor((abs % 3600) / 60);
  const seconds = Math.floor(abs % 60);

  const pad = (n) => String(n).padStart(2, '0');
  const prefix = isOvertime && showOvertime ? '+' : '';

  if (hours > 0) {
    return `${prefix}${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  }
  return `${prefix}${pad(minutes)}:${pad(seconds)}`;
}

export function parseTimeInput(value) {
  const parts = value.split(':').map(Number);
  if (parts.some(isNaN)) return null;
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  if (parts.length === 2) {
    return parts[0] * 60 + parts[1];
  }
  if (parts.length === 1) {
    return parts[0] * 60;
  }
  return null;
}

export function getTimerColor(remainingSeconds, warningThreshold, settings) {
  if (remainingSeconds <= 0) return settings.expiredColor || '#ef4444';
  if (remainingSeconds <= warningThreshold) return settings.warningColor || '#eab308';
  return settings.normalColor || '#22c55e';
}

export function getTimerPhase(remainingSeconds, warningThreshold) {
  if (remainingSeconds <= 0) return 'expired';
  if (remainingSeconds <= warningThreshold) return 'warning';
  return 'normal';
}
