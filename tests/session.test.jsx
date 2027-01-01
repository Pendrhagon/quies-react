import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";
import App from "../src/App";

const click = (name) => fireEvent.click(screen.getByRole("button", { name }));
const timer = () => screen.getByRole("timer");

async function advance(seconds) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(seconds * 1000);
  });
}

// Observe Web Audio scheduling without fetching or playing a sound.
const ring = vi.fn();
class TestAudioContext {
  state = "running";
  currentTime = 0;
  destination = {};
  close = vi.fn();
  decodeAudioData = vi.fn().mockResolvedValue({});
  createBufferSource() {
    return { connect: vi.fn(), start: ring, stop: vi.fn() };
  }
}

beforeEach(() => {
  vi.useFakeTimers();
  ring.mockClear();
  vi.stubGlobal("AudioContext", TestAudioContext);
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
    ok: true,
    arrayBuffer: async () => new ArrayBuffer(8),
  }));
  render(<App />);
});

it("starts at ten minutes with birdsong off and no reset button", () => {
  expect(timer()).toHaveTextContent("10:00");
  expect(screen.getByRole("button", { name: "Cinguettio" })).toHaveAttribute("aria-pressed", "false");
  expect(screen.queryByRole("button", { name: "Ripristina" })).toBeNull();
});

it("pauses, resumes and resets without ringing", async () => {
  click("Inizia");
  await advance(12);
  click("Pausa");
  await advance(600);
  expect(timer()).toHaveTextContent("09:48");
  click("Riprendi");
  await advance(3);
  expect(timer()).toHaveTextContent("09:45");
  click("Ripristina");
  expect(screen.getByRole("button", { name: "Inizia" })).toHaveFocus();
  await advance(600);
  expect(timer()).toHaveTextContent("10:00");
  expect(ring).not.toHaveBeenCalled();
});

it("preserves time and playback when switching language", async () => {
  click("Cinguettio");
  click("Inizia");
  await advance(5);
  const audio = document.querySelector("audio");
  audio.pause.mockClear();
  click(/English/);
  expect(document.documentElement.lang).toBe("en");
  expect(timer()).toHaveAccessibleName("Time remaining");
  expect(audio.querySelector("track")).toHaveAttribute("srclang", "en");
  expect(audio.pause).not.toHaveBeenCalled();
  expect(audio.play).toHaveBeenCalledTimes(1);
  await advance(2);
  expect(timer()).toHaveTextContent("09:53");
  click("Pause");
  expect(audio.pause).toHaveBeenCalled();
  click(/Italiano/);
  expect(document.documentElement.lang).toBe("it");
  click("Riprendi");
  expect(audio.play).toHaveBeenCalledTimes(2);
  audio.pause.mockClear();
  click("Cinguettio");
  expect(audio.pause).toHaveBeenCalled();
});

it.each([true, false])("rings three times only at completion (birdsong: %s)", async (birds) => {
  if (birds) click("Cinguettio");
  click("Inizia");
  await advance(599);
  expect(timer()).toHaveTextContent("00:01");
  expect(ring).not.toHaveBeenCalled();
  await advance(1);
  expect(timer()).toHaveTextContent("00:00");
  expect(screen.getByText("Meditazione completata")).toBeVisible();
  expect(ring.mock.calls).toEqual([[0.15], [2.15], [4.15]]);
  click(/English/);
  await advance(6);
  expect(screen.getByText("Meditation complete")).toBeVisible();
  expect(ring).toHaveBeenCalledTimes(3);
  click("Reset");
  expect(screen.getByRole("button", { name: "Start" })).toHaveFocus();
  expect(timer()).toHaveTextContent("10:00");
});

it("moves focus from Pause to Reset when time runs out", async () => {
  click("Inizia");
  screen.getByRole("button", { name: "Pausa" }).focus();
  await advance(600);
  expect(screen.getByRole("button", { name: "Ripristina" })).toHaveFocus();
});

it("leaves focus on the language selector when time runs out", async () => {
  click("Inizia");
  screen.getByRole("button", { name: "Pausa" }).focus();
  const language = screen.getByRole("button", { name: /English/ });
  language.focus();
  await advance(600);
  expect(language).toHaveFocus();
});

it("allows retry after playback rejection without stopping the timer", async () => {
  const audio = document.querySelector("audio");
  audio.play.mockRejectedValueOnce(new Error("Playback unavailable"));
  click("Inizia");
  click("Cinguettio");
  await advance(1);
  expect(screen.getByText("Audio non disponibile. Riprova.")).toBeVisible();
  expect(timer()).toHaveTextContent("09:59");
  click("Cinguettio");
  expect(audio.play).toHaveBeenCalledTimes(2);
  expect(screen.queryByText(/Audio non disponibile/)).toBeNull();
  audio.currentTime = 5;
  click("Ripristina");
  expect(audio.currentTime).toBe(0);
});

it("ignores an interrupted audio request when pausing", async () => {
  const audio = document.querySelector("audio");
  audio.play.mockRejectedValueOnce(new DOMException("Paused", "AbortError"));
  click("Cinguettio");
  click("Inizia");
  click("Pausa");
  await advance(1);
  expect(screen.queryByText(/Audio non disponibile/)).toBeNull();
  expect(screen.getByRole("button", { name: "Cinguettio" })).toHaveAttribute("aria-pressed", "true");
});

it("finishes visibly and retries next session when the bell file is missing", async () => {
  const warning = vi.spyOn(console, "warn").mockImplementation(() => {});
  fetch.mockResolvedValueOnce({ ok: false });
  click("Inizia");
  await advance(2);
  expect(screen.getByText(/Campana finale non disponibile/)).toBeVisible();
  expect(timer()).toHaveTextContent("09:58");
  click(/English/);
  expect(screen.getByText(/End bell unavailable/)).toBeVisible();
  click(/Italian/);
  await advance(598);
  expect(screen.queryByText(/Campana finale non disponibile/)).toBeNull();
  expect(warning).toHaveBeenCalled();
  expect(screen.getByText("Meditazione completata")).toBeVisible();
  expect(ring).not.toHaveBeenCalled();
  click("Ripristina");
  click("Inizia");
  await advance(600);
  expect(ring).toHaveBeenCalledTimes(3);
});

it("does not play a late bell after reset", async () => {
  const pending = Promise.withResolvers();
  fetch.mockReturnValueOnce(pending.promise);
  click("Inizia");
  await advance(600);
  click("Ripristina");
  pending.resolve({ ok: true, arrayBuffer: async () => new ArrayBuffer(8) });
  await advance(1);
  expect(ring).not.toHaveBeenCalled();
});
