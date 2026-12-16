/** Small text helpers used to exercise the agent on real code. */
export function slugify(input) {
  return input.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

/**
 * Counts the words in a piece of text.
 *
 * Latin and other scripts are counted by whitespace, so a run of non-space
 * characters is one word. Chinese is written without spaces, so each Han
 * character counts as one word. Tokens without any letter or number, such as
 * punctuation, are ignored.
 *
 * @param {string} input - The text to count words in.
 * @returns {number} The number of words; `0` when the input has none.
 * @example
 * wordCount('one two  three') // 3
 * wordCount('你好世界') // 4
 * wordCount('你好，世界。') // 4
 * wordCount('Hello 世界 2024') // 4
 */
export function wordCount(input) {
  // Chinese is written without spaces, so each Han character counts as one word
  // while other scripts keep the whitespace-separated word semantics.
  const tokens = input.match(/\p{Script=Han}|[^\s\p{Script=Han}]+/gu) ?? []
  return tokens.filter((token) => /[\p{L}\p{N}]/u.test(token)).length
}

/**
 * Shortens text that is longer than a given number of characters.
 *
 * A string of at most `n` characters is returned unchanged. A longer string is
 * cut down to its first `n` characters and an ellipsis (`…`) is appended, so
 * the result is `n + 1` characters long. Characters are counted by Unicode
 * code point, so Chinese text and emoji are never split in half.
 *
 * @param {string} input - The text to shorten.
 * @param {number} n - How many characters to keep before the ellipsis.
 * @returns {string} The input, or its truncated form ending in `…`.
 * @example
 * truncate('Hello world', 5) // 'Hello…'
 * truncate('你好世界', 4) // '你好世界'
 * truncate('你好世界', 2) // '你好…'
 */
export function truncate(input, n) {
  const chars = Array.from(input)
  if (chars.length <= n) return input
  return chars.slice(0, Math.max(n, 0)).join('') + '…'
}
