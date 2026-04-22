import { ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { Card, SkeletonCard } from '@/components/ui'
import { useJadwalHajiData } from '@/features/jadwalHaji'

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
  const bannerIconSrc = `${import.meta.env.BASE_URL}icons/hajj_route.png`

  if (isLoading && !data) {
    return <SkeletonCard size="lg" />
  }

  return (
    <div className="space-y-2">
      <Card
        pressable
        onClick={() => navigate('/jadwal-haji')}
        className="jadwal-banner border-transparent p-5 text-white transition-[transform,filter] active:scale-[0.985] active:brightness-95"
      >
        <div className="relative z-[1] space-y-4">
          <div className="flex items-start justify-between gap-3">
            <img
              src={bannerIconSrc}
              alt="Ilustrasi rute haji"
              className="h-14 w-14 rounded-2xl object-contain drop-shadow-[0_8px_18px_rgba(0,0,0,0.18)]"
            />
            <span className="text-right text-xs font-semibold tracking-[0.06em] text-white/60">
              8-13 Dzulhijjah
            </span>
          </div>

          <div className="space-y-1.5">
            <p className="text-xl font-bold tracking-[-0.03em] text-white">Jadwal Ibadah Haji</p>
            <p className="max-w-[28ch] text-sm leading-6 text-white/75">
              {getBannerDescription(error)}
            </p>
          </div>

          {/* <div className="relative -mx-1 overflow-hidden">
            <div className="no-scrollbar flex gap-2 overflow-x-auto px-1 pb-1">
              {chips.map((chip) => (
                <span
                  key={chip}
                  className="flex-shrink-0 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-semibold text-white"
                >
                  {chip}
                </span>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#0a8a91] to-transparent" />
          </div> */}

          <div className="flex items-center justify-end gap-1 text-sm font-semibold text-white">
            <span>Lihat Jadwal Lengkap</span>
            <ChevronRight className="h-4 w-4" />
          </div>
        </div>
      </Card>
    </div>
  )
}
