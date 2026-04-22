import { useEffect, useMemo, useState } from 'react'

import { ActivityCard } from '../components/ActivityCard'
import { DayHeader } from '../components/DayHeader'
import { DaySelector } from '../components/DaySelector'
import type { JadwalDay } from '../types/jadwalHaji.types'

interface JadwalHajiViewProps {
  days: JadwalDay[]
}

export function JadwalHajiView({ days }: JadwalHajiViewProps) {
  const [selectedDayIndex, setSelectedDayIndex] = useState(0)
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
