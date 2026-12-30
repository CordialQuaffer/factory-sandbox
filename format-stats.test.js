import { test } from "node:test";
import assert from "node:assert/strict";
import { formatMetric } from "./format-stats.js";

test("formatMetric formats integer values without decimals", () => {
  assert.equal(formatMetric("count", 42), "count: 42");
  assert.equal(formatMetric("total", -7), "total: -7");
});

test("formatMetric rounds non-integer numbers to 2 decimal places", () => {
  assert.equal(formatMetric("mean", 3.14159), "mean: 3.14");
  assert.equal(formatMetric("ratio", 2.5), "ratio: 2.50");
  assert.equal(formatMetric("score", 1.005), "score: 1.00");
});

test("formatMetric formats zero without decimals", () => {
  assert.equal(formatMetric("count", 0), "count: 0");
  assert.equal(formatMetric("zero", -0), "zero: 0");
});

test("formatMetric preserves string labels and string values", () => {
  assert.equal(formatMetric("label", "value"), "label: value");
  assert.equal(formatMetric("empty", ""), "empty: ");
  assert.equal(formatMetric("status: ok", 12), "status: ok: 12");
});
