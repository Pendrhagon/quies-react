import { useRef, useState } from "react";
import "../styles/CustomDurationDialog.css";

const MIN_DURATION = 1;
const MAX_DURATION = 180;

function CustomDurationDialog({ duration, onChangeDuration }) {
  const dialogRef = useRef(null);
  const inputRef = useRef(null);

  const [customMinutes, setCustomMinutes] = useState("");
  const [error, setError] = useState("");

  function openDialog() {
    setCustomMinutes(String(duration / 60));
    setError("");

    dialogRef.current.showModal();
  }

  function closeDialog() {
    dialogRef.current.close();
  }

  function handleInputChange(event) {
    setCustomMinutes(event.target.value);
    setError("");
  }

  function adjustMinutes(amount) {
    const currentValue = Number(customMinutes);

    const validValue =
      customMinutes.trim() !== "" &&
      Number.isInteger(currentValue) &&
      currentValue >= MIN_DURATION &&
      currentValue <= MAX_DURATION;

    const baseValue = validValue ? currentValue : duration / 60;

    const newValue = Math.min(
      MAX_DURATION,
      Math.max(MIN_DURATION, baseValue + amount),
    );

    setCustomMinutes(String(newValue));
    setError("");
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      adjustMinutes(1);
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      adjustMinutes(-1);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const minutes = Number(customMinutes);

    if (customMinutes.trim() === "") {
      setError("Inserisci la durata della meditazione.");
      inputRef.current.focus();
      return;
    }

    if (
      !/^\d+$/.test(customMinutes) ||
      !Number.isInteger(minutes) ||
      minutes < MIN_DURATION ||
      minutes > MAX_DURATION
    ) {
      setError("Inserisci un numero intero da 1 a 180.");
      inputRef.current.focus();
      return;
    }

    onChangeDuration(minutes * 60);
    closeDialog();
  }

  return (
    <>
      <button
        type="button"
        className="custom-duration-button"
        onClick={openDialog}
        aria-haspopup="dialog"
      >
        Scegli il tuo tempo
      </button>

      <dialog
        ref={dialogRef}
        className="duration-dialog"
        aria-labelledby="duration-dialog-title"
      >
        <form
          className="duration-dialog-form"
          onSubmit={handleSubmit}
          noValidate
        >
          <h2 id="duration-dialog-title">Personalizza durata</h2>

          <label htmlFor="custom-minutes">Durata in minuti</label>

          <div className="duration-stepper">
            <button
              type="button"
              className="stepper-button"
              aria-label="Diminuisci di un minuto"
              onClick={() => adjustMinutes(-1)}
              disabled={Number(customMinutes) === MIN_DURATION}
            >
              −
            </button>

            <input
              ref={inputRef}
              id="custom-minutes"
              className="duration-input"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              required
              value={customMinutes}
              onChange={handleInputChange}
              onFocus={(event) => event.target.select()}
              onKeyDown={handleKeyDown}
              aria-invalid={Boolean(error)}
              aria-describedby="duration-hint duration-error"
            />

            <button
              type="button"
              className="stepper-button"
              aria-label="Aumenta di un minuto"
              onClick={() => adjustMinutes(1)}
              disabled={Number(customMinutes) === MAX_DURATION}
            >
              +
            </button>
          </div>

          <p id="duration-hint" className="duration-hint">
            Da 1 a 180 minuti
          </p>

          <p id="duration-error" className="duration-error" role="alert">
            {error}
          </p>

          <div className="dialog-actions">
            <button type="submit" className="dialog-confirm">
              Applica
            </button>

            <button
              type="button"
              className="dialog-cancel"
              onClick={closeDialog}
            >
              Annulla
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}

export default CustomDurationDialog;
