import type { DoaCategory } from '../types/doa.types'

import { DoaListItem } from '../components/DoaListItem'

interface DoaListViewProps {
  category: DoaCategory
  onSelect: (index: number) => void
}

export function DoaListView({ category, onSelect }: DoaListViewProps) {
  return (
    <div className="space-y-4 pb-4">
      <div className="rounded-[var(--radius-xl)] bg-[var(--color-surface)] px-4 py-2 shadow-[var(--shadow-card)]">
        {category.items.map((item) => (
          <DoaListItem
            key={item.id}
            index={item.index}
            title={item.doaName}
            onClick={() => onSelect(item.index)}
          />
        ))}
      </div>
    </div>
  )
}
