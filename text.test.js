import { test } from "node:test";
import assert from "node:assert/strict";
import { slugify, titleCase, wordCount } from "./text.js";

test("slugify lowercases and joins words with hyphens", () => {
  assert.equal(slugify("  Hello, World!  "), "hello-world");
});

test("titleCase capitalizes each word", () => {
  assert.equal(titleCase("the quick fox"), "The Quick Fox");
});

test("wordCount counts single-spaced words", () => {
  assert.equal(wordCount("one two three"), 3);
});
