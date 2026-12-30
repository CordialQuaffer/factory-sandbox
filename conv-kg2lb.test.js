import { test } from "node:test";
import assert from "node:assert/strict";
import { kgToLb } from "./conv-kg2lb.js";

test("kgToLb converts kilograms to pounds", () => {
  assert.equal(kgToLb(1), 2.20462);
  assert.equal(kgToLb(0), 0);
  assert.equal(kgToLb(10), 22.0462);
});

test("kgToLb is approximately correct for fractional input", () => {
  assert.ok(Math.abs(kgToLb(2.5) - 5.51155) < 1e-9);
});
