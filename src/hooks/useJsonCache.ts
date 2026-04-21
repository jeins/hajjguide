import { useCallback, useEffect, useRef, useState } from 'react'

import { useCacheStore } from '@/store/useCacheStore'

interface UseJsonCacheOptions {
  forceRefresh?: boolean
}

export function useJsonCache<T>(
  key: string,
  url: string,
  options?: UseJsonCacheOptions
): {
  data: T | null
  isLoading: boolean
  error: string | null
  refresh: () => void
} {
  const entry = useCacheStore((state) => state.cache[key])
  const setCache = useCacheStore((state) => state.setCache)
  const invalidate = useCacheStore((state) => state.invalidate)
  const [isLoading, setIsLoading] = useState<boolean>(() => !entry || entry.isStale)
  const [error, setError] = useState<string | null>(null)
  const forceRefreshHandledRef = useRef(false)

  useEffect(() => {
    if (!options?.forceRefresh) {
      forceRefreshHandledRef.current = false
    }
  }, [options?.forceRefresh])

  useEffect(() => {
    const shouldForceRefresh = Boolean(options?.forceRefresh) && !forceRefreshHandledRef.current
    const shouldFetch = !entry || entry.isStale || shouldForceRefresh

    if (!shouldFetch) {
      setIsLoading(false)
      return
    }

    const controller = new AbortController()
    forceRefreshHandledRef.current = Boolean(options?.forceRefresh)

    async function loadData() {
      setIsLoading(true)
      setError(null)

      try {
        const response = await fetch(url, {
          signal: controller.signal,
          cache: 'no-store',
          headers: {
            Accept: 'application/json',
          },
        })

        if (!response.ok) {
          throw new Error(`Gagal memuat ${key}: ${response.status}`)
        }

        const json = (await response.json()) as T

        setCache(key, json)
        setIsLoading(false)
      } catch (fetchError) {
        if (controller.signal.aborted) {
          return
        }

        setError(fetchError instanceof Error ? fetchError.message : 'Terjadi kesalahan lokal')
        setIsLoading(false)
      }
    }

    void loadData()

    return () => controller.abort()
  }, [entry, key, options?.forceRefresh, setCache, url])

  const refresh = useCallback(() => {
    invalidate(key)
  }, [invalidate, key])

  return {
    data: (entry?.data as T | undefined) ?? null,
    isLoading,
    error,
    refresh,
  }
}
