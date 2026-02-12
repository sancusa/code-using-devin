import { useEffect } from 'react';

export function useKeyboardShortcuts(handlers) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      switch (e.code) {
        case 'Space':
          e.preventDefault();
          handlers.onToggle?.();
          break;
        case 'KeyR':
          e.preventDefault();
          handlers.onReset?.();
          break;
        case 'KeyF':
          e.preventDefault();
          handlers.onFullscreen?.();
          break;
        case 'ArrowUp':
          e.preventDefault();
          handlers.onAddMinute?.();
          break;
        case 'ArrowDown':
          e.preventDefault();
          handlers.onSubtractMinute?.();
          break;
        case 'Escape':
          e.preventDefault();
          handlers.onEscape?.();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlers]);
}
