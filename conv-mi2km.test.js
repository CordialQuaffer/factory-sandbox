import { test } from "node:test";
import assert from "node:assert/strict";
import { miToKm } from "./conv-mi2km.js";

test("miToKm converts miles to kilometers", () => {
  assert.equal(miToKm(0), 0);
  assert.equal(miToKm(0.621371), 1);
  assert.ok(Math.abs(miToKm(1) - 1.6093444978925633) < 1e-9);
  assert.ok(Math.abs(miToKm(60) - 60 / 0.621371) < 1e-9);
});

test("miToKm is approximately correct for fractional input", () => {
  assert.ok(Math.abs(miToKm(2.5) - 2.5 / 0.621371) < 1e-9);
});
