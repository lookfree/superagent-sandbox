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
 * Characters are counted by Unicode code point, so a surrogate pair such as
 * an emoji counts once. When the text is too long, the first `n` characters
 * are kept and an ellipsis (`…`) is appended, making the result `n + 1`
 * characters long. Text of `n` characters or fewer is returned unchanged.
 *
 * @param {string} input - The text to truncate.
 * @param {number} n - Maximum number of characters to keep before the ellipsis.
 * @returns {string} The text unchanged, or the kept characters followed by `…`.
 * @example
 * truncate('Hello world', 5) // 'Hello…'
 * truncate('Hello', 5) // 'Hello'
 */
export function truncate(input, n) {
  const chars = Array.from(input)
  if (chars.length <= n) return input
  return chars.slice(0, Math.max(0, n)).join('') + '…'
}
