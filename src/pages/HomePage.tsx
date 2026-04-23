import { BookMarked, Clock3, MapPinned, RefreshCw, Scroll, ScrollText } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { Badge, Button, Card } from '@/components/ui'
import { ChatBanner } from '@/features/home/components/ChatBanner'
import { JadwalHajiBanner } from '@/features/home/components/JadwalHajiBanner'
import { useAppDataPrefetch } from '@/hooks/useAppDataPrefetch'
import { useJsonCache } from '@/hooks/useJsonCache'

interface PrayerTimesData {
  location: string
  timezone: string
  updatedAt: string
  prayers: {
    fajr: string
    dhuhr: string
    asr: string
    maghrib: string
    isha: string
  }
}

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
  const { data, isLoading, error, isOffline } = useJsonCache<PrayerTimesData>(
    'jadwal-sholat',
    '/data/jadwal-sholat.json'
  )

  const isOfflineReady = totalCount > 0 && readyCount === totalCount
  const prayerTime = data?.prayers.asr ?? '15:30'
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
      <Card className="overflow-hidden border-transparent bg-[linear-gradient(145deg,_rgba(1,105,111,1)_0%,_rgba(39,139,145,0.92)_100%)] text-white">
        <div className="space-y-4">
          <Badge className="bg-white/16 text-white" variant="gold">
            Haji Guidance 2026
          </Badge>
          <div className="space-y-2">
            <h1 className="text-2xl font-extrabold tracking-[-0.02em]">Selamat Datang, Jamaah</h1>
            <p className="max-w-[28ch] text-sm leading-6 text-white/80">
              Fondasi aplikasi sudah siap untuk menemani doa, panduan, media, dan ziyarah selama
              perjalanan Haji 2026.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/14 px-3 py-2 text-sm font-semibold backdrop-blur-sm">
            <Clock3 className="h-4 w-4" />
            <span>Asr - {prayerTime}</span>
          </div>
        </div>
      </Card>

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
