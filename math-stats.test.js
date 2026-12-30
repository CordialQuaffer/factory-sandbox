import { test } from "node:test";
import assert from "node:assert/strict";
import { sum, mean } from "./math-stats.js";

test("sum adds all numbers in an array", () => {
  assert.equal(sum([1, 2, 3, 4]), 10);
  assert.equal(sum([-1, 1]), 0);
  assert.equal(sum([2.5, 2.5]), 5);
});

test("sum returns 0 for an empty array", () => {
  assert.equal(sum([]), 0);
});

test("mean computes the arithmetic mean", () => {
  assert.equal(mean([1, 2, 3, 4]), 2.5);
  assert.equal(mean([5]), 5);
});

test("mean returns 0 for an empty array", () => {
  assert.equal(mean([]), 0);
});
