import { useState, useEffect } from "react";

function useTimer(initialSeconds = 600) {
  const [duration, setDuration] = useState(initialSeconds);
  const [remainingMs, setRemainingMs] = useState(initialSeconds * 1000);
  const [endTime, setEndTime] = useState(null);

  // Derived state
  const isRunning = endTime !== null;
  const isFinished = remainingMs === 0;
  const isPaused = !isRunning && !isFinished && remainingMs < duration * 1000;

  const remainingSeconds = Math.ceil(remainingMs / 1000);

  // Countdown management
  useEffect(() => {
    if (endTime === null) return;

    const intervalId = setInterval(() => {
      const timeLeft = Math.max(0, endTime - Date.now());

      setRemainingMs(timeLeft);

      if (timeLeft === 0) {
        clearInterval(intervalId);
        setEndTime(null);
      }
    }, 250);

    return () => clearInterval(intervalId);
  }, [endTime]);

  // Start or resume the timer
  function startTimer() {
    if (isRunning || isFinished) return;

    setEndTime(Date.now() + remainingMs);
  }

  // Pause the timer
  function pauseTimer() {
    if (!isRunning) return;

    setRemainingMs(Math.max(0, endTime - Date.now()));
    setEndTime(null);
  }

  // Reset the timer
  function resetTimer() {
    setEndTime(null);
    setRemainingMs(duration * 1000);
  }

  // Change meditation duration
  function changeDuration(seconds) {
    if (isRunning || !Number.isInteger(seconds) || seconds <= 0) {
      return;
    }

    setDuration(seconds);
    setRemainingMs(seconds * 1000);
  }

  return {
    duration,
    remainingSeconds,
    isRunning,
    isFinished,
    isPaused,
    startTimer,
    pauseTimer,
    resetTimer,
    changeDuration,
  };
}

export default useTimer;
