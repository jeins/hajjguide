import { ChevronRight } from 'lucide-react'

import { cn } from '@/utils/cn'

interface DoaListItemProps {
  index: number
  title: string
  active?: boolean
  compact?: boolean
  onClick: () => void
}

export function DoaListItem({
  index,
  title,
  active = false,
  compact = false,
  onClick,
}: DoaListItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex w-full items-center gap-3 border-b border-[var(--color-divider)] text-left transition-colors duration-200 active:bg-[var(--color-primary-light)]/55',
        compact ? 'px-4 py-3' : 'px-1 py-4',
        active && 'border-l-4 border-l-[var(--color-primary)] bg-[var(--color-primary-light)]/45'
      )}
    >
      <span
        className={cn(
          'min-w-8 font-mono font-semibold',
          compact ? 'text-xs text-[var(--color-text-muted)]' : 'text-sm text-[var(--color-primary)]',
          active && 'text-[var(--color-primary)]'
        )}
      >
        {index + 1}
      </span>
      <span
        className={cn(
          'min-w-0 flex-1 truncate',
          compact ? 'text-sm font-medium' : 'text-base font-semibold',
          active ? 'text-[var(--color-primary)]' : 'text-[var(--color-text)]'
        )}
      >
        {title}
      </span>
      <ChevronRight
        className={cn(
          compact ? 'h-4 w-4' : 'h-5 w-5',
          active ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-faint)]'
        )}
      />
    </button>
  )
}
