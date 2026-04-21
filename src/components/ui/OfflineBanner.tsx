import { useEffect, useState } from 'react'
import { WifiOff } from 'lucide-react'

import { cn } from '@/utils/cn'

export function OfflineBanner() {
  const [isOffline, setIsOffline] = useState<boolean>(() => !navigator.onLine)

  useEffect(() => {
    const handleOnline = () => setIsOffline(false)
    const handleOffline = () => setIsOffline(true)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  return (
    <div
      className={cn(
        'absolute inset-x-4 z-30 transition-all duration-300',
        isOffline
          ? 'translate-y-0 opacity-100'
          : '-translate-y-3 pointer-events-none opacity-0'
      )}
      style={{ top: 'calc(var(--top-bar-height) + var(--safe-area-top) + 0.5rem)' }}
    >
      <div className="flex items-center gap-2 rounded-[16px] border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-900 shadow-[var(--shadow-card)]">
        <WifiOff className="h-4 w-4" />
        <span>Offline · Menampilkan data tersimpan</span>
      </div>
    </div>
  )
}
