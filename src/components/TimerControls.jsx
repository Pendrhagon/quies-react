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

  let buttonLabel = text.start;

  if (isRunning) {
    buttonLabel = text.pause;
  } else if (isPaused) {
    buttonLabel = text.resume;
  }

  const showReset = isRunning || isPaused || isFinished;

  return (
    <div className="timer-controls">
      {!isFinished && (
        <button
          type="button"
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
          onClick={onReset}
        >
          {text.reset}
        </button>
      )}
    </div>
  );
}

export default TimerControls;
