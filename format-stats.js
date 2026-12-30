// Formatting helpers for the stats reporting modules.

/**
 * Format a metric as "<label>: <value>".
 *
 * Non-integer numeric values are rounded to 2 decimal places (via toFixed(2)),
 * while integer numbers and non-number values (such as strings) are left as-is.
 *
 * @param {string} label Metric label.
 * @param {number|string} value Metric value.
 * @returns {string} Formatted metric string.
 */
export function formatMetric(label, value) {
  const formatted =
    typeof value === "number" && !Number.isInteger(value)
      ? value.toFixed(2)
      : String(value);
  return `${label}: ${formatted}`;
}
