import { test } from "node:test";
import assert from "node:assert/strict";
import { slugify, titleCase, wordCount, double } from "./text.js";

test("slugify lowercases and joins words with hyphens", () => {
  assert.equal(slugify("  Hello, World!  "), "hello-world");
});

test("titleCase capitalizes each word", () => {
  assert.equal(titleCase("the quick fox"), "The Quick Fox");
});

test("wordCount counts single-spaced words", () => {
  assert.equal(wordCount("one two three"), 3);
});

test("wordCount ignores leading, trailing, and repeated whitespace", () => {
  assert.equal(wordCount("  one   two\t\nthree  "), 3);
  assert.equal(wordCount("one two three"), 3);
  assert.equal(wordCount("  one"), 1);
  assert.equal(wordCount("one  "), 1);
  assert.equal(wordCount("\tone\n \ttwo"), 2);
});

test("wordCount returns 0 for empty or whitespace-only input", () => {
  assert.equal(wordCount(""), 0);
  assert.equal(wordCount("   \t\n "), 0);
});

test("double doubles numeric input", () => {
  assert.equal(double(3), 6);
});
