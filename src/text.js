/** Small text helpers used to exercise the agent on real code. */

/**
 * Builds a URL slug from text.
 *
 * Trims the input, lowercases it and replaces every run of characters outside
 * `a-z0-9` with `separator`, then drops separators left at either end.
 *
 * @param {string} input - The text to slugify.
 * @param {string} [separator='-'] - The string joining the remaining words.
 * @returns {string} The slug; an empty string when nothing survives.
 * @example
 * slugify('  Hello World! ') // 'hello-world'
 * slugify('Hello World!', '_') // 'hello_world'
 */
export function slugify(input, separator = '-') {
  const slug = input.trim().toLowerCase().replace(/[^a-z0-9]+/g, separator)
  if (separator === '') return slug
  const escaped = separator.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return slug.replace(new RegExp(`^(?:${escaped})+|(?:${escaped})+$`, 'g'), '')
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
