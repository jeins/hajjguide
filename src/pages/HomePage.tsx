import { startTransition, useMemo } from 'react'
import { BookHeart, BookOpen, Clock3, List, MapPin, RefreshCw } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { Badge, Button, Card } from '@/components/ui'
import { useJsonCache } from '@/hooks/useJsonCache'
import { useCacheStore } from '@/store/useCacheStore'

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
  icon: typeof BookOpen
}

const quickActions: QuickAction[] = [
  {
    label: 'Doa',
    description: 'Kumpulan doa inti untuk perjalanan ibadah.',
    route: '/doa',
    icon: BookOpen,
  },
  {
    label: 'Dzikir',
    description: 'Dzikir harian dan pengingat ringkas.',
    route: '/dzikir',
    icon: BookHeart,
  },
  {
    label: 'Ziyarah',
    description: 'Lokasi penting untuk dikunjungi.',
    route: '/ziyarah',
    icon: MapPin,
  },
  {
    label: 'Manasik',
    description: 'Rangkaian ritual dengan urutan jelas.',
    route: '/manasik',
    icon: List,
  },
]

export function HomePage() {
  const navigate = useNavigate()
  const invalidateAll = useCacheStore((state) => state.invalidateAll)
  const cache = useCacheStore((state) => state.cache)
  const { data, isLoading, error, isOffline, refresh } = useJsonCache<PrayerTimesData>(
    'jadwal-sholat',
    '/data/jadwal-sholat.json'
  )

  const cachedCount = useMemo(
    () => Object.values(cache).filter((entry) => !entry.isStale).length,
    [cache]
  )
  const isPrayerCached = Boolean(cache['jadwal-sholat'] && !cache['jadwal-sholat'].isStale)

  const prayerTime = data?.prayers.asr ?? '15:30'

  const statusMessage = isLoading
    ? 'Memuat data lokal...'
    : error === 'offline-no-cache'
      ? data
        ? 'Offline · menampilkan data tersimpan. Coba refresh lagi saat online.'
        : 'Buka koneksi internet untuk memuat data ini pertama kali.'
      : error === 'fetch-failed'
        ? 'Data belum bisa diperbarui. Coba lagi sebentar lagi.'
      : isPrayerCached
        ? `Data lokal tersimpan di memori${cachedCount > 0 ? ` (${cachedCount} cache)` : ''}`
        : isOffline
          ? 'Offline · menunggu data tersimpan tersedia'
          : 'Data belum dimuat - tap Refresh'

  const handleRefresh = async () => {
    invalidateAll()
    startTransition(() => {
      void refresh()
    })
  }

  return (
    <div className="space-y-4 pb-4">
      <Card className="overflow-hidden border-transparent bg-[linear-gradient(145deg,_rgba(1,105,111,1)_0%,_rgba(39,139,145,0.92)_100%)] text-white">
        <div className="space-y-4">
          <Badge className="bg-white/16 text-white" variant="gold">
            Haji Guidance 2026
          </Badge>
          <div className="space-y-2">
            <h1 className="text-2xl font-extrabold tracking-[-0.02em]">
              Selamat Datang, Jamaah <span aria-hidden="true">🕌</span>
            </h1>
            <p className="max-w-[28ch] text-sm leading-6 text-white/80">
              Fondasi aplikasi sudah siap untuk menemani doa, dzikir, manasik, dan ziyarah selama
              perjalanan Haji 2026.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/14 px-3 py-2 text-sm font-semibold backdrop-blur-sm">
            <Clock3 className="h-4 w-4" />
            <span>Asr · {prayerTime}</span>
          </div>
        </div>
      </Card>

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
            onClick={() => void handleRefresh()}
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </Card>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-[var(--color-text)]">Akses Cepat</h2>
          <Badge variant="muted">2 × 2</Badge>
        </div>
        <div className="grid grid-cols-2 gap-3">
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

      <Card className="bg-[var(--color-surface-2)]">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[var(--color-text)]">
            {data?.location ?? 'Makkah'}
          </p>
          <p className="text-sm leading-6 text-[var(--color-text-muted)]">
            Prayer time chip memakai placeholder statis dan siap diganti dengan widget jadwal dari
            `public/data/jadwal-sholat.json`.
          </p>
        </div>
      </Card>
    </div>
  )
}
