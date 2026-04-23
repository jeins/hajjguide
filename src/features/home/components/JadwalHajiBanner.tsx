import { ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { Card, SkeletonCard } from '@/components/ui'
import { useJadwalHajiData } from '@/features/jadwalHaji'
import hajjRouteIcon from '@/assets/hajj_route.png'

function getBannerDescription(error: 'offline-no-cache' | 'fetch-failed' | null) {
  if (error === 'offline-no-cache') {
    return 'Buka koneksi internet untuk memuat jadwal ibadah pertama kali.'
  }

  if (error === 'fetch-failed') {
    return 'Jadwal belum bisa dimuat. Coba lagi sebentar lagi.'
  }

  return 'Panduan hari demi hari untuk 8-13 Dzulhijjah.'
}

export function JadwalHajiBanner() {
  const navigate = useNavigate()
  const { data, isLoading, error } = useJadwalHajiData()

  if (isLoading && !data) {
    return <SkeletonCard size="lg" />
  }

  return (
    <div className="space-y-2">
      <Card
        pressable
        onClick={() => navigate('/jadwal-haji')}
        className="jadwal-banner border-transparent p-4 text-white transition-[transform,filter] active:scale-[0.985] active:brightness-95"
      >
        <div className="relative z-[1] flex items-center gap-3">
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-white/12">
            <img
              src={hajjRouteIcon}
              alt="Ilustrasi rute haji"
              className="h-9 w-9 object-contain drop-shadow-[0_8px_18px_rgba(0,0,0,0.18)]"
            />
          </div>

          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center gap-2">
              <p className="truncate text-base font-bold tracking-[-0.02em] text-white">
                Jadwal Ibadah Haji
              </p>
              <span className="hidden rounded-full bg-white/12 px-2 py-0.5 text-[10px] font-semibold tracking-[0.04em] text-white/70 sm:inline">
                8-13 Dzulhijjah
              </span>
            </div>
            <p className="line-clamp-2 max-w-[36ch] text-xs leading-5 text-white/74">
              {getBannerDescription(error)}
            </p>
          </div>

          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-white/14">
            <ChevronRight className="h-4 w-4 text-white" />
          </div>
        </div>
      </Card>
    </div>
  )
}
