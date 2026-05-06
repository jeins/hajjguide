import { useCallback, useMemo } from 'react'

import { useJsonCache } from '@/hooks/useJsonCache'
import doaIcon from '@/assets/doa.png'
import tasbihIcon from '@/assets/tasbih.png'
import openHandsIcon from '@/assets/open-hands.png'
import umrahHajiIcon from '@/assets/umrah_hajj.png'

import type {
  DoaCategory,
  DoaItem,
  DoaSearchResult,
  DoaSubCategory,
  RawCategoryEntry,
  RawDoaEntry,
  RawDoaItem,
  RawDoaSubCategoryEntry,
} from '../types/doa.types'

const CATEGORY_ICONS: Record<string, string> = {
  'umrah&Haji': umrahHajiIcon,
  kegiatanSehariHari: openHandsIcon,
  dzikirPagi: '\u{1F305}',
  dzikirPetang: '\u{1F307}',
  dzikirSetelahShalat: tasbihIcon,
  doaSetelahShalat: doaIcon,
}

const DEFAULT_SUBCATEGORY_ID = '__default__'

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

function normalizeDoaItem(
  entry: RawDoaEntry | RawDoaItem,
  index: number,
  categoryId: string,
  categoryLabel: string,
  subCategoryId: string | null,
  subCategoryLabel: string | null
): DoaItem | null {
  const value = isDirectDoaItem(entry)
    ? entry
    : ((Object.entries(entry)[0] ?? [null, null])[1] as RawDoaItem | null)
  const generatedId = isDirectDoaItem(entry)
    ? `${categoryId}-${slugify(entry.doaName || `doa-${index + 1}`)}-${index}`
    : (Object.entries(entry)[0] ?? [null])[0]

  if (!generatedId || !value) {
    return null
  }

  return {
    id: generatedId,
    index,
    categoryId,
    categoryLabel,
    subCategoryId,
    subCategoryLabel,
    doaName: value.doaName,
    latin: value.latin,
    ar: value.ar,
    arti: value.arti ?? value.terjemahan,
    referensi: value.referensi,
  }
}

function isDirectDoaItem(
  entry: RawDoaEntry | RawDoaSubCategoryEntry | RawDoaItem
): entry is RawDoaItem {
  return (
    typeof (entry as RawDoaItem).doaName === 'string' &&
    typeof (entry as RawDoaItem).latin === 'string' &&
    typeof (entry as RawDoaItem).ar === 'string'
  )
}

function isDoaEntry(entry: RawDoaEntry | RawDoaSubCategoryEntry | RawDoaItem): entry is RawDoaEntry {
  return !isDirectDoaItem(entry) && Object.values(entry).every((value) => !Array.isArray(value))
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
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

    const categoryLabel = formatCategoryLabel(categoryId)
    const subCategories: DoaSubCategory[] = []
    const flatEntries: Array<RawDoaEntry | RawDoaItem> = []
    let containsDirectEntries = false
    let currentIndex = 0

    rawEntries.forEach((entry) => {
      if (!isDirectDoaItem(entry)) {
        const subCategoryEntries = Object.entries(entry).filter(([, value]) => Array.isArray(value))

        if (subCategoryEntries.length > 0) {
          subCategoryEntries.forEach(([subCategoryId, rawSubCategoryEntries]) => {
            const subCategoryLabel = formatCategoryLabel(subCategoryId)
            const items = rawSubCategoryEntries
              .map((subEntry: RawDoaEntry | RawDoaItem) =>
                normalizeDoaItem(
                  subEntry,
                  currentIndex++,
                  categoryId,
                  categoryLabel,
                  subCategoryId,
                  subCategoryLabel
                )
              )
              .filter((item: DoaItem | null): item is DoaItem => item !== null)

            subCategories.push({
              id: subCategoryId,
              label: subCategoryLabel,
              items,
              totalCount: items.length,
            })
          })

          return
        }
      }

      if (isDirectDoaItem(entry)) {
        containsDirectEntries = true
        flatEntries.push(entry)
        return
      }

      if (isDoaEntry(entry)) {
        flatEntries.push(entry)
      }
    })

    if (flatEntries.length > 0) {
      const items = flatEntries
        .map((entry) =>
          normalizeDoaItem(entry, currentIndex++, categoryId, categoryLabel, null, null)
        )
        .filter((item): item is DoaItem => item !== null)

      subCategories.unshift({
        id: DEFAULT_SUBCATEGORY_ID,
        label: categoryLabel,
        items,
        totalCount: items.length,
        isDefault: true,
      })
    }

    const items = subCategories.flatMap((subCategory) => subCategory.items)

    return [
      {
        id: categoryId,
        label: categoryLabel,
        icon: CATEGORY_ICONS[categoryId] ?? '\u{1F4D6}',
        items,
        subCategories,
        totalCount: items.length,
        hasStructuredSections:
          subCategories.length > 1 || subCategories.some((subCategory) => !subCategory.isDefault),
        opensDirectly: containsDirectEntries,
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
            subCategoryLabel: doa.subCategoryLabel,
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
