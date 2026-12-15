// Small string helpers used as factory test targets.

/** Convert text to a lowercase, hyphen-separated slug. */
export function slugify(text) {
  return String(text)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Capitalize the first letter of every word. */
export function titleCase(text) {
  return String(text)
    .split(" ")
    .map((word) => (word ? word[0].toUpperCase() + word.slice(1) : word))
    .join(" ");
}

/** Count the words in a piece of text, ignoring surrounding and repeated whitespace. */
export function wordCount(text) {
  const trimmed = String(text).trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

/** Double a numeric value. */
export function double(n) {
  return n * 2;
}
