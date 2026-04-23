import { BookMarked, MapPinned, RefreshCw, Scroll, ScrollText } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { Button, Card } from '@/components/ui'
import { ChatBanner } from '@/features/home/components/ChatBanner'
import { JadwalHajiBanner } from '@/features/home/components/JadwalHajiBanner'
import { PrayerTimeWidget } from '@/features/home/components/PrayerTimeWidget'
import type { PrayerScheduleData } from '@/features/home/types/prayerTime.types'
import { useAppDataPrefetch } from '@/hooks/useAppDataPrefetch'
import { useJsonCache } from '@/hooks/useJsonCache'

interface QuickAction {
  label: string
  description: string
  route: string
  icon: typeof BookMarked
}

const quickActions: QuickAction[] = [
  {
    label: 'Doa & Dzikir',
    description: 'Kumpulan doa inti dan dzikir harian dalam satu alur.',
    route: '/doa',
    icon: BookMarked,
  },
  {
    label: 'Panduan',
    description: 'Panduan umrah, larangan ihram, dan checklist barang.',
    route: '/panduan',
    icon: Scroll,
  },
  {
    label: 'Ziyarah',
    description: 'Lokasi penting untuk dikunjungi.',
    route: '/ziyarah',
    icon: MapPinned,
  },
  {
    label: 'Media',
    description: 'Video dan buku panduan untuk persiapan ibadah.',
    route: '/media',
    icon: ScrollText,
  },
]

export function HomePage() {
  const navigate = useNavigate()
  const { isPrefetching, readyCount, totalCount, refreshAll } = useAppDataPrefetch()
  const { data, isLoading, error, isOffline } = useJsonCache<PrayerScheduleData>(
    'jadwal-sholat',
    '/data/jadwal-sholat.json'
  )

  const isOfflineReady = totalCount > 0 && readyCount === totalCount
  const isRefreshDisabled = isOffline || isPrefetching || isLoading

  const statusMessage =
    isPrefetching || isLoading
      ? `Menyiapkan data offline (${readyCount}/${totalCount})...`
      : error === 'offline-no-cache'
        ? data
          ? `Offline - menampilkan data tersimpan (${readyCount}/${totalCount} siap offline).`
          : 'Buka koneksi internet sekali di beranda agar semua data tersimpan offline.'
        : error === 'fetch-failed'
          ? 'Data belum bisa diperbarui. Coba lagi sebentar lagi.'
          : isOfflineReady
            ? `Semua data tersimpan di browser untuk offline (${readyCount}/${totalCount}).`
            : isOffline
              ? 'Offline - menunggu data tersimpan tersedia.'
              : `Data lokal sedang dilengkapi (${readyCount}/${totalCount} siap offline).`

  const handleRefresh = async () => {
    await refreshAll()
  }

  return (
    <div className="space-y-4 pb-4">
      <PrayerTimeWidget />

      <JadwalHajiBanner />

      <ChatBanner />

      <section className="space-y-3">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {quickActions.map((item) => {
            const Icon = item.icon

            return (
              <Card
                key={item.route}
                pressable
                onClick={() => navigate(item.route)}
                className="min-h-32 space-y-3"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-sm font-semibold text-[var(--color-text)]">{item.label}</h3>
                  <p className="text-xs leading-5 text-[var(--color-text-muted)]">
                    {item.description}
                  </p>
                </div>
              </Card>
            )
          })}
        </div>
      </section>

      <Card className="bg-[var(--color-surface)]">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[var(--color-text)]">Status Data Lokal</p>
            <p className="text-sm leading-6 text-[var(--color-text-muted)]">{statusMessage}</p>
          </div>
          <Button
            aria-label="Refresh data lokal"
            className="h-11 w-11 rounded-full px-0"
            variant="secondary"
            disabled={isRefreshDisabled}
            onClick={() => void handleRefresh()}
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </Card>
    </div>
  )
}
