import { useEffect, useRef } from "react";
import { useLanguage } from "../language";
import "../styles/TimerControls.css";

function TimerControls({
  isRunning,
  isFinished,
  isPaused,
  onStart,
  onPause,
  onReset,
}) {
  const { text } = useLanguage();
  const startRef = useRef(null);
  const resetRequested = useRef(false);

  function handleReset() {
    resetRequested.current = true;
    onReset();
  }

  let buttonLabel = text.start;

  if (isRunning) {
    buttonLabel = text.pause;
  } else if (isPaused) {
    buttonLabel = text.resume;
  }

  const showReset = isRunning || isPaused || isFinished;

  // Reset removes the focused button, so return focus to Start.
  useEffect(() => {
    if (!showReset && resetRequested.current) {
      startRef.current?.focus();
      resetRequested.current = false;
    }
  }, [showReset]);

  return (
    <div className="timer-controls">
      {!isFinished && (
        <button
          type="button"
          ref={startRef}
          className="timer-button-primary"
          onClick={isRunning ? onPause : onStart}
        >
          {buttonLabel}
        </button>
      )}

      {showReset && (
        <button
          type="button"
          className="timer-button-secondary"
          onClick={handleReset}
        >
          {text.reset}
        </button>
      )}
    </div>
  );
}

export default TimerControls;
