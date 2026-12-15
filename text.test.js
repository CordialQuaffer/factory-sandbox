import { test } from "node:test";
import assert from "node:assert/strict";
import { slugify, titleCase, wordCount, double, isValidRole } from "./text.js";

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

test("isValidRole accepts only exact primitive role strings", () => {
  assert.equal(isValidRole("reader"), true);
  assert.equal(isValidRole("writer"), true);
});

test("isValidRole rejects whitespace, casing, and empty strings", () => {
  assert.equal(isValidRole(" reader"), false);
  assert.equal(isValidRole("reader "), false);
  assert.equal(isValidRole(" reader "), false);
  assert.equal(isValidRole("Reader"), false);
  assert.equal(isValidRole("WRITER"), false);
  assert.equal(isValidRole("reader\n"), false);
  assert.equal(isValidRole("\twriter"), false);
  assert.equal(isValidRole(""), false);
  assert.equal(isValidRole("admin"), false);
});

test("isValidRole rejects non-string and nullish inputs without coercion", () => {
  assert.equal(isValidRole(null), false);
  assert.equal(isValidRole(undefined), false);
  assert.equal(isValidRole({}), false);
  assert.equal(isValidRole({ role: "reader" }), false);
  assert.equal(isValidRole(["reader"]), false);
  assert.equal(isValidRole(new String("reader")), false);
  assert.equal(isValidRole(0), false);
  assert.equal(isValidRole(true), false);
  assert.equal(isValidRole(Symbol("reader")), false);
  assert.equal(isValidRole(() => "reader"), false);
});
