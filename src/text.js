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
 * Shortens text that is longer than `n` characters.
 *
 * The text is cut to its first `n` characters and an ellipsis (`…`) is
 * appended after them, so a shortened result is `n + 1` characters long and
 * never drops a character without marking it. Text of `n` characters or fewer
 * is returned unchanged. Characters are counted as Unicode code points, so an
 * emoji or any other character outside the BMP counts once.
 *
 * @param {string} input - The text to shorten.
 * @param {number} n - How many characters to keep before the ellipsis; negative
 *   values keep none and still add the ellipsis.
 * @returns {string} The original text, or its first `n` characters followed by
 *   `…` when it is longer than `n` characters.
 * @example
 * truncate('Hello world', 5) // 'Hello…'
 * truncate('Hello', 5) // 'Hello'
 * truncate('你好世界', 2) // '你好…'
 */
export function truncate(input, n) {
  // Spread the text so a surrogate pair counts as one character instead of two.
  const characters = [...input]
  if (characters.length <= n) return input
  return characters.slice(0, Math.max(0, n)).join('') + '…'
}
