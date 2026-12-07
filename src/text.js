/** Small text helpers used to exercise the agent on real code. */

/**
 * Converts text to a slug: lowercase ASCII letters and digits joined by
 * `separator`, with runs of other characters collapsed.
 *
 * @param {string} input - The text to slugify.
 * @param {string} [separator='-'] - The string placed between words.
 * @returns {string} The slug; an empty string when the input has no letters or digits.
 * @example
 * slugify('  Hello World! ') // 'hello-world'
 * slugify('Release 2 Beta 10', '_') // 'release_2_beta_10'
 */
export function slugify(input, separator = '-') {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .join(separator)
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
