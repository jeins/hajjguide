import { SearchX } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import { Badge, Card, EmptyState } from '@/components/ui'

import { CategoryCard } from '../components/CategoryCard'
import { DoaSearchBar } from '../components/DoaSearchBar'
import type { DoaCategory, DoaSearchResult } from '../types/doa.types'

interface DoaCategoryViewProps {
  categories: DoaCategory[]
  searchDoa: (query: string) => DoaSearchResult[]
}

export function DoaCategoryView({ categories, searchDoa }: DoaCategoryViewProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const shouldFocusSearch = new URLSearchParams(location.search).get('focus') === 'search'

    if (shouldFocusSearch) {
      inputRef.current?.focus()
    }
  }, [location.search])

  useEffect(() => {
    const handleFocusSearch = () => inputRef.current?.focus()

    window.addEventListener('doa:focus-search', handleFocusSearch)

    return () => {
      window.removeEventListener('doa:focus-search', handleFocusSearch)
    }
  }, [])

  const results = useMemo(() => searchDoa(query), [query, searchDoa])
  const isSearching = query.trim().length > 0

  return (
    <div className="space-y-4 pb-4">
      <DoaSearchBar
        value={query}
        inputRef={inputRef}
        onChange={setQuery}
        onClear={() => {
          setQuery('')
          inputRef.current?.focus()
        }}
      />

      {isSearching ? (
        results.length > 0 ? (
          <div className="space-y-3">
            {results.map((result) => (
              <Card
                key={`${result.categoryId}-${result.doa.id}`}
                pressable
                onClick={() => navigate(`/doa/${result.categoryId}/${result.doa.index}`)}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="muted">{result.categoryLabel}</Badge>
                    {result.subCategoryLabel ? (
                      <Badge variant="gold">{result.subCategoryLabel}</Badge>
                    ) : null}
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[var(--color-text)]">
                        {result.doa.doaName}
                      </p>
                      <p className="mt-1 line-clamp-2 text-sm leading-6 text-[var(--color-text-muted)]">
                        {result.doa.latin}
                      </p>
                    </div>
                    <span className="font-mono text-sm text-[var(--color-text-faint)]">
                      {result.doa.index + 1}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <EmptyState
              icon={<SearchX className="h-6 w-6" />}
              title="Tidak ditemukan doa"
              description={`Tidak ditemukan doa untuk "${query.trim()}".`}
            />
          </Card>
        )
      ) : (
        <div className="space-y-3">
          <Card className="bg-[linear-gradient(145deg,_rgba(1,105,111,1)_0%,_rgba(39,139,145,0.92)_100%)] text-white">
            <div className="space-y-2">
              <Badge className="bg-white/16 text-white" variant="gold">
                Jelajahi koleksi
              </Badge>
              <p className="text-lg font-bold tracking-[-0.02em]">Doa & Dzikir</p>
              <p className="text-sm leading-6 text-white/80">
                Pilih kategori untuk membuka daftar doa.
              </p>
            </div>
          </Card>

          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              icon={category.icon}
              label={category.label}
              totalCount={category.totalCount}
              onClick={() =>
                navigate(
                  category.hasStructuredSections || !category.opensDirectly || category.items.length === 0
                    ? `/doa/${category.id}`
                    : `/doa/${category.id}/0`
                )
              }
            />
          ))}

          {/* <Card className="bg-[var(--color-surface-2)]">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                <Sparkles className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-[var(--color-text)]">Pencarian instan</p>
                <p className="text-sm leading-6 text-[var(--color-text-muted)]">
                  Ketik nama doa atau transliterasinya, lalu buka langsung ke mode baca.
                </p>
              </div>
            </div>
          </Card> */}
        </div>
      )}
    </div>
  )
}
