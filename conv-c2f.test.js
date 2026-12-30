import { test } from "node:test";
import assert from "node:assert/strict";
import { cToF } from "./conv-c2f.js";

test("cToF converts Celsius to Fahrenheit", () => {
  assert.equal(cToF(0), 32);
  assert.equal(cToF(100), 212);
  assert.equal(cToF(-40), -40);
});

test("cToF is approximately correct for fractional input", () => {
  assert.ok(Math.abs(cToF(37.5) - 99.5) < 1e-9);
});
