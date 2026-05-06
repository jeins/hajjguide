import type { ReactNode } from 'react'

import type { ZiarahCity } from '../types/ziarah.types'

interface CityTabBarProps {
  activeCity: ZiarahCity
  totalMakkah: number
  totalMadinah: number
  onChange: (city: ZiarahCity) => void
}

function KaabaTabIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 6.5 12 4l5 2.5v11L12 20l-5-2.5z" />
      <path d="M7 10h10" />
      <path d="M9 8.5h6" />
    </svg>
  )
}

function CrescentStarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15.5 4.5a7 7 0 1 0 0 15 7 7 0 1 1 0-15Z" />
      <path d="m18.7 6.8.6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6Z" />
    </svg>
  )
}

function CityTab({
  city,
  label,
  count,
  activeCity,
  icon,
  onChange,
}: {
  city: ZiarahCity
  label: string
  count: number
  activeCity: ZiarahCity
  icon: ReactNode
  onChange: (city: ZiarahCity) => void
}) {
  const isActive = activeCity === city

  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={() => onChange(city)}
      className={`flex min-w-0 flex-1 items-center justify-center gap-2 border-b-2 px-3 py-3 text-sm font-semibold transition-colors duration-200 ${
        isActive
          ? 'border-[var(--color-primary)] text-[var(--color-primary)]'
          : 'border-transparent text-[var(--color-text-muted)]'
      }`}
    >
      <span className="shrink-0">{icon}</span>
      <span>{label}</span>
      <span className="rounded-full bg-[var(--color-gold-light)] px-2 py-0.5 text-[10px] font-bold text-[var(--color-gold)]">
        {count}
      </span>
    </button>
  )
}

export function CityTabBar({
  activeCity,
  totalMakkah,
  totalMadinah,
  onChange,
}: CityTabBarProps) {
  return (
    <div className="sticky top-0 z-10 -mx-4 border-b border-[var(--color-divider)] bg-[color:color-mix(in_srgb,var(--color-surface)_96%,white_4%)] px-4 backdrop-blur-xl md:-mx-6 md:px-6 lg:-mx-8 lg:px-8">
      <div className="flex">
        <CityTab
          city="makkah"
          label="Makkah"
          count={totalMakkah}
          activeCity={activeCity}
          icon={<KaabaTabIcon />}
          onChange={onChange}
        />
        <CityTab
          city="madinah"
          label="Madinah"
          count={totalMadinah}
          activeCity={activeCity}
          icon={<CrescentStarIcon />}
          onChange={onChange}
        />
      </div>
    </div>
  )
}
