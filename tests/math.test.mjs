import assert from 'node:assert/strict'
import test from 'node:test'
import { applySoftmax } from '../src/lib/temperature.ts'
import { cosineSimilarity, findNearestNeighbors, solveAnalogy } from '../src/lib/vectorMath.ts'

test('low temperature sharpens a normalized distribution without overflow', () => {
  const scores = [1000, 999, 998]
  const cold = applySoftmax(scores, 0)
  assert.ok(cold[0] > applySoftmax(scores, 2)[0])
  assert.ok(Math.abs(cold.reduce((a, b) => a + b, 0) - 1) < 1e-10)
})

test('cosine similarity handles zero vectors and opposite directions', () => {
  assert.equal(cosineSimilarity([0, 0], [1, 0]), 0)
  assert.equal(cosineSimilarity([1, 0], [-3, 0]), -1)
})

test('analogy ranks nearest neighbors and excludes inputs regardless of case', () => {
  const target = solveAnalogy([2, 1], [1, 1], [0, 1])
  assert.deepEqual(target, [1, 1])
  const words = { A: { v: [1, 1] }, B: { v: [-1, 0] }, C: { v: [1, 2] } }
  assert.deepEqual(findNearestNeighbors(target, words, 1, ['a']).map(x => x.word), ['C'])
})
