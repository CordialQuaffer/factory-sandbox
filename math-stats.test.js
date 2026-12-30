import { test } from "node:test";
import assert from "node:assert/strict";
import { sum, mean } from "./math-stats.js";

test("sum adds numbers in a normal array", () => {
  assert.equal(sum([1, 2, 3]), 6);
  assert.equal(sum([4, 5, 6, 7]), 22);
});

test("sum handles a single-element array", () => {
  assert.equal(sum([5]), 5);
  assert.equal(sum([-3]), -3);
});

test("sum handles decimal values", () => {
  assert.equal(sum([0.1, 0.2]), 0.30000000000000004);
  assert.equal(sum([1.5, 2.25]), 3.75);
});

test("sum returns 0 for an empty array", () => {
  assert.equal(sum([]), 0);
});

test("mean averages numbers in a normal array", () => {
  assert.equal(mean([1, 2, 3]), 2);
  assert.equal(mean([4, 5, 6, 7]), 5.5);
});

test("mean handles a single-element array", () => {
  assert.equal(mean([5]), 5);
  assert.equal(mean([-3]), -3);
});

test("mean handles decimal values", () => {
  assert.equal(mean([1.5, 2.5]), 2);
  assert.equal(mean([1.25, 2.75, 3.5]), 2.5);
});

test("mean returns 0 for an empty array", () => {
  assert.equal(mean([]), 0);
});
