import { useCallback, useMemo } from 'react'

import { useJsonCache } from '@/hooks/useJsonCache'

import type {
  DoaCategory,
  DoaItem,
  DoaSearchResult,
  RawCategoryEntry,
  RawDoaEntry,
  RawDoaItem,
} from '../types/doa.types'

const CATEGORY_ICONS: Record<string, string> = {
  'haji&Umrah': '🕌',
  kegiatanSehariHari: '🌙',
}

function capitalizeToken(value: string): string {
  if (!value) {
    return value
  }

  return value.charAt(0).toUpperCase() + value.slice(1)
}

export function formatCategoryLabel(id: string): string {
  const withSpaces = id
    .replace(/&/g, ' & ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim()

  return withSpaces
    .split(' ')
    .map((token, index, tokens) => {
      const lowerToken = token.toLowerCase()
      const nextToken = tokens[index + 1]?.toLowerCase()

      if (lowerToken === '&') {
        return '&'
      }

      if (lowerToken === 'hari' && tokens[index - 1]?.toLowerCase() === 'sehari') {
        return 'hari'
      }

      if (lowerToken === 'sehari' && nextToken === 'hari') {
        return 'Sehari-'
      }

      return capitalizeToken(lowerToken)
    })
    .join(' ')
    .replace(/Sehari-\s+hari/gi, 'Sehari-hari')
}

function normalizeDoaItem(entry: RawDoaEntry, index: number): DoaItem | null {
  const [doaId, rawValue] = Object.entries(entry)[0] ?? []

  if (!doaId || !rawValue) {
    return null
  }

  const value = rawValue as RawDoaItem

  return {
    id: doaId,
    index,
    doaName: value.doaName,
    latin: value.latin,
    ar: value.ar,
    arti: value.arti,
    referensi: value.referensi,
  }
}

function normalizeCategories(rawCategories: RawCategoryEntry[] | null): DoaCategory[] {
  if (!rawCategories) {
    return []
  }

  return rawCategories.flatMap((categoryEntry) => {
    const [categoryId, rawEntries] = Object.entries(categoryEntry)[0] ?? []

    if (!categoryId || !Array.isArray(rawEntries)) {
      return []
    }

    const items = rawEntries
      .map((entry, index) => normalizeDoaItem(entry, index))
      .filter((item): item is DoaItem => item !== null)

    return [
      {
        id: categoryId,
        label: formatCategoryLabel(categoryId),
        icon: CATEGORY_ICONS[categoryId] ?? '📿',
        items,
        totalCount: items.length,
      },
    ]
  })
}

interface UseDoaDataReturn {
  categories: DoaCategory[]
  isLoading: boolean
  error: 'offline-no-cache' | 'fetch-failed' | null
  isOffline: boolean
  refresh: () => Promise<void>
  getCategoryById: (id: string) => DoaCategory | undefined
  getDoaByIndex: (categoryId: string, index: number) => DoaItem | undefined
  searchDoa: (query: string) => DoaSearchResult[]
}

export function useDoaData(): UseDoaDataReturn {
  const { data, error, isLoading, isOffline, refresh } = useJsonCache<RawCategoryEntry[]>(
    'doa',
    '/data/doa.json'
  )

  const categories = useMemo(() => normalizeCategories(data), [data])

  const getCategoryById = useCallback(
    (id: string) => categories.find((category) => category.id === id),
    [categories]
  )

  const getDoaByIndex = useCallback(
    (categoryId: string, index: number) => getCategoryById(categoryId)?.items[index],
    [getCategoryById]
  )

  const searchDoa = useCallback(
    (query: string) => {
      const normalizedQuery = query.trim().toLocaleLowerCase()

      if (!normalizedQuery) {
        return []
      }

      return categories.flatMap((category) =>
        category.items
          .filter((item) => {
            const name = item.doaName.toLocaleLowerCase()
            const latin = item.latin.toLocaleLowerCase()

            return name.includes(normalizedQuery) || latin.includes(normalizedQuery)
          })
          .map((doa) => ({
            categoryId: category.id,
            categoryLabel: category.label,
            doa,
          }))
      )
    },
    [categories]
  )

  return {
    categories,
    isLoading,
    error,
    isOffline,
    refresh,
    getCategoryById,
    getDoaByIndex,
    searchDoa,
  }
}
