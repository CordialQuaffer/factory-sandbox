// Policy check helpers used as factory test targets.

/**
 * Strictly validate an allowed authorization role.
 *
 * Accepts only the exact primitive strings "admin" or "operator". Every other
 * value is rejected with `false`, including whitespace-padded or mixed-case
 * strings, boxed String objects, objects, arrays, and nullish values. Input is
 * never coerced or trimmed.
 *
 * @param {unknown} role Role to validate.
 * @returns {boolean} `true` only for the exact primitive strings "admin" or "operator".
 */
export function isAllowedRole(role) {
  return role === "admin" || role === "operator";
}
