import MeditationTimer from "../components/MeditationTimer";
import TimerControls from "../components/TimerControls";
import CustomDurationDialog from "../components/CustomDurationDialog";
import useTimer from "../hooks/useTimer";
import useForestAudio from "../hooks/useForestAudio";
import "../styles/ForestAudio.css";

function MeditationPage() {
  const {
    duration,
    remainingSeconds,
    isRunning,
    isFinished,
    isPaused,
    startTimer,
    pauseTimer,
    resetTimer,
    changeDuration,
  } = useTimer(600);

  const isReady = !isRunning && !isPaused && !isFinished;
  const { audioRef, enabled, error, play, toggle, reportError } = useForestAudio({
    isRunning,
    isPaused,
  });

  function startMeditation() {
    startTimer();
    if (enabled) play();
  }

  return (
    <main>
      <h1>QUIES</h1>
      <p>La natura umbra incontra la meditazione.</p>

      <MeditationTimer remainingSeconds={remainingSeconds} />

      {isReady && (
        <CustomDurationDialog
          duration={duration}
          onChangeDuration={changeDuration}
        />
      )}

      <TimerControls
        isRunning={isRunning}
        isFinished={isFinished}
        isPaused={isPaused}
        onStart={startMeditation}
        onPause={pauseTimer}
        onReset={resetTimer}
      />

      <div className="forest-audio">
        <audio
          ref={audioRef}
          src={import.meta.env.BASE_URL + "audio/forest-birds.mp3"}
          preload="none"
          loop
          onError={reportError}
        />
        <button
          type="button"
          aria-pressed={enabled}
          onClick={toggle}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 9h4l5-4v14l-5-4H3Z" />
            <path d={enabled
              ? "M16 8q4 4 0 8M19 5q7 7 0 14"
              : "M16 10l5 5m0-5-5 5"} />
          </svg>
          Cinguettio
          <span aria-hidden="true">{enabled ? "Sì" : "No"}</span>
        </button>
        <div role="status">{error && "Audio non disponibile. Riprova."}</div>
      </div>

      <output>{isFinished ? "Meditazione completata" : ""}</output>
    </main>
  );
}

export default MeditationPage;
