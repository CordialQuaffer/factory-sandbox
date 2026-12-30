// Numeric summary helpers for the stats reporting feature.

/** Sum an array of numbers, returning 0 for an empty array. */
export function sum(nums) {
  return nums.reduce((total, n) => total + n, 0);
}

/** Compute the arithmetic mean, returning 0 for an empty array. */
export function mean(nums) {
  return nums.length === 0 ? 0 : sum(nums) / nums.length;
}
