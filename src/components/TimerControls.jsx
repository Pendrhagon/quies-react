import "../styles/TimerControls.css";

function TimerControls({
  isRunning,
  isFinished,
  isPaused,
  onStart,
  onPause,
  onReset,
}) {
  let buttonLabel = "Inizia";

  if (isRunning) {
    buttonLabel = "Pausa";
  } else if (isPaused) {
    buttonLabel = "Riprendi";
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
          Ripristina
        </button>
      )}
    </div>
  );
}

export default TimerControls;
