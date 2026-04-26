import {
  BookOpen,
  Building2,
  Check,
  CheckSquare,
  HandCoins,
  HeartHandshake,
  Moon,
  Repeat,
  Star,
  Sun,
  Sunrise,
  Sunset,
  type LucideIcon,
} from 'lucide-react'

import { cn } from '@/utils/cn'

import type { AmalanItem } from '../types/amalan.types'

interface AmalanCardProps {
  item: AmalanItem
  isChecked: boolean
  onToggle: (id: string) => void
}

const CATEGORY_LABELS: Record<AmalanItem['category'], string> = {
  shalat: 'Shalat sunnah',
  dzikir: 'Dzikir',
  ibadah: 'Ibadah',
}

const ICONS: Record<string, LucideIcon> = {
  HeartHandshake,
  Moon,
  Star,
  Sunrise,
  Sun,
  BookOpen,
  HandCoins,
  Sunset,
  Repeat,
  Building2,
}

export function AmalanCard({ item, isChecked, onToggle }: AmalanCardProps) {
  const Icon = ICONS[item.icon] ?? CheckSquare

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={isChecked}
      aria-label={`${isChecked ? 'Batalkan' : 'Tandai selesai'} ${item.label}`}
      onClick={() => onToggle(item.id)}
      className={cn(
        'flex w-full items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] px-4 py-3 text-left shadow-[var(--shadow-card)] transition-all duration-200 ease-out active:scale-[0.99]',
        isChecked
          ? 'bg-[var(--color-primary-light)]'
          : 'bg-[var(--color-surface)] hover:border-[color:color-mix(in_srgb,var(--color-primary)_20%,var(--color-border)_80%)]'
      )}
    >
      <div
        className={cn(
          'flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-primary-light)] text-[var(--color-primary)] transition-opacity duration-200',
          isChecked && 'opacity-50'
        )}
      >
        <Icon className="h-5 w-5" />
      </div>

      <div className="min-w-0 flex-1">
        <p
          className={cn(
            'text-sm font-semibold text-[var(--color-text)] transition-colors duration-200',
            isChecked && 'text-[var(--color-text-muted)] line-through'
          )}
        >
          {item.label}
        </p>
        <p className="mt-1 text-[11px] capitalize text-[var(--color-text-muted)]">
          {CATEGORY_LABELS[item.category]}
        </p>
      </div>

      <span
        className={cn(
          'flex min-h-11 min-w-11 items-center justify-center rounded-full transition-all duration-200'
        )}
      >
        <span
          className={cn(
            'flex h-6 w-6 items-center justify-center rounded-full border-2 transition-all duration-200',
            isChecked
              ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white'
              : 'border-[var(--color-border)] bg-transparent text-transparent'
          )}
        >
          <Check className="h-3.5 w-3.5" strokeWidth={3} />
        </span>
      </span>
    </button>
  )
}
