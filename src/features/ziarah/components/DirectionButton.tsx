import { MapPin } from 'lucide-react'

interface DirectionButtonProps {
  url: string
}

export function DirectionButton({ url }: DirectionButtonProps) {
  return (
    <button
      type="button"
      onClick={() => window.open(url, '_blank', 'noopener,noreferrer')}
      className="flex w-full items-center gap-3 rounded-[var(--radius-md)] bg-[var(--color-primary)] px-5 py-4 text-left text-white shadow-[0_16px_32px_rgba(1,105,111,0.2)] transition-all duration-200 active:scale-[0.99] active:bg-[var(--color-primary-hover)]"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/14">
        <MapPin className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-semibold">Buka di Google Maps</p>
        <p className="mt-0.5 text-xs text-white/72">Navigasi ke lokasi ini</p>
      </div>
    </button>
  )
}
