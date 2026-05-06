import { BookMarked, ChevronRight } from 'lucide-react'

import { Badge, Card } from '@/components/ui'

import type { DoaCategory, DoaItem, DoaSubCategory } from '../types/doa.types'

interface DoaListViewProps {
  category: DoaCategory
  onSelect: (index: number) => void
}

interface DoaJourneyCardProps {
  item: DoaItem
  showSectionHint: boolean
  onSelect: (index: number) => void
}

interface DoaSubCategoryCardProps {
  subCategory: DoaSubCategory
  onSelect: (index: number) => void
}

function DoaJourneyCard({ item, showSectionHint, onSelect }: DoaJourneyCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item.index)}
      className="group flex w-full items-center gap-4 rounded-[28px] border border-[color:color-mix(in_srgb,var(--color-gold)_18%,var(--color-border)_82%)] bg-[color:color-mix(in_srgb,var(--color-surface)_92%,var(--color-gold-light)_8%)] px-4 py-4 text-left shadow-[var(--shadow-card)] transition-all duration-200 active:scale-[0.99] active:bg-[color:color-mix(in_srgb,var(--color-surface)_84%,var(--color-gold-light)_16%)]"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--color-gold-light)] text-[var(--color-gold)]">
        <BookMarked className="h-5 w-5" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-base font-semibold tracking-[-0.01em] text-[var(--color-text)]">
          {item.doaName}
        </p>
        <p className="mt-1 text-sm leading-6 text-[var(--color-text-muted)]">
          {showSectionHint && item.subCategoryLabel
            ? `Bagian ${item.subCategoryLabel}`
            : 'Buka bacaan Arab, latin, dan detail doa'}
        </p>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-2">
        <span className="rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-[var(--color-text-faint)] shadow-[0_0_0_1px_rgba(0,0,0,0.04)]">
          {item.index + 1}
        </span>
        <ChevronRight className="h-5 w-5 text-[var(--color-text-faint)] transition-transform duration-200 group-active:translate-x-0.5" />
      </div>
    </button>
  )
}

function DoaSubCategoryCard({ subCategory, onSelect }: DoaSubCategoryCardProps) {
  const firstItem = subCategory.items[0]

  if (!firstItem) {
    return null
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(firstItem.index)}
      className="group flex w-full items-center gap-4 rounded-[28px] border border-[color:color-mix(in_srgb,var(--color-primary)_14%,var(--color-border)_86%)] bg-[color:color-mix(in_srgb,var(--color-surface)_94%,var(--color-primary-light)_6%)] px-4 py-4 text-left shadow-[var(--shadow-card)] transition-all duration-200 active:scale-[0.99]"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)]">
        <BookMarked className="h-5 w-5" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-base font-semibold tracking-[-0.01em] text-[var(--color-text)]">
          {subCategory.label}
        </p>
        <p className="mt-1 text-sm leading-6 text-[var(--color-text-muted)]">
          Buka dari doa pertama pada bagian ini
        </p>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-2">
        <span className="rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-[var(--color-text-faint)] shadow-[0_0_0_1px_rgba(0,0,0,0.04)]">
          {subCategory.totalCount} doa
        </span>
        <ChevronRight className="h-5 w-5 text-[var(--color-text-faint)] transition-transform duration-200 group-active:translate-x-0.5" />
      </div>
    </button>
  )
}

export function DoaListView({ category, onSelect }: DoaListViewProps) {
  const visibleSubCategories = category.subCategories.filter(
    (subCategory) => subCategory.totalCount > 0
  )
  const showSectionHeaders =
    category.hasStructuredSections &&
    visibleSubCategories.some((subCategory) => !subCategory.isDefault)

  return (
    <div className="space-y-4 pb-4">
      <Card className="overflow-hidden border-[color:color-mix(in_srgb,var(--color-gold)_16%,transparent)] bg-[linear-gradient(160deg,_rgba(255,255,255,0.98)_0%,_rgba(253,246,220,0.75)_100%)]">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-2">
              <Badge variant="gold">Panduan Berurutan</Badge>
              <p className="text-lg font-bold tracking-[-0.02em] text-[var(--color-text)]">
                {category.label}
              </p>
              <p className="text-sm leading-6 text-[var(--color-text-muted)]">
                Susunan doa berdasarkan alur ibadah.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge>{category.totalCount} doa</Badge>
            {showSectionHeaders ? (
              <Badge variant="muted">{visibleSubCategories.length} tahapan</Badge>
            ) : null}
          </div>
        </div>
      </Card>

      <div className="space-y-5">
        {showSectionHeaders
          ? visibleSubCategories
              .filter((subCategory) => !subCategory.isDefault)
              .map((subCategory) => (
                <DoaSubCategoryCard
                  key={subCategory.id}
                  subCategory={subCategory}
                  onSelect={onSelect}
                />
              ))
          : visibleSubCategories.map((subCategory) => (
              <section key={subCategory.id} className="space-y-3">
                <div className="space-y-3">
                  {subCategory.items.map((item) => (
                    <DoaJourneyCard
                      key={item.id}
                      item={item}
                      showSectionHint={!showSectionHeaders}
                      onSelect={onSelect}
                    />
                  ))}
                </div>
              </section>
            ))}
      </div>
    </div>
  )
}
