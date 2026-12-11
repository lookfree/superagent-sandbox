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
 * Characters are counted as Unicode code points, so a symbol stored as more
 * than one UTF-16 unit, such as an emoji, counts once and is never cut in half.
 * Input of `n` characters or fewer is returned unchanged. Longer input keeps
 * its first `n` characters followed by an ellipsis (`'…'`), so the result is one
 * character longer than `n`. For longer input, a non-positive `n` keeps no
 * characters and returns only the ellipsis.
 *
 * @param {string} input - The text to shorten.
 * @param {number} n - How many characters to keep before the ellipsis.
 * @returns {string} `input` unchanged when short enough, else the shortened text.
 * @example
 * truncate('Hello World', 5) // 'Hello…'
 * truncate('Hello', 5) // 'Hello'
 * truncate('你好世界', 2) // '你好…'
 */
export function truncate(input, n) {
  const characters = Array.from(input)
  if (characters.length <= n) {
    return input
  }

  return `${characters.slice(0, Math.max(n, 0)).join('')}…`
}
