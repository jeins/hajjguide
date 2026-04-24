import { useEffect, useRef } from 'react'

import { cn } from '@/utils/cn'

import type { JadwalDay } from '../types/jadwalHaji.types'

function shortDayLabel(name: string): string {
  if (name.includes('Nahr')) {
    return 'IdAdha'
  }

  if (name.includes('Tarwiyah')) {
    return 'Tarw'
  }

  if (name.includes('Arafah')) {
    return 'Araf'
  }

  if (name.includes('Tasyriq 1')) {
    return 'Tasy1'
  }

  if (name.includes('Tasyriq 2')) {
    return 'Tasy2'
  }

  if (name.includes('Tasyriq 3')) {
    return 'Tasy3'
  }

  return name
    .replace(/^Hari\s+/i, '')
    .replace(/\(.*?\)/g, '')
    .trim()
}

interface DaySelectorProps {
  days: JadwalDay[]
  activeIndex: number
  onSelect: (index: number) => void
}

export function DaySelector({ days, activeIndex, onSelect }: DaySelectorProps) {
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([])

  useEffect(() => {
    const activeItem = itemRefs.current[activeIndex]

    if (activeItem) {
      activeItem.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      })
    }
  }, [activeIndex])

  return (
    <div className="no-scrollbar top-[calc(var(--top-bar-height)+var(--safe-area-top))] z-10 -mx-4 flex justify-center gap-2 overflow-x-auto border-b border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5">
      {days.map((day, index) => {
        const isActive = index === activeIndex

        return (
          <button
            key={`${day.date}-${index}`}
            ref={(element) => {
              itemRefs.current[index] = element
            }}
            type="button"
            onClick={() => onSelect(index)}
            className={cn(
              'flex min-w-[44px] flex-shrink-0 cursor-pointer flex-col items-center gap-0.5 rounded-[10px] px-2.5 py-1.5 text-center transition-all duration-200',
              isActive
                ? 'bg-[var(--color-primary)] text-white shadow-[0_2px_8px_rgba(1,105,111,0.25)]'
                : 'bg-transparent text-[var(--color-text-muted)]'
            )}
          >
            <span className="text-[16px] leading-none font-bold">{day.dayNumber}</span>
            <span className="max-w-[44px] text-center text-[9px] leading-[1.1] font-medium tracking-[0.01em] opacity-75">
              {shortDayLabel(day.name)}
            </span>
          </button>
        )
      })}
    </div>
  )
}
