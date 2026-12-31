import { useEffect, useRef, useState } from "react";

function useForestAudio({ isRunning, isPaused }) {
  const audioRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [error, setError] = useState(false);

  function reportError() {
    setEnabled(false);
    setError(true);
  }

  // Start playback directly from a tap, including on mobile browsers.
  function play() {
    const audio = audioRef.current;
    if (audio.error) audio.load();
    audio.play().catch((reason) => {
      // Pausing while the file is loading cancels the pending play request.
      if (reason.name !== "AbortError" && audio === audioRef.current) {
        reportError();
      }
    });
  }

  function toggle() {
    setError(false);
    setEnabled(!enabled);
    if (!enabled && isRunning) play();
  }

  useEffect(() => {
    const audio = audioRef.current;
    if (!isRunning || !enabled) audio.pause();
    if (!isRunning && !isPaused && audio.currentTime > 0) {
      audio.currentTime = 0;
    }
  }, [enabled, isRunning, isPaused]);

  useEffect(() => {
    const audio = audioRef.current;
    return () => audio.pause();
  }, []);

  return { audioRef, enabled, error, play, toggle, reportError };
}

export default useForestAudio;
