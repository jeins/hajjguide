import { useEffect, useMemo, useState } from 'react'

import { usePrayerTime } from '@/features/home/hooks/usePrayerTime'

import { ActivityCard } from '../components/ActivityCard'
import { DayHeader } from '../components/DayHeader'
import { DaySelector } from '../components/DaySelector'
import type { JadwalDay } from '../types/jadwalHaji.types'

interface JadwalHajiViewProps {
  days: JadwalDay[]
}

function parseHijriLabel(label: string): { day: number; month: string } | null {
  const parts = label.trim().split(' ')

  if (parts.length < 4) {
    return null
  }

  const day = Number.parseInt(parts[0] ?? '', 10)
  const month = parts.slice(1, parts.length - 2).join(' ')

  if (Number.isNaN(day) || !month) {
    return null
  }

  return { day, month }
}

function isDzulhijjah(month: string): boolean {
  const normalizedMonth = month.toLowerCase()

  return normalizedMonth.includes('hijjah') || normalizedMonth.includes('hijja')
}

function extractDayNumber(dateStr: string): number {
  return Number.parseInt(dateStr.split(' ')[0] ?? '', 10)
}

function getInitialDayIndex(days: JadwalDay[], hijriDateLabel: string): number {
  if (!hijriDateLabel) {
    return 0
  }

  const parsed = parseHijriLabel(hijriDateLabel)

  if (!parsed) {
    return 0
  }

  const { day, month } = parsed

  if (!isDzulhijjah(month)) {
    return 0
  }

  if (day < 8 || day > 13) {
    return 0
  }

  const matchIndex = days.findIndex((currentDay) => extractDayNumber(currentDay.date) === day)

  return matchIndex !== -1 ? matchIndex : 0
}

export function JadwalHajiView({ days }: JadwalHajiViewProps) {
  const { hijriDateLabel } = usePrayerTime()
  const initialIndex = useMemo(
    () => getInitialDayIndex(days, hijriDateLabel),
    [days, hijriDateLabel]
  )
  const [selectedDayIndex, setSelectedDayIndex] = useState(initialIndex)
  const [openStepIndices, setOpenStepIndices] = useState<Set<number>>(new Set())

  useEffect(() => {
    setOpenStepIndices(new Set())
  }, [selectedDayIndex])

  const activeDay = useMemo(
    () => days[selectedDayIndex] ?? days[0] ?? null,
    [days, selectedDayIndex]
  )

  if (!activeDay) {
    return null
  }

  return (
    <div className="page-content--no-top-padding pb-4">
      <DaySelector days={days} activeIndex={selectedDayIndex} onSelect={setSelectedDayIndex} />
      <div className="mt-3">
        <DayHeader key={selectedDayIndex} day={activeDay} />
      </div>

      <div key={`timeline-${selectedDayIndex}`} className="mt-4 space-y-0">
        {activeDay.steps.map((step, index) => (
          <ActivityCard
            key={`${activeDay.date}-${step.index}`}
            step={step}
            isOpen={openStepIndices.has(step.index)}
            isLast={index === activeDay.steps.length - 1}
            onToggle={() =>
              setOpenStepIndices((current) => {
                const next = new Set(current)

                if (next.has(step.index)) {
                  next.delete(step.index)
                } else {
                  next.add(step.index)
                }

                return next
              })
            }
          />
        ))}
      </div>
    </div>
  )
}
