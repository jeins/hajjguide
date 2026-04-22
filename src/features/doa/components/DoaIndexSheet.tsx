import { List } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import { DoaListItem } from './DoaListItem'

import type { DoaCategory } from '../types/doa.types'

interface DoaIndexSheetProps {
  open: boolean
  category: DoaCategory | null
  activeIndex: number | null
  onClose: () => void
  onSelect: (index: number) => void
}

export function DoaIndexSheet({
  open,
  category,
  activeIndex,
  onClose,
  onSelect,
}: DoaIndexSheetProps) {
  const activeItemRef = useRef<HTMLButtonElement | null>(null)
  const touchStartYRef = useRef<number | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!open) {
      return
    }

    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (open) {
      activeItemRef.current?.scrollIntoView({ block: 'center' })
    }
  }, [activeIndex, open])

  const content = useMemo(() => {
    if (!mounted || !open || !category) {
      return null
    }

    return createPortal(
      <div
        className="fixed inset-0 z-[90] flex items-end justify-center bg-black/30 px-3 pb-0"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            onClose()
          }
        }}
      >
        <div
          className="max-h-[70dvh] w-full max-w-md rounded-t-[var(--radius-xl)] bg-[var(--color-surface)] shadow-[var(--shadow-modal)]"
          onTouchStart={(event) => {
            touchStartYRef.current = event.touches[0]?.clientY ?? null
          }}
          onTouchEnd={(event) => {
            const touchStartY = touchStartYRef.current
            const touchEndY = event.changedTouches[0]?.clientY ?? null

            if (touchStartY === null || touchEndY === null) {
              return
            }

            if (touchEndY - touchStartY > 72) {
              onClose()
            }
          }}
        >
          <div className="px-4 pt-3 pb-2">
            <div className="mx-auto h-1.5 w-12 rounded-full bg-[var(--color-divider)]" />
            <div className="mt-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                <List className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-base font-semibold text-[var(--color-text)]">{category.label}</p>
                <p className="text-sm text-[var(--color-text-muted)]">
                  {category.totalCount} doa tersedia
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-[var(--color-divider)]" />

          <div className="max-h-[calc(70dvh-92px)] overflow-y-auto pb-[calc(var(--safe-area-bottom)+1rem)]">
            {category.items.map((item) => (
              <div
                key={item.id}
                ref={(node) => {
                  if (item.index === activeIndex) {
                    activeItemRef.current = node?.querySelector('button') ?? null
                  }
                }}
              >
                <DoaListItem
                  index={item.index}
                  title={item.doaName}
                  subtitle={item.subCategoryLabel}
                  compact
                  active={item.index === activeIndex}
                  onClick={() => onSelect(item.index)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>,
      document.body
    )
  }, [activeIndex, category, mounted, onClose, onSelect, open])

  return content
}
