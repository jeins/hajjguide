import type { ReactNode } from 'react'

import { cn } from '@/utils/cn'

interface BadgeProps {
  className?: string
  variant?: 'primary' | 'gold' | 'muted'
  children: ReactNode
}

const badgeVariants = {
  primary: 'bg-[var(--color-primary-light)] text-[var(--color-primary)]',
  gold: 'bg-[var(--color-gold-light)] text-[var(--color-gold)]',
  muted: 'bg-[var(--color-surface-2)] text-[var(--color-text-muted)]',
}

export function Badge({ className, variant = 'primary', children }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold',
        badgeVariants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
