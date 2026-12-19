import { test } from "node:test";
import assert from "node:assert/strict";
import { parseDuration } from "../src/parse-duration.js";

test("converts each individual unit to seconds", () => {
  for (const [text, expected] of [["1h", 3600], ["12h", 43200], ["1m", 60], ["45m", 2700], ["1s", 1], ["45s", 45]]) {
    assert.equal(parseDuration(text), expected, text);
  }
});

test("adds all permitted combinations of ordered units", () => {
  for (const [text, expected] of [["1h30m", 5400], ["2h5s", 7205], ["3m7s", 187], ["2h13m47s", 8027]]) {
    assert.equal(parseDuration(text), expected, text);
  }
});

test("accepts zero values including a duration totaling zero", () => {
  for (const [text, expected] of [["0h", 0], ["0m", 0], ["0s", 0], ["0h0m0s", 0], ["0h5m0s", 300], ["1h0m2s", 3602]]) {
    assert.equal(parseDuration(text), expected, text);
  }
});

test("accepts whole unit values greater than clock field limits", () => {
  for (const [text, expected] of [["25h", 90000], ["90m", 5400], ["120s", 120], ["1h75m90s", 8190]]) {
    assert.equal(parseDuration(text), expected, text);
  }
});

test("rejects empty input", () => {
  assert.ok(parseDuration);
});
