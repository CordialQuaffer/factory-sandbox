// Small numeric helpers used as factory test targets.

/** Sum the numbers in an array, returning 0 for an empty array. */
export function sum(nums) {
  if (nums.length === 0) return 0;
  return nums.reduce((total, n) => total + n, 0);
}

/** Compute the arithmetic mean of an array, returning 0 for an empty array. */
export function mean(nums) {
  if (nums.length === 0) return 0;
  return sum(nums) / nums.length;
}
