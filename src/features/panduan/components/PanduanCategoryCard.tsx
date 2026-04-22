import { ChevronRight } from 'lucide-react'

import { Badge, Card } from '@/components/ui'
import { cn } from '@/utils/cn'

interface PanduanCategoryCardProps {
  icon: string
  label: string
  description: string
  count: number
  accentClassName: string
  onClick: () => void
}

export function PanduanCategoryCard({
  icon,
  label,
  description,
  count,
  accentClassName,
  onClick,
}: PanduanCategoryCardProps) {
  return (
    <Card pressable onClick={onClick} className="transition-colors hover:bg-[var(--color-surface-2)]/30">
      <div className="flex items-center gap-3">
        <div
          className={cn(
            'flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl text-2xl',
            accentClassName
          )}
        >
          <span aria-hidden="true">{icon}</span>
        </div>
        <div className="min-w-0 flex-1 space-y-1">
          <p className="text-base font-semibold tracking-[-0.02em] text-[var(--color-text)]">
            {label}
          </p>
          <p className="truncate text-sm leading-6 text-[var(--color-text-muted)]">{description}</p>
        </div>
        <div className="flex flex-shrink-0 items-center gap-2">
          <Badge>{count}</Badge>
          <ChevronRight className="h-4 w-4 text-[var(--color-text-faint)]" />
        </div>
      </div>
    </Card>
  )
}
