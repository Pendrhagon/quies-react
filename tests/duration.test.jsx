import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import App from "../src/App";

async function openDuration() {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole("button", { name: "Scegli il tuo tempo" }));
  const input = screen.getByRole("textbox", { name: "Durata in minuti" });
  expect(input).toHaveFocus();
  expect(input.selectionStart).toBe(0);
  expect(input.selectionEnd).toBe(input.value.length);
  await user.clear(input);
  return { user, input };
}

it.each(["1", "180"])("accepts a duration of %s minutes", async (value) => {
  const { user, input } = await openDuration();
  await user.type(input, value);
  await user.keyboard("{Enter}");
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(screen.getByRole("timer")).toHaveTextContent(value.padStart(2, "0") + ":00");
});

it.each(["", "0", "181", "-1", "1.5", "abc"])("rejects invalid input '%s'", async (value) => {
  const { user, input } = await openDuration();
  if (value) await user.type(input, value);
  await user.click(screen.getByRole("button", { name: "Applica" }));
  expect(screen.getByRole("alert")).toHaveTextContent(/Inserisci/);
  expect(input).toHaveFocus();
  expect(input).toHaveAttribute("aria-invalid", "true");
  expect(screen.getByRole("timer")).toHaveTextContent("10:00");
});

it("respects stepper limits and discards changes on cancel", async () => {
  const { user, input } = await openDuration();
  await user.type(input, "1");
  expect(screen.getByRole("button", { name: /Diminuisci/ })).toBeDisabled();
  await user.keyboard("{ArrowDown}");
  expect(input).toHaveValue("1");
  await user.clear(input);
  await user.type(input, "180");
  expect(screen.getByRole("button", { name: /Aumenta/ })).toBeDisabled();
  await user.keyboard("{ArrowUp}");
  expect(input).toHaveValue("180");
  await user.click(screen.getByRole("button", { name: "Annulla" }));
  expect(screen.getByRole("timer")).toHaveTextContent("10:00");
});

it("uses the saved duration for invalid stepper input", async () => {
  const { user, input } = await openDuration();
  await user.type(input, "1e2");
  await user.keyboard("{ArrowUp}");
  expect(input).toHaveValue("11");
  await user.click(screen.getByRole("button", { name: /Diminuisci/ }));
  expect(input).toHaveValue("10");
  await user.click(screen.getByRole("button", { name: /Aumenta/ }));
  expect(input).toHaveValue("11");
});
