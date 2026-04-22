import { CheckSquare, ChevronDown } from 'lucide-react'

import { cn } from '@/utils/cn'

interface PackingItemProps {
  title: string
  description: string
  isOpen: boolean
  onToggle: () => void
}

export function PackingItem({ title, description, isOpen, onToggle }: PackingItemProps) {
  return (
    <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)]">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center gap-3 px-4 py-4 text-left"
      >
        <CheckSquare className="h-5 w-5 flex-shrink-0 text-[var(--color-primary)]" />
        <p className="min-w-0 flex-1 text-sm font-semibold text-[var(--color-text)]">{title}</p>
        <ChevronDown
          className={cn(
            'h-4 w-4 flex-shrink-0 text-[var(--color-text-faint)] transition-transform duration-200',
            isOpen && 'rotate-180'
          )}
        />
      </button>
      <div
        className={cn(
          'grid transition-[grid-template-rows] duration-200 ease-out',
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        )}
      >
        <div className="overflow-hidden">
          <div className="border-t border-[var(--color-divider)] px-4 py-4">
            <p className="text-sm leading-7 text-[var(--color-text-muted)]">{description}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
