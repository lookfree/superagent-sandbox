/** Small text helpers used to exercise the agent on real code. */

/**
 * Turns a piece of text into a lowercase URL slug.
 *
 * The input is trimmed and lowercased, every run of characters outside `a-z`
 * and `0-9` becomes a single dash, and dashes left at either end are removed.
 * Only ASCII letters and digits survive, so text in other scripts, such as
 * Chinese, produces an empty string.
 *
 * @param {string} input - The text to slugify.
 * @returns {string} The slug; an empty string when the input has no ASCII letter or digit.
 * @example
 * slugify('  Hello World! ') // 'hello-world'
 * slugify('Release 2 Beta 10') // 'release-2-beta-10'
 */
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
