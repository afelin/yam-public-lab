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

test("rejects empty input and missing numbers or units", () => {
  for (const text of ["", "h", "m", "s", "hms", "1", "123", "1h30", "1hm", "1hms", "1h2m3"]) {
    assert.throws(() => parseDuration(text), RangeError, JSON.stringify(text));
  }
});

test("rejects repeated units and units out of order", () => {
  for (const text of ["1h2h", "1m2m", "1s2s", "1m2h", "1s2h", "1s2m", "1h2s3m", "1m2h3s", "1h2m3h", "0s0s", "0s0h"]) {
    assert.throws(() => parseDuration(text), RangeError, text);
  }
});

test("rejects signs fractions and alternative numeric notation", () => {
  for (const text of ["-1h", "+1m", "1h-2m", "1h+2s", "1.5h", "1h2.5m", "1.0s", ".5s", "1e2s", "0x10s", "1_000s", "NaNs", "Infinitys"]) {
    assert.throws(() => parseDuration(text), RangeError, text);
  }
});

test("rejects whitespace separators and surrounding text", () => {
  for (const text of [" ", " 1h", "1h ", "1 h", "1h 2m", "1h\t2m", "1h\n2s", "1s\n", "1s\r\n", "\t1s", "1h,2m", "1h:2m", "1:30", "about1h", "1hxyz", "x1s", "1s\0"]) {
    assert.throws(() => parseDuration(text), RangeError, JSON.stringify(text));
  }
});

test("rejects unsupported units and letter case", () => {
  for (const text of ["1d", "1ms", "1H", "1M", "1S", "1hour", "2min", "3sec", "1h2M", "1h2m3S"]) {
    assert.throws(() => parseDuration(text), RangeError, text);
  }
});

test("rejects non-string inputs with RangeError", () => {
  for (const value of [undefined, null, 0, 60, NaN, true, false, 1n, Symbol("1s"), [], ["1s"], {}, new String("1s"), { toString: () => "1s" }, () => "1s"]) {
    assert.throws(() => parseDuration(value), RangeError);
  }
});
