import type { ReactNode } from 'react'

import { cn } from '@/utils/cn'

export interface CardProps {
  className?: string
  onClick?: () => void
  pressable?: boolean
  children: ReactNode
}

export function Card({ className, onClick, pressable = false, children }: CardProps) {
  const classes = cn(
    'rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)] transition-transform duration-200',
    (pressable || onClick) && 'active:scale-[0.985]',
    className
  )

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={cn(classes, 'w-full text-left')}>
        {children}
      </button>
    )
  }

  return <div className={classes}>{children}</div>
}
