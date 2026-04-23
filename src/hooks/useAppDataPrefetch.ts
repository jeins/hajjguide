import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { useCacheStore } from '@/store/useCacheStore'

const JSON_DATA_CACHE_NAME = 'json-data-cache'

interface PrefetchDataset {
  key: string
  url: string
}

const JSON_DATA_MANIFEST = import.meta.glob('/public/data/*.json')

const PREFETCH_KEY_OVERRIDES: Record<string, string> = {
  'jadwalHaji.json': 'jadwal-haji',
}

function buildPrefetchDatasets(): PrefetchDataset[] {
  return Object.keys(JSON_DATA_MANIFEST)
    .map((sourcePath) => {
      const filename = sourcePath.split('/').pop() ?? 'unknown.json'
      const defaultKey = filename.replace(/\.json$/i, '')

      return {
        key: PREFETCH_KEY_OVERRIDES[filename] ?? defaultKey,
        url: sourcePath.replace(/^\/public/, ''),
      }
    })
    .sort((left, right) => left.url.localeCompare(right.url))
}

const PREFETCH_DATASETS = buildPrefetchDatasets()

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

interface UseAppDataPrefetchReturn {
  isPrefetching: boolean
  readyCount: number
  totalCount: number
  refreshAll: () => Promise<void>
}

export function useAppDataPrefetch(): UseAppDataPrefetchReturn {
  const cache = useCacheStore((state) => state.cache)
  const setCache = useCacheStore((state) => state.setCache)
  const inFlightKeysRef = useRef<Set<string>>(new Set())
  const [isPrefetching, setIsPrefetching] = useState(false)

  useEffect(() => {
    const inFlightKeys = inFlightKeysRef.current
    const datasetsToFetch = PREFETCH_DATASETS.filter(({ key }) => {
      const entry = cache[key]

      return (!entry || entry.isStale) && !inFlightKeys.has(key)
    })

    if (datasetsToFetch.length === 0) {
      setIsPrefetching(inFlightKeys.size > 0)
      return
    }

    const controller = new AbortController()
    let isDisposed = false
    const trackedKeys = new Set(datasetsToFetch.map(({ key }) => key))

    trackedKeys.forEach((key) => {
      inFlightKeys.add(key)
    })
    setIsPrefetching(true)

    void Promise.allSettled(
      datasetsToFetch.map(async ({ key, url }) => {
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
        const json = (await response.json()) as unknown

        if (!isDisposed) {
          setCache(key, json)
        }
      })
    ).finally(() => {
      trackedKeys.forEach((key) => {
        inFlightKeys.delete(key)
      })

      if (!isDisposed) {
        setIsPrefetching(inFlightKeys.size > 0)
      }
    })

    return () => {
      isDisposed = true
      controller.abort()

      trackedKeys.forEach((key) => {
        inFlightKeys.delete(key)
      })
    }
  }, [cache, setCache])

  const readyCount = useMemo(
    () =>
      PREFETCH_DATASETS.filter(({ key }) => {
        const entry = cache[key]

        return Boolean(entry && !entry.isStale)
      }).length,
    [cache]
  )

  const refreshAll = useCallback(async () => {
    const inFlightKeys = inFlightKeysRef.current
    const trackedKeys = new Set(PREFETCH_DATASETS.map(({ key }) => key))

    trackedKeys.forEach((key) => {
      inFlightKeys.add(key)
    })
    setIsPrefetching(true)

    await Promise.allSettled(
      PREFETCH_DATASETS.map(async ({ key, url }) => {
        await bustSwCache(url)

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
        const json = (await response.json()) as unknown
        setCache(key, json)
      })
    )

    trackedKeys.forEach((key) => {
      inFlightKeys.delete(key)
    })
    setIsPrefetching(inFlightKeys.size > 0)
  }, [setCache])

  return {
    isPrefetching,
    readyCount,
    totalCount: PREFETCH_DATASETS.length,
    refreshAll,
  }
}
