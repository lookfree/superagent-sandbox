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
 * Uppercases the first character of a piece of text.
 *
 * Only the first character is changed; the rest of the string keeps its
 * original case. An empty string is returned unchanged. If the first
 * character is not a letter, it is returned as-is.
 *
 * @param {string} input - The text whose first character to uppercase.
 * @returns {string} The text with its first character uppercased.
 * @example
 * capitalize('hello world') // 'Hello world'
 * capitalize('hELLO') // 'HELLO'
 * capitalize('') // ''
 */
export function capitalize(input) {
  return input.charAt(0).toUpperCase() + input.slice(1)
}
