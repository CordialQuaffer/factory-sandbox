import { test } from "node:test";
import assert from "node:assert/strict";
import { buildStatsReport } from "./report-stats.js";
import { sum, mean } from "./math-stats.js";
import { formatMetric } from "./format-stats.js";

test("buildStatsReport exports a function", () => {
  assert.equal(typeof buildStatsReport, "function");
});

test("buildStatsReport returns a two-line sum and mean report", () => {
  assert.equal(buildStatsReport([1, 2, 3, 4]), "Sum: 10\nMean: 2.50");
  assert.equal(buildStatsReport([1, 2, 3, 4]).split("\n").length, 2);
});

test("buildStatsReport formats integer and rounded values end to end", () => {
  assert.equal(buildStatsReport([1, 2, 4]), "Sum: 7\nMean: 2.33");
  assert.equal(buildStatsReport([5]), "Sum: 5\nMean: 5");
});

test("buildStatsReport handles an empty array", () => {
  assert.equal(buildStatsReport([]), "Sum: 0\nMean: 0");
});

test("buildStatsReport matches the underlying modules", () => {
  const nums = [2.5, 3.75, 4];
  const expected = [
    formatMetric("Sum", sum(nums)),
    formatMetric("Mean", mean(nums)),
  ].join("\n");
  assert.equal(buildStatsReport(nums), expected);
  assert.equal(expected, "Sum: 10.25\nMean: 3.42");
});
