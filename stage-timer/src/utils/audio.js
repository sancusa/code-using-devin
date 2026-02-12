let audioContext = null;

function getAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioContext;
}

function playTone(frequency, duration, type = 'sine', volume = 0.3) {
  try {
    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

    gainNode.gain.setValueAtTime(volume, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  } catch {
    // silently fail if audio context is not available
  }
}

export function playWarningAlert() {
  playTone(880, 0.3, 'sine', 0.2);
  setTimeout(() => playTone(880, 0.3, 'sine', 0.2), 400);
}

export function playExpiredAlert() {
  playTone(440, 0.4, 'sine', 0.3);
  setTimeout(() => playTone(554, 0.4, 'sine', 0.3), 500);
  setTimeout(() => playTone(440, 0.6, 'sine', 0.3), 1000);
}
