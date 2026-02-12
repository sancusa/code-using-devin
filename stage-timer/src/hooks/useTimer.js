import { useState, useRef, useCallback, useEffect } from 'react';
import { saveTimerState, loadTimerState } from '../utils/storage.js';
import { broadcastMessage } from '../utils/broadcast.js';

export function useTimer(initialDuration = 300) {
  const [duration, setDuration] = useState(() => {
    const saved = loadTimerState();
    return saved ? saved.duration : initialDuration;
  });

  const [remaining, setRemaining] = useState(() => {
    const saved = loadTimerState();
    return saved ? saved.remaining : initialDuration;
  });

  const [isRunning, setIsRunning] = useState(false);
  const startTimeRef = useRef(null);
  const remainingAtStartRef = useRef(null);
  const rafRef = useRef(null);
  const tickRef = useRef(null);

  const isOvertime = remaining < 0;
  const progress = duration > 0 ? Math.max(0, remaining / duration) : 0;

  const tick = useCallback(() => {
    if (!startTimeRef.current) return;

    const elapsed = (Date.now() - startTimeRef.current) / 1000;
    const newRemaining = remainingAtStartRef.current - elapsed;

    setRemaining(newRemaining);

    const state = {
      duration,
      remaining: newRemaining,
      isRunning: true,
      lastUpdate: Date.now(),
    };
    saveTimerState(state);
    broadcastMessage('TIMER_UPDATE', state);

    rafRef.current = requestAnimationFrame(tickRef.current);
  }, [duration]);

  useEffect(() => { tickRef.current = tick; }, [tick]);

  const start = useCallback(() => {
    if (isRunning) return;
    startTimeRef.current = Date.now();
    remainingAtStartRef.current = remaining;
    setIsRunning(true);
    rafRef.current = requestAnimationFrame(tickRef.current || tick);
  }, [isRunning, remaining, tick]);

  const pause = useCallback(() => {
    if (!isRunning) return;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const actualRemaining = startTimeRef.current
      ? remainingAtStartRef.current - (Date.now() - startTimeRef.current) / 1000
      : remaining;

    startTimeRef.current = null;
    setIsRunning(false);
    setRemaining(actualRemaining);

    const state = {
      duration,
      remaining: actualRemaining,
      isRunning: false,
      lastUpdate: Date.now(),
    };
    saveTimerState(state);
    broadcastMessage('TIMER_UPDATE', state);
  }, [isRunning, duration, remaining]);

  const toggleStartPause = useCallback(() => {
    if (isRunning) {
      pause();
    } else {
      start();
    }
  }, [isRunning, start, pause]);

  const reset = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    startTimeRef.current = null;
    setIsRunning(false);
    setRemaining(duration);

    const state = {
      duration,
      remaining: duration,
      isRunning: false,
      lastUpdate: Date.now(),
    };
    saveTimerState(state);
    broadcastMessage('TIMER_UPDATE', state);
  }, [duration]);

  const setNewDuration = useCallback((newDuration) => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    startTimeRef.current = null;
    setIsRunning(false);
    setDuration(newDuration);
    setRemaining(newDuration);

    const state = {
      duration: newDuration,
      remaining: newDuration,
      isRunning: false,
      lastUpdate: Date.now(),
    };
    saveTimerState(state);
    broadcastMessage('TIMER_UPDATE', state);
  }, []);

  const addTime = useCallback((seconds) => {
    const wasRunning = isRunning;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const actualRemaining = startTimeRef.current
      ? remainingAtStartRef.current - (Date.now() - startTimeRef.current) / 1000
      : remaining;

    const newRemaining = actualRemaining + seconds;
    const newDuration = duration + seconds;
    setRemaining(newRemaining);
    setDuration(newDuration > 0 ? newDuration : duration);

    if (wasRunning) {
      startTimeRef.current = Date.now();
      remainingAtStartRef.current = newRemaining;
      rafRef.current = requestAnimationFrame(tickRef.current || tick);
    }

    const state = {
      duration: newDuration > 0 ? newDuration : duration,
      remaining: newRemaining,
      isRunning: wasRunning,
      lastUpdate: Date.now(),
    };
    saveTimerState(state);
    broadcastMessage('TIMER_UPDATE', state);
  }, [isRunning, remaining, duration, tick]);

  const syncFromBroadcast = useCallback((state) => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    setDuration(state.duration);
    setRemaining(state.remaining);
    setIsRunning(state.isRunning);

    if (state.isRunning) {
      const elapsed = (Date.now() - state.lastUpdate) / 1000;
      const adjustedRemaining = state.remaining - elapsed;
      setRemaining(adjustedRemaining);
      startTimeRef.current = Date.now();
      remainingAtStartRef.current = adjustedRemaining;
      rafRef.current = requestAnimationFrame(tickRef.current || tick);
    } else {
      startTimeRef.current = null;
    }
  }, [tick]);

  useEffect(() => {
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return {
    duration,
    remaining,
    isRunning,
    isOvertime,
    progress,
    start,
    pause,
    toggleStartPause,
    reset,
    setNewDuration,
    addTime,
    syncFromBroadcast,
  };
}
