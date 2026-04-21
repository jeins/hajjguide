import { create } from 'zustand'

export interface CacheEntry<T = unknown> {
  data: T
  fetchedAt: number
  isStale: boolean
}

export interface CacheStore {
  cache: Record<string, CacheEntry>
  setCache: (key: string, data: unknown) => void
  invalidate: (key: string) => void
  invalidateAll: () => void
  isCached: (key: string) => boolean
}

export const useCacheStore = create<CacheStore>((set, get) => ({
  cache: {},
  setCache: (key, data) =>
    set((state) => ({
      cache: {
        ...state.cache,
        [key]: {
          data,
          fetchedAt: Date.now(),
          isStale: false,
        },
      },
    })),
  invalidate: (key) =>
    set((state) => {
      const existingEntry = state.cache[key]

      if (!existingEntry) {
        return state
      }

      return {
        cache: {
          ...state.cache,
          [key]: {
            ...existingEntry,
            isStale: true,
          },
        },
      }
    }),
  invalidateAll: () =>
    set((state) => {
      const nextCache: Record<string, CacheEntry> = {}

      for (const [key, entry] of Object.entries(state.cache)) {
        nextCache[key] = {
          ...entry,
          isStale: true,
        }
      }

      return {
        cache: nextCache,
      }
    }),
  isCached: (key) => {
    const entry = get().cache[key]

    return Boolean(entry && !entry.isStale)
  },
}))
