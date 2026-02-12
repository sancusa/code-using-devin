import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useTimer } from './hooks/useTimer.js';
import { useSettings } from './hooks/useSettings.js';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts.js';
import { onBroadcastMessage, broadcastMessage } from './utils/broadcast.js';
import { playWarningAlert, playExpiredAlert } from './utils/audio.js';
import { getTimerPhase } from './utils/formatTime.js';
import { StageDisplay } from './components/StageDisplay.jsx';
import { ControlPanel } from './components/ControlPanel.jsx';
import { SettingsPanel } from './components/SettingsPanel.jsx';

function App() {
  const { settings, updateSettings, resetSettings } = useSettings();
  const timer = useTimer(settings.defaultDuration);
  const [showSettings, setShowSettings] = useState(false);
  const [isStageMode, setIsStageMode] = useState(false);

  const params = useMemo(() => new URLSearchParams(window.location.search), []);
  const isStageWindow = params.get('mode') === 'stage';

  const prevPhaseRef = useRef('normal');

  useEffect(() => {
    const phase = getTimerPhase(timer.remaining, settings.warningThreshold);
    if (settings.soundEnabled && timer.isRunning) {
      if (prevPhaseRef.current === 'normal' && phase === 'warning') {
        playWarningAlert();
      }
      if (prevPhaseRef.current !== 'expired' && phase === 'expired') {
        playExpiredAlert();
      }
    }
    prevPhaseRef.current = phase;
  });

  useEffect(() => {
    if (!isStageWindow) return;
    const cleanup = onBroadcastMessage((msg) => {
      if (msg.type === 'TIMER_UPDATE') {
        timer.syncFromBroadcast(msg.data);
      }
      if (msg.type === 'SETTINGS_UPDATE') {
        updateSettings(msg.data);
      }
    });
    broadcastMessage('STAGE_VIEW_READY', {});
    return cleanup;
  }, [isStageWindow, timer.syncFromBroadcast, updateSettings]);

  const openStageView = useCallback(() => {
    const url = `${window.location.origin}${window.location.pathname}?mode=stage`;
    window.open(url, 'stage-timer-display', 'width=1280,height=720');
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      document.documentElement.requestFullscreen();
    }
  }, []);

  const shortcutHandlers = useMemo(() => ({
    onToggle: timer.toggleStartPause,
    onReset: timer.reset,
    onFullscreen: toggleFullscreen,
    onAddMinute: () => timer.addTime(60),
    onSubtractMinute: () => timer.addTime(-60),
    onEscape: () => {
      if (showSettings) setShowSettings(false);
      else if (isStageMode) setIsStageMode(false);
      else if (document.fullscreenElement) document.exitFullscreen();
    },
  }), [timer, toggleFullscreen, showSettings, isStageMode]);

  useKeyboardShortcuts(shortcutHandlers);

  if (isStageWindow) {
    return <StageDisplay timer={timer} settings={settings} />;
  }

  if (isStageMode) {
    return (
      <div
        className="w-full h-full"
        onDoubleClick={() => setIsStageMode(false)}
      >
        <StageDisplay timer={timer} settings={settings} />
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <ControlPanel
        timer={timer}
        settings={settings}
        onOpenStageView={openStageView}
        onOpenSettings={() => setShowSettings(true)}
      />
      {showSettings && (
        <SettingsPanel
          settings={settings}
          updateSettings={(updates) => {
            updateSettings(updates);
            broadcastMessage('SETTINGS_UPDATE', updates);
          }}
          resetSettings={resetSettings}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}

export default App;
