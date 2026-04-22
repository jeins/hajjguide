import { useMemo } from 'react'

import { useJsonCache } from '@/hooks/useJsonCache'

import type {
  JadwalData,
  JadwalDay,
  JadwalStep,
  RawJadwalDay,
  RawJadwalStep,
} from '../types/jadwalHaji.types'

function normalizeStep(step: RawJadwalStep, index: number): JadwalStep {
  return {
    index,
    title: step.title,
    time: step.time,
    place: step.place,
    details: step.details,
  }
}

function extractDayNumber(date: string): number {
  const parsed = Number.parseInt(date.split(' ')[0] ?? '', 10)

  return Number.isNaN(parsed) ? 0 : parsed
}

function normalizeDay(day: RawJadwalDay, index: number): JadwalDay {
  return {
    index,
    date: day.date,
    dayNumber: extractDayNumber(day.date),
    name: day.name,
    description: day.description,
    steps: (day.steps ?? []).map((step, stepIndex) => normalizeStep(step, stepIndex)),
  }
}

function normalizeJadwalData(rawData: RawJadwalDay[] | null): JadwalData | null {
  if (!rawData) {
    return null
  }

  const days = rawData.map((day, index) => normalizeDay(day, index))

  return {
    days,
    totalDays: days.length,
  }
}

interface UseJadwalHajiDataReturn {
  data: JadwalData | null
  isLoading: boolean
  error: 'offline-no-cache' | 'fetch-failed' | null
  isOffline: boolean
  refresh: () => Promise<void>
}

export function useJadwalHajiData(): UseJadwalHajiDataReturn {
  const { data, isLoading, error, isOffline, refresh } = useJsonCache<RawJadwalDay[]>(
    'jadwal-haji',
    '/data/jadwalHaji.json'
  )

  const normalizedData = useMemo(() => normalizeJadwalData(data), [data])

  return {
    data: normalizedData,
    isLoading,
    error,
    isOffline,
    refresh,
  }
}
