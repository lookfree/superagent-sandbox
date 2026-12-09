/** Small text helpers used to exercise the agent on real code. */

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/**
 * Turns text into a URL-friendly slug.
 *
 * Trims the input, lowercases it, replaces every run of characters outside
 * `a-z0-9` with the separator, and strips separators from both ends.
 *
 * @param {string} input - The text to slugify.
 * @param {string} separator - The string used between words; defaults to `-`.
 * @returns {string} The slug; empty when the input has nothing slugifiable.
 * @example
 * slugify('  Hello World! ') // 'hello-world'
 * slugify('Hello World!', '_') // 'hello_world'
 */
export function slugify(input, separator = '-') {
  const joiner = String(separator)
  if (joiner === '') {
    return input.trim().toLowerCase().replace(/[^a-z0-9]+/g, '')
  }
  const edge = new RegExp(`^(?:${escapeRegExp(joiner)})|(?:${escapeRegExp(joiner)})$`, 'g')
  return input.trim().toLowerCase().replace(/[^a-z0-9]+/g, joiner).replace(edge, '')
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
