import { test } from "node:test";
import assert from "node:assert/strict";
import { kmToMi } from "./conv-km2mi.js";

test("kmToMi converts kilometers to miles", () => {
  assert.equal(kmToMi(1), 0.621371);
  assert.equal(kmToMi(0), 0);
  assert.ok(Math.abs(kmToMi(10) - 6.21371) < 1e-9);
});

test("kmToMi is approximately correct for fractional input", () => {
  assert.ok(Math.abs(kmToMi(2.5) - 1.5534275) < 1e-9);
});
