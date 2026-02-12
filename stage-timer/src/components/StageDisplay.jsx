import { useEffect, useRef } from 'react';
import { TimerDisplay } from './TimerDisplay.jsx';

export function StageDisplay({ timer, settings }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const handleDoubleClick = () => {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        containerRef.current?.requestFullscreen();
      }
    };

    const el = containerRef.current;
    el?.addEventListener('dblclick', handleDoubleClick);
    return () => el?.removeEventListener('dblclick', handleDoubleClick);
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full bg-dark-bg cursor-none"
      style={{ backgroundColor: '#0a0a0a' }}
    >
      <TimerDisplay
        remaining={timer.remaining}
        duration={timer.duration}
        progress={timer.progress}
        isOvertime={timer.isOvertime}
        settings={settings}
        fontScale={1}
        showProgress={true}
      />
    </div>
  );
}
