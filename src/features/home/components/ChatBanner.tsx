import { useEffect, useState } from 'react'
import { Bot, ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { cn } from '@/utils/cn'

function getInitialOfflineState() {
  return typeof navigator !== 'undefined' ? !navigator.onLine : false
}

export function ChatBanner() {
  const navigate = useNavigate()
  const [isOffline, setIsOffline] = useState(getInitialOfflineState)

  useEffect(() => {
    const onOnline = () => setIsOffline(false)
    const onOffline = () => setIsOffline(true)

    window.addEventListener('online', onOnline)
    window.addEventListener('offline', onOffline)

    return () => {
      window.removeEventListener('online', onOnline)
      window.removeEventListener('offline', onOffline)
    }
  }, [])

  return (
    <button
      type="button"
      disabled={isOffline}
      onClick={() => navigate('/chat')}
      className={cn(
        'relative w-full overflow-hidden rounded-[var(--radius-lg)] border border-[color:color-mix(in_srgb,var(--color-primary)_14%,var(--color-border)_86%)] bg-[var(--color-surface)] p-4 text-left shadow-[var(--shadow-card)] transition-all duration-200 active:scale-[0.98]',
        isOffline && 'pointer-events-none opacity-50'
      )}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-[var(--color-primary)]" />
      <div className="pointer-events-none absolute -right-10 -top-12 h-28 w-28 rounded-full bg-[var(--color-primary-light)]/70" />

      <div className="relative z-[1] flex items-center gap-3">
        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--color-primary)_0%,#0a8a91_100%)] text-white shadow-[0_10px_22px_rgba(1,105,111,0.2)]">
          <Bot className="h-5 w-5" />
        </div>

        <div className="min-w-0 flex-1 space-y-0.5">
          <div className="flex items-center justify-between gap-3">
            <p className="truncate text-sm font-bold tracking-[-0.01em] text-[var(--color-text)]">
              Teman Haji AI
            </p>
            {isOffline ? (
              <span className="rounded-full bg-[#ffdddd] px-2 py-1 text-[11px] font-bold text-[var(--color-error)]">
                Offline
              </span>
            ) : null}
          </div>
          <p className="line-clamp-1 text-xs leading-5 text-[var(--color-text-muted)]">
            Tanya seputar doa, manasik, dan ibadah haji
          </p>
          <p className="text-[11px] font-semibold text-[var(--color-primary)]">
            {isOffline ? 'Memerlukan koneksi internet' : 'Didukung Kemenag RI 1447H'}
          </p>
        </div>

        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)]">
          <ChevronRight className="h-4 w-4" />
        </div>
      </div>
    </button>
  )
}
