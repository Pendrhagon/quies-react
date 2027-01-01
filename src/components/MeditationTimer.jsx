import { useLanguage } from "../language";
import { formatTime } from "../utils/formatTime";
import "../styles/MeditationTimer.css";

function MeditationTimer({ remainingSeconds }) {
  const { text } = useLanguage();

  return (
    <div className="meditation-timer" role="timer" aria-label={text.remaining}>
      {formatTime(remainingSeconds)}
    </div>
  );
}

export default MeditationTimer;
