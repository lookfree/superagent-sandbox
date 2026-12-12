/** Small text helpers used to exercise the agent on real code. */
export function slugify(input) {
  return input.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

/**
 * Reverses the order of the words in a piece of text.
 *
 * Words are separated by whitespace, and any run of whitespace counts as a
 * single separator, so the result always joins the words with one space and
 * drops leading and trailing whitespace.
 *
 * @param {string} input - The text whose word order to reverse.
 * @returns {string} The words in reverse order; `''` for an empty input.
 * @example
 * reverseWords('one two three') // 'three two one'
 * reverseWords('  one   two  ') // 'two one'
 */
export function reverseWords(input) {
  const words = input.trim().split(/\s+/)
  return words[0] === '' ? '' : words.reverse().join(' ')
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
