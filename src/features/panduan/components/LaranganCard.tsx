import { Ban, ChevronDown } from 'lucide-react'

import { cn } from '@/utils/cn'

import { DendaBlock } from './DendaBlock'
import { TargetBadge } from './TargetBadge'
import type { LaranganItem } from '../types/panduan.types'

interface LaranganCardProps {
  item: LaranganItem
  isOpen: boolean
  onToggle: () => void
}

export function LaranganCard({ item, isOpen, onToggle }: LaranganCardProps) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)] transition-all duration-200',
        isOpen && 'border-l-4 border-l-[var(--color-error)]'
      )}
    >
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-start gap-3 p-4 text-left"
      >
        <div className="mt-0.5 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-[rgba(220,38,38,0.08)] text-[var(--color-error)]">
          <Ban className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[var(--color-text)]">{item.title}</p>
            <TargetBadge target={item.target} />
          </div>
        </div>
        <ChevronDown
          className={cn(
            'mt-1 h-4 w-4 flex-shrink-0 text-[var(--color-text-faint)] transition-transform duration-200',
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
          <div className="space-y-3 border-t border-[var(--color-divider)] px-4 py-4">
            {item.arabicTitle ? (
              <p className="arabic-text text-center text-xl leading-[2.1] text-[var(--color-text)]">
                {item.arabicTitle}
              </p>
            ) : null}
            <p className="text-sm leading-6 text-[var(--color-text-muted)]">{item.description}</p>
            {item.denda ? <DendaBlock denda={item.denda} /> : null}
          </div>
        </div>
      </div>
    </div>
  )
}
