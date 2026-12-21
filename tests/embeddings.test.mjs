import test from 'node:test'
import assert from 'node:assert/strict'
import { createLookup } from '../src/hooks/useEmbeddings.ts'

test('embedding lookups follow the loaded dataset and ignore inherited keys', () => {
  const empty = createLookup(null)
  assert.equal(empty.hasWord('constructor'), false)
  assert.equal(empty.getVector('hej'), null)
  assert.equal(empty.getPosition('hej'), null)

  const loaded = createLookup({ words: { hej: { v: [3], p: [1, 2] } } })
  assert.equal(loaded.hasWord('HEJ'), true)
  assert.deepEqual(loaded.getVector('Hej'), [3])
  assert.deepEqual(loaded.getPosition('hej'), [1, 2])
  assert.equal(loaded.getVector('saknas'), null)
  assert.equal(loaded.hasWord('constructor'), false)
})
