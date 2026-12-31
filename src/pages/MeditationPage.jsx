import MeditationTimer from "../components/MeditationTimer";
import TimerControls from "../components/TimerControls";
import CustomDurationDialog from "../components/CustomDurationDialog";
import useTimer from "../hooks/useTimer";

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
        onStart={startTimer}
        onPause={pauseTimer}
        onReset={resetTimer}
      />

      <output>{isFinished ? "Meditazione completata" : ""}</output>
    </main>
  );
}

export default MeditationPage;
