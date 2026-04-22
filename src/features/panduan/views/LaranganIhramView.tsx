import { Search, SearchX, X } from 'lucide-react'
import { useMemo, useState } from 'react'

import { Card, EmptyState } from '@/components/ui'

import { LaranganCard } from '../components/LaranganCard'
import { TargetFilterBar } from '../components/TargetFilterBar'
import type { LaranganItem, LaranganTarget } from '../types/panduan.types'

type FilterValue = LaranganTarget | 'Semua'

interface LaranganIhramViewProps {
  items: LaranganItem[]
}

export function LaranganIhramView({ items }: LaranganIhramViewProps) {
  const [query, setQuery] = useState('')
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [activeFilter, setActiveFilter] = useState<FilterValue>('Semua')

  const counts = useMemo(
    () => ({
      Semua: items.length,
      Pria: items.filter((item) => item.target === 'Pria').length,
      Wanita: items.filter((item) => item.target === 'Wanita').length,
    }),
    [items]
  )

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase()

    return items.filter((item) => {
      const matchesFilter = activeFilter === 'Semua' || item.target === activeFilter
      const matchesQuery = !normalizedQuery || item.title.toLocaleLowerCase().includes(normalizedQuery)

      return matchesFilter && matchesQuery
    })
  }, [activeFilter, items, query])

  return (
    <div className="space-y-4 pb-4">
      <section className="-mx-4 overflow-hidden rounded-b-[var(--radius-xl)] bg-[linear-gradient(135deg,#991b1b_0%,#dc2626_100%)] px-4 py-6 text-white shadow-[var(--shadow-card)]">
        <div className="space-y-2">
          <p className="text-[22px] font-bold leading-tight tracking-[-0.03em]">
            Larangan Ihram
          </p>
          <p className="max-w-[34ch] text-sm leading-6 text-white/80">
            Panduan ringkas tentang tindakan yang perlu dihindari selama berada dalam keadaan
            ihram.
          </p>
        </div>
      </section>

      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-faint)]" />
        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Cari larangan..."
          className="h-12 w-full rounded-[16px] border border-[var(--color-border)] bg-[var(--color-surface)] px-11 pr-11 text-sm text-[var(--color-text)] shadow-[var(--shadow-card)] outline-none transition-colors focus:border-[var(--color-primary)]"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-text-faint)]"
            aria-label="Hapus pencarian"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      <TargetFilterBar
        activeFilter={activeFilter}
        counts={counts}
        onChange={(value) => {
          setActiveFilter(value)
          setOpenIndex(null)
        }}
      />

      {filteredItems.length === 0 ? (
        <Card>
          <EmptyState
            icon={<SearchX className="h-6 w-6" />}
            title="Larangan tidak ditemukan"
            description="Coba ganti kata kunci atau filter target."
          />
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredItems.map((item) => (
            <LaranganCard
              key={`${item.title}-${item.index}`}
              item={item}
              isOpen={openIndex === item.index}
              onToggle={() => setOpenIndex((current) => (current === item.index ? null : item.index))}
            />
          ))}
        </div>
      )}
    </div>
  )
}
