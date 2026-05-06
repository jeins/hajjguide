import { BookMarked, Home, MapPin, Navigation } from 'lucide-react'
import type { ReactNode } from 'react'

import type { ZiarahPlaceType } from '../types/ziarah.types'

interface SiteIconIllustrationProps {
  placeType: ZiarahPlaceType
  size?: number
}

function BaseSvgIcon({
  children,
  size,
}: {
  children: ReactNode
  size: number
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

function MosqueIcon({ size }: { size: number }) {
  return (
    <BaseSvgIcon size={size}>
      <path d="M4 20h16" />
      <path d="M6 20v-6h12v6" />
      <path d="M10 20v-4h4v4" />
      <path d="M7 14V9l5-3 5 3v5" />
      <path d="M6 10V5.5h2V9" />
      <path d="M16 9V5.5h2V10" />
      <path d="M12 3.5c1.1 0 2 .9 2 2" />
    </BaseSvgIcon>
  )
}

function MountainIcon({ size }: { size: number }) {
  return (
    <BaseSvgIcon size={size}>
      <path d="M3 19h18" />
      <path d="m5 19 5-8 3 4 2-3 4 7" />
      <path d="m10 11 2-3 3 4" />
      <circle cx="18" cy="6" r="2" />
    </BaseSvgIcon>
  )
}

function CaveIcon({ size }: { size: number }) {
  return (
    <BaseSvgIcon size={size}>
      <path d="M4 19h16" />
      <path d="M6 19c0-5.2 2.7-10 6-10s6 4.8 6 10" />
      <path d="M9 19c0-2.2 1.3-4 3-4s3 1.8 3 4" />
      <path d="M8 12.5h1.5" />
      <path d="M14.5 12.5H16" />
    </BaseSvgIcon>
  )
}

function KaabaIcon({ size }: { size: number }) {
  return (
    <BaseSvgIcon size={size}>
      <path d="M7 6.5 12 4l5 2.5v11L12 20l-5-2.5z" />
      <path d="M7 10h10" />
      <path d="M9 8.5h6" />
      <path d="M12 4v16" />
    </BaseSvgIcon>
  )
}

function LandscapeIcon({ size }: { size: number }) {
  return (
    <BaseSvgIcon size={size}>
      <path d="M3 19h18" />
      <path d="M4 17c2.3 0 2.8-2 5-2s2.8 2 5 2 2.7-2 5-2" />
      <path d="M6 12c1.4-1.8 2.9-2.7 4.5-2.7S13.5 10.2 15 12" />
      <path d="M18.5 6.5a2.5 2.5 0 1 0-2.2 4" />
      <path d="M18.5 6.5a2.5 2.5 0 0 1 0 4" />
    </BaseSvgIcon>
  )
}

function renderIcon(placeType: ZiarahPlaceType, size: number): ReactNode {
  switch (placeType) {
    case 'masjid':
      return <MosqueIcon size={size} />
    case 'jabal':
      return <MountainIcon size={size} />
    case 'makam':
      return <BookMarked size={size} strokeWidth={1.8} aria-hidden="true" />
    case 'gua':
      return <CaveIcon size={size} />
    case 'kota':
      return <KaabaIcon size={size} />
    case 'miqat':
      return <Navigation size={size} strokeWidth={1.8} aria-hidden="true" />
    case 'padang':
      return <LandscapeIcon size={size} />
    case 'rumah':
      return <Home size={size} strokeWidth={1.8} aria-hidden="true" />
    default:
      return <MapPin size={size} strokeWidth={1.8} aria-hidden="true" />
  }
}

export function SiteIconIllustration({
  placeType,
  size = 56,
}: SiteIconIllustrationProps) {
  const iconSize = Math.round(size * 0.5)

  return (
    <div
      className="flex shrink-0 items-center justify-center"
      style={{
        width: size,
        height: size,
        borderRadius: 12,
        backgroundColor: 'rgba(209, 153, 0, 0.12)',
        border: '1px solid rgba(209, 153, 0, 0.3)',
        color: '#d19900',
      }}
    >
      {renderIcon(placeType, iconSize)}
    </div>
  )
}
