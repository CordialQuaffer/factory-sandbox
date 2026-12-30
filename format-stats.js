// Formatting helper for stats metrics.

/**
 * Format a labelled numeric metric as "<label>: <value>".
 *
 * Integer values are rendered without decimals. Non-integer numeric values
 * are rounded to two decimal places.
 *
 * @param {string} label Metric label.
 * @param {number} value Numeric metric value.
 * @returns {string} Formatted metric string.
 */
export function formatMetric(label, value) {
  const formatted = Number.isInteger(value) ? String(value) : value.toFixed(2);
  return `${label}: ${formatted}`;
}
