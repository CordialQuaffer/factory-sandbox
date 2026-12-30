import { test } from "node:test";
import assert from "node:assert/strict";
import { fToC } from "./conv-f2c.js";

test("fToC converts Fahrenheit to Celsius", () => {
  assert.equal(fToC(32), 0);
  assert.equal(fToC(212), 100);
  assert.equal(fToC(-40), -40);
});

test("fToC is approximately correct for fractional input", () => {
  assert.ok(Math.abs(fToC(98.6) - 37) < 1e-9);
  assert.ok(Math.abs(fToC(68) - 20) < 1e-9);
});
