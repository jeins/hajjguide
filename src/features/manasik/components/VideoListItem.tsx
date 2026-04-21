import { CheckCircle, Play } from 'lucide-react'

import { cn } from '@/utils/cn'

import type { VideoItem } from '../types/manasik.types'

interface VideoListItemProps {
  item: VideoItem
  active: boolean
  onClick: () => void
}

export function VideoListItem({ item, active, onClick }: VideoListItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'video-list-item w-full text-left',
        active && 'video-list-item--active'
      )}
    >
      <img
        src={item.thumbnailUrl}
        alt={item.judul}
        className="video-thumbnail"
        loading="lazy"
      />
      <div className="min-w-0 flex-1">
        <p className="line-clamp-2 text-sm font-semibold leading-5 text-[var(--color-text)]">
          {item.judul}
        </p>
      </div>
      <div className="flex items-center justify-center">
        {active ? (
          <CheckCircle className="h-5 w-5 text-[var(--color-primary)]" />
        ) : (
          <Play className="h-5 w-5 text-[var(--color-text-faint)]" />
        )}
      </div>
    </button>
  )
}
