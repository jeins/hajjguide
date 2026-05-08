import { useRef } from 'react'

import { DoaContent } from '../components/DoaContent'
import { DoaNavBar } from '../components/DoaNavBar'
import type { DoaCategory, DoaItem } from '../types/doa.types'

interface DoaDetailViewProps {
  category: DoaCategory
  item: DoaItem
  onNavigate: (index: number) => void
}

export function DoaDetailView({ category, item, onNavigate }: DoaDetailViewProps) {
  const touchStartXRef = useRef<number | null>(null)
  const arabicFontSize = 26

  return (
    <div
      className="relative min-h-full pb-[calc(6.5rem+var(--safe-area-bottom))]"
      onTouchStart={(event) => {
        touchStartXRef.current = event.touches[0]?.clientX ?? null
      }}
      onTouchEnd={(event) => {
        const touchStartX = touchStartXRef.current
        const touchEndX = event.changedTouches[0]?.clientX ?? null

        if (touchStartX === null || touchEndX === null) {
          return
        }

        const deltaX = touchEndX - touchStartX

        if (deltaX <= -60 && item.index < category.totalCount - 1) {
          onNavigate(item.index + 1)
        }

        if (deltaX >= 60 && item.index > 0) {
          onNavigate(item.index - 1)
        }
      }}
    >
      <div className="space-y-5">
        <DoaContent item={item} fontSize={arabicFontSize} />
      </div>

      <DoaNavBar
        currentIndex={item.index}
        totalCount={category.totalCount}
        onPrevious={() => onNavigate(item.index - 1)}
        onNext={() => onNavigate(item.index + 1)}
      />
    </div>
  )
}
