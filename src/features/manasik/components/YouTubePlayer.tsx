import { WifiOff } from 'lucide-react'

interface YouTubePlayerProps {
  embedUrl: string
  title: string
  isOffline: boolean
}

export function YouTubePlayer({ embedUrl, title, isOffline }: YouTubePlayerProps) {
  if (isOffline) {
    return (
      <div className="youtube-player-container flex items-center justify-center bg-[var(--color-surface-2)] px-6 text-center">
        <div className="space-y-2">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)]">
            <WifiOff className="h-5 w-5" />
          </div>
          <p className="text-base font-semibold text-[var(--color-text)]">
            Video tidak tersedia offline
          </p>
          <p className="text-sm leading-6 text-[var(--color-text-muted)]">
            Hubungkan ke internet untuk menonton video ini.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="youtube-player-container">
      <iframe
        src={embedUrl}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        loading="lazy"
      />
    </div>
  )
}
