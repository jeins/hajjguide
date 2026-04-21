import { ChevronRight } from 'lucide-react'

import { Card } from '@/components/ui'

interface CategoryCardProps {
  icon: string
  label: string
  totalCount: number
  onClick: () => void
}

export function CategoryCard({ icon, label, totalCount, onClick }: CategoryCardProps) {
  return (
    <Card
      pressable
      onClick={onClick}
      className="transition-all duration-200 active:bg-[var(--color-surface-2)]"
    >
      <div className="flex items-center gap-4">
        <div className="category-icon-circle">{icon}</div>
        <div className="min-w-0 flex-1 space-y-1">
          <p className="truncate text-base font-semibold text-[var(--color-text)]">{label}</p>
          <p className="text-sm text-[var(--color-text-muted)]">{totalCount} doa</p>
        </div>
        <ChevronRight className="h-5 w-5 text-[var(--color-text-faint)]" />
      </div>
    </Card>
  )
}
