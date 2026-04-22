import { useMemo } from 'react'

import { useJsonCache } from '@/hooks/useJsonCache'

import type {
  BarangItem,
  LaranganItem,
  PanduanData,
  PanduanRitual,
  RawBarangItem,
  RawLaranganItem,
  RawPanduanCategoryEntry,
  RawPanduanRitualContent,
  RawPanduanStep,
} from '../types/panduan.types'

function normalizeStep(step: RawPanduanStep) {
  return {
    title: step.title,
    description: step.description,
  }
}

function normalizeRitual(
  id: string,
  content: RawPanduanRitualContent,
  index: number
): PanduanRitual | null {
  if (!id || !content) {
    return null
  }

  return {
    id,
    index,
    title: content.title,
    subtitle: content.subtitle,
    description: content.description,
    steps: (content.steps ?? []).map(normalizeStep),
    arabicTitle: content.arabicTitle,
    tips: content.tips,
    location: content.location,
  }
}

function normalizeLaranganItem(
  item: RawLaranganItem,
  index: number
): LaranganItem {
  return {
    index,
    title: item.title,
    target: item.target,
    description: item.description,
    arabicTitle: item.arabicTitle,
    denda: item.denda,
  }
}

function normalizeBarangItem(item: RawBarangItem, index: number): BarangItem {
  return {
    index,
    title: item.title,
    description: item.description,
  }
}

function normalizePanduanData(rawData: RawPanduanCategoryEntry[] | null): PanduanData | null {
  if (!rawData) {
    return null
  }

  const panduanUmrah =
    rawData
      .flatMap((entry) => entry.panduanUmrah ?? [])
      .flatMap((entry) =>
        Object.entries(entry).map(([id, content]) => ({
          id,
          content,
        }))
      )
      .map(({ id, content }, index) => normalizeRitual(id, content, index))
      .filter((entry): entry is PanduanRitual => entry !== null) ?? []

  const laranganIhram =
    rawData
      .flatMap((entry) => entry.laranganIhram ?? [])
      .map((item, index) => normalizeLaranganItem(item, index)) ?? []

  const barangKoperBesar =
    rawData
      .flatMap((entry) => entry.barangKoperBesar ?? [])
      .map((item, index) => normalizeBarangItem(item, index)) ?? []

  const barangKoperKecil =
    rawData
      .flatMap((entry) => entry.barangKoperKecil ?? [])
      .map((item, index) => normalizeBarangItem(item, index)) ?? []

  return {
    panduanUmrah,
    laranganIhram,
    barangKoperBesar,
    barangKoperKecil,
  }
}

interface UsePanduanDataReturn {
  data: PanduanData | null
  isLoading: boolean
  error: 'offline-no-cache' | 'fetch-failed' | null
  isOffline: boolean
  refresh: () => Promise<void>
}

export function usePanduanData(): UsePanduanDataReturn {
  const { data, isLoading, error, isOffline, refresh } = useJsonCache<RawPanduanCategoryEntry[]>(
    'panduan',
    '/data/panduan.json'
  )

  const normalizedData = useMemo(() => normalizePanduanData(data), [data])

  return {
    data: normalizedData,
    isLoading,
    error,
    isOffline,
    refresh,
  }
}
