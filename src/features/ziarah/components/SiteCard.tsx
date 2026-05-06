import { ChevronRight } from 'lucide-react'

import type { ZiarahPlace } from '../types/ziarah.types'
import { getDescriptionPreview } from '../utils/ziarahUtils'
import { SiteIconIllustration } from './SiteIconIllustration'

interface SiteCardProps {
  place: ZiarahPlace
  onSelect: (place: ZiarahPlace) => void
}

const clampStyle = {
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical' as const,
  overflow: 'hidden',
}

export function SiteCard({ place, onSelect }: SiteCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(place)}
      className="group flex w-full items-center gap-4 rounded-[var(--radius-lg)] border border-[color:color-mix(in_srgb,var(--color-gold)_14%,var(--color-border)_86%)] border-l-4 border-l-transparent bg-[var(--color-surface)] px-4 py-4 text-left shadow-[var(--shadow-card)] transition-all duration-200 active:scale-[0.98] active:shadow-sm active:border-l-[var(--color-primary)]"
    >
      <SiteIconIllustration placeType={place.placeType} />

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <p
            className="text-[15px] font-bold tracking-[-0.01em] text-[var(--color-text)]"
            style={{
              ...clampStyle,
              WebkitLineClamp: 2,
            }}
          >
            {place.placeName}
          </p>
          <span className="shrink-0 rounded-full bg-[var(--color-surface-2)] px-2 py-1 text-[10px] font-semibold text-[var(--color-text-faint)]">
            {place.index + 1}
          </span>
        </div>
        <p
          className="mt-1 text-[13px] leading-6 text-[var(--color-text-muted)]"
          style={{
            ...clampStyle,
            WebkitLineClamp: 2,
          }}
        >
          {getDescriptionPreview(place.description)}
        </p>
      </div>

      <ChevronRight className="h-4 w-4 shrink-0 text-[var(--color-text-faint)] transition-transform duration-200 group-active:translate-x-0.5" />
    </button>
  )
}
