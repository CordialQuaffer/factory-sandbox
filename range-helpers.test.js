import { test } from "node:test";
import assert from "node:assert/strict";
import { clamp, inRange } from "./range-helpers.js";

test("clamp leaves values within the range unchanged", () => {
  assert.equal(clamp(5, 0, 10), 5);
});

test("clamp bounds values below min and above max", () => {
  assert.equal(clamp(-5, 0, 10), 0);
  assert.equal(clamp(15, 0, 10), 10);
});

test("clamp preserves values on the range boundaries", () => {
  assert.equal(clamp(0, 0, 10), 0);
  assert.equal(clamp(10, 0, 10), 10);
});

test("inRange accepts values within the inclusive range", () => {
  assert.equal(inRange(5, 0, 10), true);
  assert.equal(inRange(0, 0, 10), true);
  assert.equal(inRange(10, 0, 10), true);
});

test("inRange rejects values outside the range", () => {
  assert.equal(inRange(-1, 0, 10), false);
  assert.equal(inRange(11, 0, 10), false);
});
