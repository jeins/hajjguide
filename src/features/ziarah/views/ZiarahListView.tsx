import { Landmark, MapPin } from 'lucide-react'

import { EmptyState } from '@/components/ui'

import { CityTabBar } from '../components/CityTabBar'
import { SiteCard } from '../components/SiteCard'
import type { ZiarahCity, ZiarahData, ZiarahPlace } from '../types/ziarah.types'

interface ZiarahListViewProps {
  data: ZiarahData
  activeCity: ZiarahCity
  onChangeCity: (city: ZiarahCity) => void
  onSelectPlace: (place: ZiarahPlace) => void
}

function CrescentWatermark() {
  return (
    <svg
      viewBox="0 0 120 120"
      width="120"
      height="120"
      fill="none"
      className="absolute top-[-16px] right-[-12px] text-white/20"
      aria-hidden="true"
    >
      <path
        d="M74 20a34 34 0 1 0 0 68 34 34 0 1 1 0-68Z"
        stroke="currentColor"
        strokeWidth="6"
      />
      <path d="m83 32 4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" fill="currentColor" />
    </svg>
  )
}

export function ZiarahListView({
  data,
  activeCity,
  onChangeCity,
  onSelectPlace,
}: ZiarahListViewProps) {
  const places = data[activeCity]

  return (
    <div className="space-y-4 pb-4">
      <section className="-mx-4 overflow-hidden rounded-b-[28px] bg-[linear-gradient(135deg,#01696f_0%,#014d4f_60%,#1a3a2a_100%)] px-4 py-5 text-white shadow-[0_14px_34px_rgba(1,77,79,0.18)] md:-mx-6 md:px-6 lg:-mx-8 lg:px-8">
        <div className="relative overflow-hidden rounded-[26px] border border-white/10 bg-white/6 px-4 py-5 backdrop-blur-sm">
          <CrescentWatermark />
          <div className="relative max-w-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white">
              <Landmark className="h-6 w-6" />
            </div>
            <h1 className="mt-4 text-xl font-bold tracking-[-0.03em] text-white">
              Tempat-Tempat Ziarah
            </h1>
            <p className="mt-2 text-[13px] leading-6 text-white/72">
              Kunjungi lokasi-lokasi bersejarah dalam perjalanan ibadah Anda.
            </p>
          </div>
        </div>
      </section>

      <CityTabBar
        activeCity={activeCity}
        totalMakkah={data.totalMakkah}
        totalMadinah={data.totalMadinah}
        onChange={onChangeCity}
      />

      {places.length === 0 ? (
        <div className="rounded-[var(--radius-lg)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)]">
          <EmptyState
            icon={<MapPin className="h-6 w-6" />}
            title="Belum Ada Lokasi"
            description="Data lokasi ziarah untuk kota ini belum tersedia."
          />
        </div>
      ) : (
        <div className="space-y-3">
          {places.map((place) => (
            <SiteCard key={place.id} place={place} onSelect={onSelectPlace} />
          ))}
        </div>
      )}
    </div>
  )
}
