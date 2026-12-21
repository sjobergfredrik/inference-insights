import { useState, useEffect, useMemo } from 'react'
import type { EmbeddingData } from '../types/vectors.ts'

export function createLookup(data: EmbeddingData | null) {
  const entry = (word: string) => data?.words[word.toLowerCase()]
  return {
    getVector: (word: string) => entry(word)?.v ?? null,
    getPosition: (word: string) => entry(word)?.p ?? null,
    hasWord: (word: string) => Object.hasOwn(data?.words ?? {}, word.toLowerCase()),
  }
}

export function useEmbeddings() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [data, setData] = useState<EmbeddingData | null>(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setIsLoading(true)
      setError(null)

      try {
        const response = await fetch('/data/embeddings.json')
        if (!response.ok) throw new Error('Kunde inte ladda ordvektorer')

        const data = (await response.json()) as EmbeddingData
        if (!cancelled) {
          setData(data)
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : 'Fel vid laddning av data',
          )
        }
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  const lookup = useMemo(() => createLookup(data), [data])

  return { data, isLoading, error, ready: data !== null, ...lookup }
}
