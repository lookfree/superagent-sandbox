import { test } from 'node:test'
import assert from 'node:assert/strict'
import { slugify, wordCount } from '../src/text.js'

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
