import { test } from "node:test";
import assert from "node:assert/strict";
import { slugify } from "../src/slugify.js";

test("slugify converts uppercase ASCII letters to lowercase", () => {
  assert.equal(slugify("AbCXYZ"), "abcxyz");
});

test("slugify preserves lowercase letters and digits", () => {
  assert.equal(slugify("abcdefghijklmnopqrstuvwxyz0123456789"), "abcdefghijklmnopqrstuvwxyz0123456789");
});

test("slugify replaces each mixed separator run with one hyphen", () => {
  assert.equal(slugify("Alpha _./--!? Beta\t\nGamma"), "alpha-beta-gamma");
});

test("slugify removes separator runs from both ends", () => {
  assert.equal(slugify(" --_Hello, World!_/ "), "hello-world");
});

test("slugify retains zero and separates digit groups", () => {
  assert.equal(slugify("0 / 123 + 456 / 0"), "0-123-456-0");
});

test("slugify treats non-ASCII letters and digits as separators", () => {
  assert.equal(slugify("AéB中C١D"), "a-b-c-d");
});

test("slugify replaces emoji and control characters with separators", () => {
  assert.equal(slugify("a😀b\u0000c\rd"), "a-b-c-d");
});

test("slugify returns an empty string for empty input", () => {
  assert.equal(slugify(""), "");
});

test("slugify returns an empty string for all-symbol input", () => {
  assert.equal(slugify(" !@#$%^&*()_+-=[]{};:'\",.<>/?\\|😀"), "");
});

test("slugify returns an empty string for whitespace-only input", () => {
  assert.equal(slugify(" \t\n\r "), "");
});

test("slugify preserves an already valid slug", () => {
  assert.equal(slugify("hello-world-2026"), "hello-world-2026");
});
