import { useState, useCallback, useMemo } from 'react';
import { formatTime, getTimerColor, getTimerPhase } from '../utils/formatTime.js';
import { HorizontalProgressBar } from './ProgressBar.jsx';
import { parseTimeInput } from '../utils/formatTime.js';

const PRESETS = [
  { label: '5 min', seconds: 300 },
  { label: '10 min', seconds: 600 },
  { label: '15 min', seconds: 900 },
  { label: '30 min', seconds: 1800 },
  { label: '60 min', seconds: 3600 },
];

export function ControlPanel({ timer, settings, onOpenStageView, onOpenSettings }) {
  const [customTime, setCustomTime] = useState('');

  const phase = getTimerPhase(timer.remaining, settings.warningThreshold);
  const color = getTimerColor(timer.remaining, settings.warningThreshold, settings);
  const timeText = formatTime(timer.remaining, true);

  const handleCustomTimeSet = useCallback(() => {
    const seconds = parseTimeInput(customTime);
    if (seconds !== null && seconds > 0) {
      timer.setNewDuration(seconds);
      setCustomTime('');
    }
  }, [customTime, timer]);

  const handleCustomTimeKeyDown = useCallback((e) => {
    if (e.key === 'Enter') {
      handleCustomTimeSet();
    }
  }, [handleCustomTimeSet]);

  const phaseLabel = useMemo(() => {
    if (phase === 'expired') return 'OVERTIME';
    if (phase === 'warning') return 'WARNING';
    return 'RUNNING';
  }, [phase]);

  return (
    <div className="w-full h-full flex flex-col bg-[#0a0a0a] overflow-y-auto">
      <div className="flex items-center justify-between px-6 py-4 border-b border-[#1a1a1a]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <h1 className="text-lg font-bold text-white">Stage Timer</h1>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onOpenSettings}
            className="px-3 py-1.5 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-sm text-gray-300 hover:text-white hover:border-[#3a3a3a] transition-colors"
            title="Settings"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          </button>
          <button
            onClick={onOpenStageView}
            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm text-white font-medium transition-colors"
            title="Open Stage View"
          >
            Open Stage View
          </button>
        </div>
      </div>

      <div className="flex-1 px-6 py-6 space-y-6">
        <div className="bg-[#111] rounded-2xl p-6 border border-[#1a1a1a]">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: color }}
              />
              <span className="text-xs uppercase tracking-widest text-gray-500 font-medium">
                {timer.isRunning ? phaseLabel : 'PAUSED'}
              </span>
            </div>
            <span className="text-xs text-gray-500">
              Duration: {formatTime(timer.duration)}
            </span>
          </div>

          <div className="text-center py-4">
            <span
              className={`text-6xl font-bold tracking-tight leading-none ${timer.isOvertime ? 'animate-pulse-red' : ''}`}
              style={{ color }}
            >
              {timeText}
            </span>
          </div>

          {settings.showProgressBar && (
            <div className="mt-4">
              <HorizontalProgressBar progress={timer.progress} color={color} />
            </div>
          )}
        </div>

        <div className="grid grid-cols-4 gap-3">
          <button
            onClick={timer.toggleStartPause}
            className={`col-span-2 py-4 rounded-xl text-base font-bold transition-all ${
              timer.isRunning
                ? 'bg-yellow-600 hover:bg-yellow-700 text-white'
                : 'bg-green-600 hover:bg-green-700 text-white'
            }`}
          >
            {timer.isRunning ? 'Pause' : 'Start'}
          </button>
          <button
            onClick={timer.reset}
            className="py-4 rounded-xl text-base font-bold bg-[#1a1a1a] border border-[#2a2a2a] text-gray-300 hover:text-white hover:border-[#3a3a3a] transition-all"
          >
            Reset
          </button>
          <button
            onClick={() => {
              if (document.fullscreenElement) {
                document.exitFullscreen();
              } else {
                document.documentElement.requestFullscreen();
              }
            }}
            className="py-4 rounded-xl text-base font-bold bg-[#1a1a1a] border border-[#2a2a2a] text-gray-300 hover:text-white hover:border-[#3a3a3a] transition-all"
            title="Fullscreen"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mx-auto">
              <polyline points="15 3 21 3 21 9" />
              <polyline points="9 21 3 21 3 15" />
              <line x1="21" y1="3" x2="14" y2="10" />
              <line x1="3" y1="21" x2="10" y2="14" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => timer.addTime(60)}
            className="py-3 rounded-xl text-sm font-medium bg-[#1a1a1a] border border-[#2a2a2a] text-gray-300 hover:text-white hover:border-[#3a3a3a] transition-all"
          >
            + 1 min
          </button>
          <button
            onClick={() => timer.addTime(-60)}
            className="py-3 rounded-xl text-sm font-medium bg-[#1a1a1a] border border-[#2a2a2a] text-gray-300 hover:text-white hover:border-[#3a3a3a] transition-all"
          >
            - 1 min
          </button>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-widest text-gray-500 font-medium mb-2">
            Presets
          </label>
          <div className="grid grid-cols-5 gap-2">
            {PRESETS.map((preset) => (
              <button
                key={preset.seconds}
                onClick={() => timer.setNewDuration(preset.seconds)}
                className="py-2.5 rounded-lg text-sm font-medium bg-[#1a1a1a] border border-[#2a2a2a] text-gray-300 hover:text-white hover:border-blue-600/50 hover:bg-blue-600/10 transition-all"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-widest text-gray-500 font-medium mb-2">
            Custom Time
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="HH:MM:SS or MM:SS"
              value={customTime}
              onChange={(e) => setCustomTime(e.target.value)}
              onKeyDown={handleCustomTimeKeyDown}
              className="flex-1 bg-[#111] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-blue-600/50"
            />
            <button
              onClick={handleCustomTimeSet}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm text-white font-medium transition-colors"
            >
              Set
            </button>
          </div>
        </div>

        <div className="text-xs text-gray-600 border-t border-[#1a1a1a] pt-4">
          <span className="font-medium text-gray-500">Shortcuts:</span>
          <span className="ml-2">Space = Start/Pause</span>
          <span className="ml-3">R = Reset</span>
          <span className="ml-3">F = Fullscreen</span>
          <span className="ml-3">&uarr;/&darr; = +/- 1 min</span>
        </div>
      </div>
    </div>
  );
}
