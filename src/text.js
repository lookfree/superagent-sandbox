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
 * Reverses the order of the space-separated words in a piece of text.
 *
 * Runs of whitespace separate words and are collapsed to a single space in the
 * result, and leading or trailing whitespace is dropped. The words themselves
 * are kept as written.
 *
 * @param {string} input - The text whose words to reverse.
 * @returns {string} The words in reverse order, separated by single spaces;
 *   an empty string when the input has no words.
 * @example
 * reverseWords('one two three') // 'three two one'
 * reverseWords('  hello   world  ') // 'world hello'
 * reverseWords('   ') // ''
 */
export function reverseWords(input) {
  const words = input.split(/\s+/).filter(Boolean)
  return words.reverse().join(' ')
}
