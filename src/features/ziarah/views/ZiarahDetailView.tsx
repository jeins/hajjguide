import { useMemo } from 'react'

import { Badge } from '@/components/ui'

import { DescriptionRenderer } from '../components/DescriptionRenderer'
import { DirectionButton } from '../components/DirectionButton'
import { SiteIconIllustration } from '../components/SiteIconIllustration'
import type { ZiarahPlace } from '../types/ziarah.types'
import { parseDescription } from '../utils/ziarahUtils'

interface ZiarahDetailViewProps {
  place: ZiarahPlace
}

const clampStyle = {
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical' as const,
  overflow: 'hidden',
}

export function ZiarahDetailView({ place }: ZiarahDetailViewProps) {
  const segments = useMemo(() => parseDescription(place.description), [place.description])

  return (
    <div className="space-y-4 pb-4">
      <section className="-mx-4 overflow-hidden rounded-b-[28px] bg-[linear-gradient(135deg,#01696f_0%,#014d4f_60%,#1a3a2a_100%)] px-4 py-6 text-white shadow-[0_16px_36px_rgba(1,77,79,0.18)] md:-mx-6 md:px-6 lg:-mx-8 lg:px-8">
        <div className="relative mx-auto max-w-md text-center">
          <div className="absolute left-1/2 h-32 w-32 -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
          <div className="relative flex flex-col items-center gap-4">
            <SiteIconIllustration placeType={place.placeType} size={80} />
            <h1
              className="text-xl font-bold tracking-[-0.03em] text-white"
              style={{
                ...clampStyle,
                WebkitLineClamp: 3,
              }}
            >
              {place.placeName}
            </h1>
            <Badge variant="gold" className="text-[11px]">
              {place.city === 'makkah' ? 'Makkah Al-Mukarramah' : 'Madinah Al-Munawwarah'}
            </Badge>
          </div>
        </div>
      </section>

      <section className="rounded-[var(--radius-lg)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)]">
        {place.hasDirection ? (
          <div className="mb-4">
            <DirectionButton url={place.direction} />
          </div>
        ) : null}

        <DescriptionRenderer segments={segments} />
      </section>
    </div>
  )
}
