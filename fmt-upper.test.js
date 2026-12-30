import { test } from "node:test";
import assert from "node:assert/strict";
import { toUpperTrim } from "./fmt-upper.js";
import { toUpperTrim as toUpperTrimFromBarrel } from "./formatters.js";

test("toUpperTrim trims surrounding whitespace", () => {
  assert.equal(toUpperTrim("  hello  "), "HELLO");
  assert.equal(toUpperTrim("\t\nhello world\r\n"), "HELLO WORLD");
});

test("toUpperTrim upper-cases input", () => {
  assert.equal(toUpperTrim("hello"), "HELLO");
  assert.equal(toUpperTrim("MixedCase"), "MIXEDCASE");
});

test("toUpperTrim handles empty, whitespace-only, and non-string input", () => {
  assert.equal(toUpperTrim(""), "");
  assert.equal(toUpperTrim("   \t\n "), "");
  assert.equal(toUpperTrim(42), "42");
  assert.equal(toUpperTrim(null), "NULL");
  assert.equal(toUpperTrim(undefined), "UNDEFINED");
});

test("formatters.js re-exports toUpperTrim", () => {
  assert.equal(toUpperTrimFromBarrel("  hi  "), "HI");
});
