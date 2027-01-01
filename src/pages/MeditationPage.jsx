import { useLanguage } from "../language";
import MeditationTimer from "../components/MeditationTimer";
import TimerControls from "../components/TimerControls";
import CustomDurationDialog from "../components/CustomDurationDialog";
import useTimer from "../hooks/useTimer";
import useForestAudio from "../hooks/useForestAudio";
import useEndBell from "../hooks/useEndBell";
import "../styles/ForestAudio.css";

function MeditationPage() {
  const { language, text } = useLanguage();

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
  } = useTimer();

  const isReady = !isRunning && !isPaused && !isFinished;
  const { audioRef, enabled, error, play, toggle, reportError } = useForestAudio({
    isRunning,
    isPaused,
  });

  const { prepareBell, bellError } = useEndBell(isFinished);

  function startMeditation() {
    startTimer();
    prepareBell();
    if (enabled) play();
  }

  return (
    <main>
      <h1>QUIES</h1>
      <p>{text.intro}</p>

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
        >
          <track
            kind="captions"
            key={language}
            src={import.meta.env.BASE_URL + `audio/forest-birds.${language}.vtt`}
            srcLang={language}
            label={language === "it" ? "Italiano" : "English"}
            default
          />
        </audio>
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
          {text.birds}
          <span aria-hidden="true">{enabled ? text.yes : text.no}</span>
        </button>
        <output>{error && text.audioError}</output>
        <output>{!isReady && !isFinished && bellError && text.bellError}</output>
      </div>

      <output>{isFinished ? text.complete : ""}</output>
    </main>
  );
}

export default MeditationPage;
