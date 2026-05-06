import { useMemo } from 'react'

import { useJsonCache } from '@/hooks/useJsonCache'

import type {
  RawZiarahPlace,
  RawZiarahResponse,
  ZiarahCity,
  ZiarahData,
  ZiarahPlace,
} from '../types/ziarah.types'
import { generateZiarahId, inferPlaceType } from '../utils/ziarahUtils'

interface UseZiarahDataReturn {
  data: ZiarahData | null
  isLoading: boolean
  error: string | null
  isOffline: boolean
  refresh: () => Promise<void>
}

function isRawPlace(value: unknown): value is RawZiarahPlace {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const place = value as Record<string, unknown>

  return (
    typeof place.placeName === 'string' &&
    typeof place.direction === 'string' &&
    typeof place.description === 'string'
  )
}

function normalizePlaces(entries: unknown[], city: ZiarahCity): ZiarahPlace[] {
  return entries.map((entry, index) => {
    if (!isRawPlace(entry)) {
      throw new Error('Format lokasi ziarah tidak valid.')
    }

    return {
      id: generateZiarahId(entry.placeName, index),
      index,
      city,
      placeName: entry.placeName,
      direction: entry.direction,
      hasDirection: entry.direction !== '',
      description: entry.description,
      placeType: inferPlaceType(entry.placeName),
    }
  })
}

function normalizeZiarahData(raw: RawZiarahResponse | null): ZiarahData | null {
  if (!raw) {
    return null
  }

  if (!Array.isArray(raw.makkah) || !Array.isArray(raw.madinah)) {
    throw new Error('Struktur ziarah harus memiliki daftar makkah dan madinah.')
  }

  const makkah = normalizePlaces(raw.makkah, 'makkah')
  const madinah = normalizePlaces(raw.madinah, 'madinah')

  return {
    makkah,
    madinah,
    totalMakkah: makkah.length,
    totalMadinah: madinah.length,
  }
}

function getErrorMessage(error: 'offline-no-cache' | 'fetch-failed' | null): string | null {
  if (error === 'offline-no-cache') {
    return 'Tidak ada koneksi dan data ziarah belum tersimpan offline.'
  }

  if (error === 'fetch-failed') {
    return 'Data ziarah belum bisa dimuat saat ini.'
  }

  return null
}

export function useZiarahData(): UseZiarahDataReturn {
  const {
    data: rawData,
    error: cacheError,
    isLoading,
    isOffline,
    refresh,
  } = useJsonCache<RawZiarahResponse>('ziarah', '/data/ziarah.json')

  const normalizationResult = useMemo(() => {
    try {
      return {
        data: normalizeZiarahData(rawData),
        error: null,
      }
    } catch (error) {
      return {
        data: null,
        error: error instanceof Error ? error.message : 'Format data ziarah tidak valid.',
      }
    }
  }, [rawData])

  return {
    data: normalizationResult.data,
    isLoading,
    error: normalizationResult.error ?? getErrorMessage(cacheError),
    isOffline,
    refresh,
  }
}
