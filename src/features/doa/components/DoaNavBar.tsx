import { ChevronLeft, ChevronRight } from 'lucide-react'

import { cn } from '@/utils/cn'

interface DoaNavBarProps {
  currentIndex: number
  totalCount: number
  onPrevious: () => void
  onNext: () => void
}

export function DoaNavBar({
  currentIndex,
  totalCount,
  onPrevious,
  onNext,
}: DoaNavBarProps) {
  const isFirst = currentIndex <= 0
  const isLast = currentIndex >= totalCount - 1

  return (
    <div className="doa-nav-bar sticky bottom-0 z-10 -mx-4 mt-6 rounded-t-[24px] px-5 pb-[calc(var(--safe-area-bottom)+0.75rem)] pt-3 shadow-[var(--shadow-nav)]">
      <button
        type="button"
        className="doa-nav-btn"
        onClick={onPrevious}
        disabled={isFirst}
        aria-label="Doa sebelumnya"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <span className="font-mono text-sm font-medium text-[var(--color-text-muted)]">
        {currentIndex + 1} / {totalCount}
      </span>

      <button
        type="button"
        className={cn('doa-nav-btn', isLast && 'opacity-80')}
        onClick={onNext}
        disabled={isLast}
        aria-label="Doa berikutnya"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  )
}
