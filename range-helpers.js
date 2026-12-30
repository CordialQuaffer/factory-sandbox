// Small numeric range helpers used as factory test targets.

/** Clamp a numeric value to the inclusive range [min, max]. */
export function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

/** Return true when a numeric value lies within the inclusive range [min, max]. */
export function inRange(val, min, max) {
  return val >= min && val <= max;
}
