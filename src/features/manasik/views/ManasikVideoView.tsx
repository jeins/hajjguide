import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { Card, EmptyState } from '@/components/ui'

import { ResourceTabBar } from '../components/ResourceTabBar'
import { VideoListItem } from '../components/VideoListItem'
import { YouTubePlayer } from '../components/YouTubePlayer'
import type { VideoSubCategory } from '../types/manasik.types'

interface ManasikVideoViewProps {
  subCategory: VideoSubCategory
  isOffline: boolean
}

export function ManasikVideoView({ subCategory, isOffline }: ManasikVideoViewProps) {
  const navigate = useNavigate()
  const playerRef = useRef<HTMLDivElement | null>(null)
  const [selectedVideoIndex, setSelectedVideoIndex] = useState(0)

  useEffect(() => {
    setSelectedVideoIndex(0)
  }, [subCategory.id])

  const selectedVideo = subCategory.items[selectedVideoIndex] ?? subCategory.items[0]

  if (!selectedVideo) {
    return (
      <div className="space-y-4 pb-4">
        <ResourceTabBar
          activeTab="video"
          onChange={(tab) => navigate(tab === 'buku' ? '/manasik/buku' : '/manasik/video')}
        />

        <Card>
          <EmptyState
            title="Video belum tersedia"
            description="Sub-kategori ini belum memiliki video untuk diputar."
          />
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-4 pb-4">
      <ResourceTabBar
        activeTab="video"
        onChange={(tab) => navigate(tab === 'buku' ? '/manasik/buku' : '/manasik/video')}
      />

      <div ref={playerRef} className="-mx-4">
        <YouTubePlayer
          embedUrl={selectedVideo.embedUrl}
          title={selectedVideo.judul}
          isOffline={isOffline}
        />
      </div>

      <div className="space-y-3">
        {subCategory.items.map((item) => (
          <VideoListItem
            key={`${subCategory.id}-${item.videoId}-${item.index}`}
            item={item}
            active={item.index === selectedVideoIndex}
            onClick={() => {
              setSelectedVideoIndex(item.index)
              playerRef.current?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
              })
            }}
          />
        ))}
      </div>
    </div>
  )
}
