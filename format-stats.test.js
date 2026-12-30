import { test } from "node:test";
import assert from "node:assert/strict";
import { formatMetric } from "./format-stats.js";

test("formatMetric exports a function that formats labels and values", () => {
  assert.equal(typeof formatMetric, "function");
  assert.equal(formatMetric("Total", 42), "Total: 42");
});

test("formatMetric renders integer values without decimals", () => {
  assert.equal(formatMetric("Count", 0), "Count: 0");
  assert.equal(formatMetric("Count", 7), "Count: 7");
  assert.equal(formatMetric("Sum", -12), "Sum: -12");
});

test("formatMetric rounds non-integer values to two decimal places", () => {
  assert.equal(formatMetric("Mean", 3.14159), "Mean: 3.14");
  assert.equal(formatMetric("Mean", 2.71828), "Mean: 2.72");
  assert.equal(formatMetric("Mean", -1.0051), "Mean: -1.01");
  assert.equal(formatMetric("Mean", 1.999), "Mean: 2.00");
});
