import { useCallback, useEffect, useRef, useState } from 'react'

import { useCacheStore } from '@/store/useCacheStore'

interface UseJsonCacheOptions {
  forceRefresh?: boolean
}

type JsonCacheError = 'offline-no-cache' | 'fetch-failed' | null

const JSON_DATA_CACHE_NAME = 'json-data-cache'

async function persistJsonCache(url: string, response: Response): Promise<void> {
  if (!('caches' in window)) {
    return
  }

  const cache = await caches.open(JSON_DATA_CACHE_NAME)
  await cache.put(url, response)
}

async function bustSwCache(url: string): Promise<void> {
  if (!('caches' in window)) {
    return
  }

  const cache = await caches.open(JSON_DATA_CACHE_NAME)
  await cache.delete(url)
}

export function useJsonCache<T>(
  key: string,
  url: string,
  options?: UseJsonCacheOptions
): {
  data: T | null
  isLoading: boolean
  error: JsonCacheError
  isOffline: boolean
  refresh: () => Promise<void>
} {
  const entry = useCacheStore((state) => state.cache[key])
  const setCache = useCacheStore((state) => state.setCache)
  const invalidate = useCacheStore((state) => state.invalidate)
  const [isLoading, setIsLoading] = useState<boolean>(() => !entry || entry.isStale)
  const [error, setError] = useState<JsonCacheError>(null)
  const [isOffline, setIsOffline] = useState<boolean>(() => !navigator.onLine)
  const forceRefreshHandledRef = useRef(false)

  useEffect(() => {
    const handleOnline = () => setIsOffline(false)
    const handleOffline = () => setIsOffline(true)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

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
          headers: {
            Accept: 'application/json',
          },
        })

        if (!response.ok) {
          throw new Error('fetch-failed')
        }

        await persistJsonCache(url, response.clone())
        const json = (await response.json()) as T

        setCache(key, json)
        setIsLoading(false)
      } catch {
        if (controller.signal.aborted) {
          return
        }

        setError(!navigator.onLine ? 'offline-no-cache' : 'fetch-failed')
        setIsLoading(false)
      }
    }

    void loadData()

    return () => controller.abort()
  }, [entry, key, options?.forceRefresh, setCache, url])

  const refresh = useCallback(async () => {
    invalidate(key)
    await bustSwCache(url)
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch(url, {
        cache: 'no-store',
        headers: {
          Accept: 'application/json',
        },
      })

      if (!response.ok) {
        throw new Error('fetch-failed')
      }

      await persistJsonCache(url, response.clone())
      const freshData = (await response.json()) as T
      setCache(key, freshData)
    } catch {
      setError(!navigator.onLine ? 'offline-no-cache' : 'fetch-failed')
    } finally {
      setIsLoading(false)
    }
  }, [invalidate, key, setCache, url])

  return {
    data: (entry?.data as T | undefined) ?? null,
    isLoading,
    error,
    isOffline,
    refresh,
  }
}
