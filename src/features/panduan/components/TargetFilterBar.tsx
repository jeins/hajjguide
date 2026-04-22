import { cn } from '@/utils/cn'

import type { LaranganTarget } from '../types/panduan.types'

type FilterValue = LaranganTarget | 'Semua'

interface TargetFilterBarProps {
  activeFilter: FilterValue
  counts: Record<FilterValue, number>
  onChange: (value: FilterValue) => void
}

const filters: FilterValue[] = ['Semua', 'Pria', 'Wanita']

export function TargetFilterBar({ activeFilter, counts, onChange }: TargetFilterBarProps) {
  return (
    <div className="target-filter-bar -mx-4 px-4">
      {filters.map((filter) => {
        const isActive = filter === activeFilter

        return (
          <button
            key={filter}
            type="button"
            onClick={() => onChange(filter)}
            className={cn('filter-pill', isActive && 'filter-pill--active')}
          >
            {filter} ({counts[filter]})
          </button>
        )
      })}
    </div>
  )
}
