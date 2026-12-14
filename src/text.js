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
 * Shortens text to at most `n` characters, appending an ellipsis when cut.
 *
 * Characters are counted by code point, so a character outside the Basic
 * Multilingual Plane counts as one. The ellipsis is added after the first `n`
 * characters, so a truncated result is `n + 1` characters long. Text that is
 * already `n` characters or shorter is returned unchanged.
 *
 * @param {string} input - The text to shorten.
 * @param {number} n - The maximum number of characters to keep.
 * @returns {string} The unchanged input, or its first `n` characters plus `…`.
 * @example
 * truncate('one two three', 7) // 'one two…'
 * truncate('short', 10) // 'short'
 */
export function truncate(input, n) {
  const characters = [...input]
  return characters.length > n ? `${characters.slice(0, n).join('')}…` : input
}
