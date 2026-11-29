import { useState, useEffect } from 'react';

export function usePomodoro(focusMin = 25, breakMin = 5) {
  const [secondsLeft, setSecondsLeft] = useState(focusMin * 60);
  const [running, setRunning] = useState(false);
  const [mode, setMode] = useState('focus');

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          const next = mode === 'focus' ? 'break' : 'focus';
          setMode(next);
          return (next === 'focus' ? focusMin : breakMin) * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, mode, focusMin, breakMin]);

  return {
    secondsLeft,
    running,
    mode,
    toggle: () => setRunning((r) => !r),
    reset: () => { setRunning(false); setMode('focus'); setSecondsLeft(focusMin * 60); },
  };
}
