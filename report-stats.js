// Integrated stats report combining numeric calculations and formatting.

import { sum, mean } from "./math-stats.js";
import { formatMetric } from "./format-stats.js";

/**
 * Build a two-line stats report for an array of numbers.
 *
 * @param {number[]} nums Numeric values to summarize.
 * @returns {string} Two-line report with formatted "Sum" and "Mean" metrics.
 */
export function buildStatsReport(nums) {
  return [
    formatMetric("Sum", sum(nums)),
    formatMetric("Mean", mean(nums)),
  ].join("\n");
}
