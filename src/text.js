/** Small text helpers used to exercise the agent on real code. */
export function slugify(input) {
  // Keep ASCII letters, ASCII digits and Han characters; every other run of
  // characters (punctuation, whitespace, other scripts) becomes one dash.
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\p{Script=Han}]+/gu, '-')
    .replace(/^-|-$/g, '')
}

export function wordCount(input) {
  // Chinese is written without spaces, so each Han character counts as one word
  // while other scripts keep the whitespace-separated word semantics.
  const tokens = input.match(/\p{Script=Han}|[^\s\p{Script=Han}]+/gu) ?? []
  return tokens.filter((token) => /[\p{L}\p{N}]/u.test(token)).length
}
