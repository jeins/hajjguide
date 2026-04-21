import { ChevronRight, Video } from 'lucide-react'

import { Card } from '@/components/ui'

interface VideoSubCategoryCardProps {
  label: string
  videoCount: number
  onClick: () => void
}

export function VideoSubCategoryCard({
  label,
  videoCount,
  onClick,
}: VideoSubCategoryCardProps) {
  return (
    <Card pressable onClick={onClick}>
      <div className="flex items-center gap-4">
        <div className="category-icon-circle text-[var(--color-primary)]">
          <Video className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1 space-y-1">
          <p className="truncate text-base font-semibold text-[var(--color-text)]">{label}</p>
          <p className="text-sm text-[var(--color-text-muted)]">{videoCount} Video</p>
        </div>
        <ChevronRight className="h-5 w-5 text-[var(--color-text-faint)]" />
      </div>
    </Card>
  )
}
