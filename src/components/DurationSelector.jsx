import CustomDurationDialog from "./CustomDurationDialog";
import "../styles/DurationSelector.css";

const PRESET_DURATIONS = [5, 10, 15, 20];

function DurationSelector({ duration, onChangeDuration }) {
  return (
    <fieldset className="duration-selector">
      <legend>Durata della meditazione</legend>

      <div className="duration-options">
        {PRESET_DURATIONS.map((minutes) => (
          <button
            key={minutes}
            type="button"
            className="duration-button"
            aria-pressed={duration === minutes * 60}
            onClick={() => onChangeDuration(minutes * 60)}
          >
            {minutes} min
          </button>
        ))}
      </div>

      <CustomDurationDialog
        duration={duration}
        onChangeDuration={onChangeDuration}
      />
    </fieldset>
  );
}

export default DurationSelector;
