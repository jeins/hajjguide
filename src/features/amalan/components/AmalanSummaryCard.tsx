import { ArrowRight, CheckSquare } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { cn } from '@/utils/cn'

import { useAmalanSession } from '../hooks/useAmalanSession'

interface AmalanSummaryCardProps {
  className?: string
}

export function AmalanSummaryCard({ className }: AmalanSummaryCardProps) {
  const navigate = useNavigate()
  const { completed, total, progress } = useAmalanSession()

  const remaining = Math.max(total - completed, 0)
  const percent = Math.round(progress * 100)
  const isComplete = completed === total && total > 0

  return (
    <button
      type="button"
      onClick={() => navigate('/amalan')}
      className={cn(
        'group relative block h-full min-h-32 w-full overflow-hidden rounded-[26px] border p-4 text-left shadow-[var(--shadow-card)] transition-all duration-200 active:scale-[0.98]',
        isComplete
          ? 'border-[#86efac] bg-[#f0fdf4]'
          : 'border-[var(--color-border)] bg-[var(--color-surface)]',
        className
      )}
    >
      <div className="absolute top-0 right-0 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(1,105,111,0.14)_0%,rgba(1,105,111,0)_68%)] blur-2xl transition-transform duration-300 group-hover:scale-110" />
      <div className="relative flex h-full flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-[var(--color-primary-light)] text-[var(--color-primary)]">
            <CheckSquare className="h-5 w-5" />
          </div>
          <span
            className={cn(
              'rounded-full px-2 py-0.5 text-[10px] font-semibold',
              isComplete
                ? 'bg-[#dcfce7] text-[#15803d]'
                : 'bg-[var(--color-primary-light)] text-[var(--color-primary)]'
            )}
          >
            {completed}/{total}
          </span>
        </div>

        <div className="mt-4 min-w-0">
          <p className="text-[15px] leading-[1.2] font-semibold tracking-[-0.02em] text-[var(--color-text)] sm:text-[17px]">
            Amalan Yaumiyah
          </p>

          <p
            className={cn(
              'mt-1.5 text-[13px] leading-[1.55]',
              isComplete ? 'text-[#15803d]' : 'text-[var(--color-text-muted)]'
            )}
          >
            {isComplete
              ? 'Semua amalan selesai hari ini.'
              : `${remaining} amalan tersisa hari ini`}
          </p>
        </div>

        <div className="mt-auto pt-5">
          <div className="h-1.5 overflow-hidden rounded-full bg-[var(--color-primary-light)]">
            <div
              className={cn(
                'h-full rounded-full transition-[width,background-color] duration-300 ease-out',
                isComplete ? 'bg-[var(--color-success)]' : 'bg-[var(--color-primary)]'
              )}
              style={{ width: `${percent}%` }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="text-[11px] font-medium text-[var(--color-text-faint)]">
              {percent}% selesai
            </span>
            <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--color-primary)]">
              Buka
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </div>
    </button>
  )
}
