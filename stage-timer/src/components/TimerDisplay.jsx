import { formatTime, getTimerColor, getTimerPhase } from '../utils/formatTime.js';
import { HorizontalProgressBar, CircularProgressBar } from './ProgressBar.jsx';

export function TimerDisplay({
  remaining,
  progress,
  isOvertime,
  settings,
  fontScale = 1,
  showProgress = true,
}) {
  const phase = getTimerPhase(remaining, settings.warningThreshold);
  const color = getTimerColor(remaining, settings.warningThreshold, settings);
  const timeText = formatTime(remaining, true);

  const bgClass = isOvertime ? 'animate-flash-bg' : '';
  const textClass = isOvertime ? 'animate-pulse-red' : '';

  const baseFontSize = fontScale * settings.fontScale;

  return (
    <div
      className={`flex flex-col items-center justify-center w-full h-full relative ${bgClass}`}
      style={{
        backgroundColor: isOvertime ? undefined : '#0a0a0a',
      }}
    >
      {settings.logoUrl && (
        <img
          src={settings.logoUrl}
          alt="Logo"
          className="absolute top-6 left-6 max-h-16 max-w-48 object-contain opacity-70"
        />
      )}

      {showProgress && settings.showProgressBar && settings.progressBarType === 'circular' && (
        <CircularProgressBar
          progress={progress}
          color={color}
          size={Math.min(window.innerWidth, window.innerHeight) * 0.85}
        />
      )}

      <div className="relative z-10 flex flex-col items-center gap-4">
        <span
          className={`font-bold tracking-tight leading-none select-none ${textClass}`}
          style={{
            fontSize: `${baseFontSize * 14}vw`,
            color: color,
            textShadow: `0 0 40px ${color}40`,
          }}
        >
          {timeText}
        </span>

        {phase === 'expired' && (
          <span
            className="text-sm uppercase tracking-[0.3em] opacity-70"
            style={{ fontSize: `${baseFontSize * 1.5}vw`, color }}
          >
            OVERTIME
          </span>
        )}
      </div>

      {showProgress && settings.showProgressBar && settings.progressBarType === 'horizontal' && (
        <div className="absolute bottom-0 left-0 right-0 px-0">
          <HorizontalProgressBar progress={progress} color={color} />
        </div>
      )}
    </div>
  );
}
