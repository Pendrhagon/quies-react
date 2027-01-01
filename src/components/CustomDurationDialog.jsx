import { flushSync } from "react-dom";
import { useLanguage } from "../language";
import { useRef, useState } from "react";
import "../styles/CustomDurationDialog.css";

const MIN_DURATION = 1;
const MAX_DURATION = 180;

function parseMinutes(value) {
  if (!/^\d+$/.test(value)) return null;
  const minutes = Number(value);
  return minutes >= MIN_DURATION && minutes <= MAX_DURATION ? minutes : null;
}

function CustomDurationDialog({ duration, onChangeDuration }) {
  const { text } = useLanguage();

  const dialogRef = useRef(null);
  const inputRef = useRef(null);

  const [customMinutes, setCustomMinutes] = useState("");
  const [error, setError] = useState("");
  const minutes = parseMinutes(customMinutes);

  function openDialog() {
    // Render the saved minutes before focus selects the input text.
    flushSync(() => {
      setCustomMinutes(String(duration / 60));
      setError("");
    });

    dialogRef.current.showModal();
    inputRef.current.focus();
  }

  function closeDialog() {
    dialogRef.current.close();
  }

  function handleInputChange(event) {
    setCustomMinutes(event.target.value);
    setError("");
  }

  function adjustMinutes(amount) {
    const baseValue = minutes ?? duration / 60;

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

    if (minutes === null) {
      setError(customMinutes.trim() ? text.invalid : text.empty);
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
        {text.choose}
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
          <h2 id="duration-dialog-title">{text.title}</h2>

          <label htmlFor="custom-minutes">{text.minutes}</label>

          <div className="duration-stepper">
            <button
              type="button"
              className="stepper-button"
              aria-label={text.less}
              onClick={() => adjustMinutes(-1)}
              disabled={minutes === MIN_DURATION}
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
              aria-label={text.more}
              onClick={() => adjustMinutes(1)}
              disabled={minutes === MAX_DURATION}
            >
              +
            </button>
          </div>

          <p id="duration-hint" className="duration-hint">
            {text.hint}
          </p>

          <p id="duration-error" className="duration-error" role="alert">
            {error}
          </p>

          <div className="dialog-actions">
            <button type="submit" className="dialog-confirm">
              {text.apply}
            </button>

            <button
              type="button"
              className="dialog-cancel"
              onClick={closeDialog}
            >
              {text.cancel}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}

export default CustomDurationDialog;
