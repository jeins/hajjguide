import { cn } from '@/utils/cn'

import type { JadwalDay } from '../types/jadwalHaji.types'

const ARABIC_DAY_NAMES: Record<string, string> = {
  'Hari Tarwiyah':
    '\u064a\u064e\u0648\u0652\u0645\u064f \u0627\u0644\u062a\u064e\u0651\u0631\u0652\u0648\u0650\u064a\u064e\u0629',
  'Hari Arafah': '\u064a\u064e\u0648\u0652\u0645\u064f \u0639\u064e\u0631\u064e\u0641\u064e\u0629',
  'Hari Nahr (Idul Adha)':
    '\u064a\u064e\u0648\u0652\u0645\u064f \u0627\u0644\u0646\u064e\u0651\u062d\u0652\u0631',
  'Hari Tasyriq 1':
    '\u0623\u064e\u064a\u064e\u0651\u0627\u0645\u064f \u0627\u0644\u062a\u064e\u0651\u0634\u0652\u0631\u0650\u064a\u0642',
  'Hari Tasyriq 2':
    '\u0623\u064e\u064a\u064e\u0651\u0627\u0645\u064f \u0627\u0644\u062a\u064e\u0651\u0634\u0652\u0631\u0650\u064a\u0642',
  'Hari Tasyriq 3':
    '\u0623\u064e\u064a\u064e\u0651\u0627\u0645\u064f \u0627\u0644\u062a\u064e\u0651\u0634\u0652\u0631\u0650\u064a\u0642',
}

interface DayHeaderProps {
  day: JadwalDay
}

export function DayHeader({ day }: DayHeaderProps) {
  const arabicName = ARABIC_DAY_NAMES[day.name] ?? day.arabicName ?? ''

  return (
    <section className="day-header mt-15 rounded-[20px] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-[14px] shadow-[var(--shadow-card)]">
      <div className="mb-1 flex items-baseline justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="inline-flex flex-shrink-0 rounded-full bg-[var(--color-primary-light)] px-2 py-0.5 text-xs font-medium text-[var(--color-primary)]">
            {day.date}
          </span>
          <h2 className="truncate text-base leading-[1.3] font-bold text-[var(--color-text)]">
            {day.name}
          </h2>
        </div>
        {arabicName ? (
          <span className="arabic-text flex-shrink-0 text-[15px] text-[var(--color-primary)] opacity-70">
            {arabicName}
          </span>
        ) : null}
      </div>

      <p className="mb-2 text-[13px] leading-[1.4] text-[var(--color-text-muted)]">
        {day.description}
      </p>

      <div className="flex items-center gap-1.5">
        <div className="flex gap-1" aria-hidden="true">
          {day.steps.map((step, index) => (
            <span
              key={`${day.name}-${step.index}`}
              className={cn(
                'h-[5px] w-[5px] rounded-full bg-[var(--color-primary)]',
                index === 0 ? 'opacity-100' : 'opacity-50'
              )}
            />
          ))}
        </div>
        <span className="text-[11px] font-semibold tracking-[0.05em] text-[var(--color-text-faint)] uppercase">
          {day.steps.length} aktivitas
        </span>
      </div>
    </section>
  )
}
