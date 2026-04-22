import { Search, SearchX, X } from 'lucide-react'
import { useMemo, useState } from 'react'

import { Card, EmptyState } from '@/components/ui'

import { RitualAccordion } from '../components/RitualAccordion'
import type { PanduanRitual } from '../types/panduan.types'

interface PanduanUmrahViewProps {
  items: PanduanRitual[]
}

export function PanduanUmrahView({ items }: PanduanUmrahViewProps) {
  const [query, setQuery] = useState('')
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase()

    if (!normalizedQuery) {
      return items
    }

    return items.filter((item) => item.title.toLocaleLowerCase().includes(normalizedQuery))
  }, [items, query])

  return (
    <div className="space-y-4 pb-4">
      <section className="-mx-4 overflow-hidden rounded-b-[var(--radius-xl)] bg-[linear-gradient(135deg,var(--color-primary)_0%,#0c4e54_100%)] px-4 py-6 text-white shadow-[var(--shadow-card)]">
        <div className="space-y-2">
          <p className="text-[22px] leading-tight font-bold tracking-[-0.03em]">
            Umrah Step-by-Step
          </p>
          <p className="max-w-[34ch] text-sm leading-6 text-white/80">
            Panduan lengkap untuk melaksanakan rangkaian umrah dengan urutan yang jelas, mulai dari
            persiapan hingga penyelesaian ibadah.
          </p>
        </div>
      </section>

      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[var(--color-text-faint)]" />
        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Cari langkah..."
          className="h-12 w-full rounded-[16px] border border-[var(--color-border)] bg-[var(--color-surface)] px-11 pr-11 text-sm text-[var(--color-text)] shadow-[var(--shadow-card)] transition-colors outline-none focus:border-[var(--color-primary)]"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="absolute top-1/2 right-4 -translate-y-1/2 text-[var(--color-text-faint)]"
            aria-label="Hapus pencarian"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      {filteredItems.length === 0 ? (
        <Card>
          <EmptyState
            icon={<SearchX className="h-6 w-6" />}
            title="Panduan tidak ditemukan"
            description={`Tidak ditemukan panduan untuk "${query.trim()}".`}
          />
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredItems.map((ritual) => (
            <RitualAccordion
              key={ritual.id}
              ritual={ritual}
              isOpen={openIndex === ritual.index}
              onToggle={() =>
                setOpenIndex((current) => (current === ritual.index ? null : ritual.index))
              }
            />
          ))}
        </div>
      )}
    </div>
  )
}
