import { test } from 'node:test'
import assert from 'node:assert/strict'
import { slugify, truncate, wordCount } from '../src/text.js'

test('slugify lowercases and joins words with dashes', () => {
  assert.equal(slugify('  Hello World! '), 'hello-world')
})

test('slugify keeps digits', () => {
  assert.equal(slugify('Release 2 Beta 10'), 'release-2-beta-10')
})

test('slugify keeps an all-digit input', () => {
  assert.equal(slugify('2024'), '2024')
})

test('wordCount counts words separated by whitespace', () => {
  assert.equal(wordCount('one two  three'), 3)
})

test('wordCount counts Chinese by character', () => {
  assert.equal(wordCount('你好世界'), 4)
})

test('wordCount ignores punctuation around Chinese text', () => {
  assert.equal(wordCount('你好，世界。'), 4)
})

test('wordCount counts mixed Chinese and Latin text', () => {
  assert.equal(wordCount('Hello 世界 2024'), 4)
})

test('wordCount returns 0 for an empty string', () => {
  assert.equal(wordCount(''), 0)
})

test('truncate cuts text longer than n and appends an ellipsis', () => {
  assert.equal(truncate('Hello world', 5), 'Hello…')
  assert.equal(truncate('你好，世界。', 3), '你好，…')
})

test('truncate returns text of at most n characters unchanged', () => {
  assert.equal(truncate('Hello', 5), 'Hello')
  assert.equal(truncate('', 3), '')
})
