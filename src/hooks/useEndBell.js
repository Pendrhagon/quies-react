import { useEffect, useRef, useState } from "react";

const bellUrl = import.meta.env.BASE_URL + "audio/meditation-bell.wav";

async function loadBell(context) {
  const response = await fetch(bellUrl);
  if (!response.ok) throw new Error("Campana non disponibile");
  return context.decodeAudioData(await response.arrayBuffer());
}

function useEndBell(isFinished) {
  const contextRef = useRef(null);
  const bufferRef = useRef(null);

  const [bellError, setBellError] = useState(false);
  const attempt = useRef(0);

  // Unlock audio on the user's tap, even if forest sounds are disabled.
  function prepareBell() {
    const id = ++attempt.current;
    setBellError(false);
    function reportFailure() {
      if (id === attempt.current) setBellError(true);
    }
    try {
      const context = (contextRef.current ??= new AudioContext());
      if (context.state !== "running") {
        context.resume().catch((error) => {
          console.warn("Audio sospeso", error);
          reportFailure();
        });
      }
      bufferRef.current ??= loadBell(context).catch((error) => {
        console.warn("Campana non disponibile", error);
        bufferRef.current = null;
        return null;
      });
      bufferRef.current.then((audio) => {
        if (!audio) reportFailure();
      });
    } catch (error) {
      reportFailure();
      console.warn("Audio non disponibile", error);
    }
  }

  useEffect(() => {
    const context = contextRef.current;
    const buffer = bufferRef.current;
    if (!isFinished || !context || !buffer) return;

    let cancelled = false;
    const sources = [];
    buffer.then((audio) => {
      if (cancelled || !audio) return;
      const start = context.currentTime + 0.15;
      for (const delay of [0, 2, 4]) {
        const source = context.createBufferSource();
        source.buffer = audio;
        source.connect(context.destination);
        source.start(start + delay);
        sources.push(source);
      }
    });

    return () => {
      cancelled = true;
      sources.forEach((source) => source.stop());
    };
  }, [isFinished]);

  useEffect(() => () => {
    contextRef.current?.close();
    contextRef.current = null;
    bufferRef.current = null;
  }, []);

  return { prepareBell, bellError };
}

export default useEndBell;
