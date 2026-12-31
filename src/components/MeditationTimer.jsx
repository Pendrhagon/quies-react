import { formatTime } from "../utils/formatTime";
import "../styles/MeditationTimer.css";

function MeditationTimer({ remainingSeconds }) {
  return (
    <div className="meditation-timer" role="timer" aria-label="Tempo rimanente">
      {formatTime(remainingSeconds)}
    </div>
  );
}

export default MeditationTimer;
