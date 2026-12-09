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
 * Characters are counted as Unicode code points, so a Chinese character or an
 * emoji counts as one character rather than two UTF-16 units. When the input is
 * within the limit it is returned unchanged, and when it is cut an ellipsis
 * (`'…'`) is appended, so the result can be one character longer than `n`.
 *
 * @param {string} input - The text to shorten.
 * @param {number} n - The maximum number of characters to keep.
 * @returns {string} The original text, or its first `n` characters plus `'…'`.
 * @example
 * truncate('Hello world', 5) // 'Hello…'
 * truncate('Hello', 5) // 'Hello'
 * truncate('你好，世界。', 3) // '你好，…'
 */
export function truncate(input, n) {
  // Count code points rather than UTF-16 units so surrogate pairs stay intact.
  const characters = Array.from(input)
  if (characters.length <= n) return input
  return characters.slice(0, Math.max(0, n)).join('') + '…'
}
