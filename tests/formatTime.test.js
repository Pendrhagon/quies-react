import { expect, it } from "vitest";
import { formatTime } from "../src/utils/formatTime";

it.each([
  [0, "00:00"],
  [9, "00:09"],
  [60, "01:00"],
  [605, "10:05"],
  [3600, "60:00"],
  [10800, "180:00"],
])("formats %i seconds as %s", (seconds, expected) => {
  expect(formatTime(seconds)).toBe(expected);
});
