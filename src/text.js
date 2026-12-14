/** Small text helpers used to exercise the agent on real code. */

const REGEXP_SPECIAL = /[.*+?^${}()|[\]\\]/g

/**
 * Converts text to a lowercase slug containing only `a-z` and `0-9`.
 *
 * Runs of other characters collapse into one separator, and separators at
 * either end are removed.
 *
 * @param {string} input - The text to convert.
 * @param {string} [separator='-'] - The string placed between words.
 * @returns {string} The slug, or an empty string when no letters or digits remain.
 * @example
 * slugify('  Hello World! ') // 'hello-world'
 * slugify('Hello World!', '_') // 'hello_world'
 */
export function slugify(input, separator = '-') {
  const escaped = separator.replace(REGEXP_SPECIAL, '\\$&')
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, () => separator)
    .replace(new RegExp(`^(?:${escaped})|(?:${escaped})$`, 'g'), '')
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
