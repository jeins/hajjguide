import { BookMarked, Landmark, RefreshCw, Scroll, ScrollText } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { Button, Card } from '@/components/ui'
import { AmalanSummaryCard } from '@/features/amalan/components/AmalanSummaryCard'
import { ChatBanner } from '@/features/home/components/ChatBanner'
import { JadwalHajiBanner } from '@/features/home/components/JadwalHajiBanner'
import { PrayerTimeWidget } from '@/features/home/components/PrayerTimeWidget'
import type { PrayerScheduleData } from '@/features/home/types/prayerTime.types'
import { useAppDataPrefetch } from '@/hooks/useAppDataPrefetch'
import { useJsonCache } from '@/hooks/useJsonCache'
import { cn } from '@/utils/cn'

interface QuickAction {
  label: string
  description: string
  route: string
  icon: typeof BookMarked
  badge?: string
  className?: string
  accentClassName?: string
}

const quickActions: QuickAction[] = [
  {
    label: 'Doa & Dzikir',
    description: 'Kumpulan doa inti dan dzikir harian dalam satu alur.',
    route: '/doa',
    icon: BookMarked,
    badge: 'Harian',
    className: 'md:col-span-1 md:row-span-1',
    accentClassName: 'from-[#eef7f7] via-white to-[#f6fbfb]',
  },
  {
    label: 'Panduan',
    description: 'Panduan umrah, larangan ihram, dan checklist barang.',
    route: '/panduan',
    icon: Scroll,
    badge: 'Ringkas',
    className: 'md:col-span-1 md:row-span-1',
    accentClassName: 'from-[#fff8ea] via-white to-[#fffdfa]',
  },
  {
    label: 'Ziarah',
    description: 'Jelajahi lokasi-lokasi bersejarah di Makkah dan Madinah.',
    route: '/ziarah',
    icon: Landmark,
    badge: 'Lokasi',
    className: 'md:col-span-2 md:row-span-1',
    accentClassName: 'from-[#fff3d2] via-white to-[#fffaf0]',
  },
  {
    label: 'Media',
    description: 'Video dan buku panduan untuk persiapan ibadah.',
    route: '/media',
    icon: ScrollText,
    badge: 'Belajar',
    className: 'md:col-span-1 md:row-span-1',
    accentClassName: 'from-[#f3f4fb] via-white to-[#fcfcff]',
  },
]

function FeatureMosaicCard({
  item,
  onOpen,
}: {
  item: QuickAction
  onOpen: (route: string) => void
}) {
  const Icon = item.icon

  return (
    <button
      type="button"
      onClick={() => onOpen(item.route)}
      className={cn(
        'group relative flex h-full min-h-[152px] w-full overflow-hidden rounded-[26px] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-left shadow-[var(--shadow-card)] transition-all duration-200 active:scale-[0.98]',
        item.className
      )}
    >
      <div
        className={cn(
          'absolute inset-0 bg-[linear-gradient(145deg,var(--tw-gradient-from),var(--tw-gradient-via),var(--tw-gradient-to))]',
          item.accentClassName
        )}
      />
      <div className="absolute right-0 bottom-0 h-24 w-24 rounded-full bg-white/80 blur-2xl transition-transform duration-300 group-hover:scale-110" />

      <div className="relative flex h-full flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--color-primary-light)] text-[var(--color-primary)]">
            <Icon className="h-5 w-5" />
          </div>
          {item.badge ? (
            <span className="rounded-full bg-white/85 px-2 py-0.5 text-[9px] font-semibold text-[var(--color-text-muted)] shadow-[0_1px_0_rgba(255,255,255,0.65)] sm:text-[10px]">
              {item.badge}
            </span>
          ) : null}
        </div>

        <div className="mt-auto pr-2">
          <h3 className="text-[15px] leading-[1.2] font-semibold tracking-[-0.02em] text-[var(--color-text)] sm:text-[17px]">
            {item.label}
          </h3>
          <p className="mt-2 text-[13px] leading-[1.55] text-[var(--color-text-muted)] sm:text-sm sm:leading-6">
            {item.description}
          </p>
        </div>
      </div>
    </button>
  )
}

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
        <div className="grid auto-rows-[152px] grid-cols-2 gap-3 md:auto-rows-[168px] md:grid-cols-4">
          <AmalanSummaryCard className="row-span-2 md:col-span-1 md:row-span-2" />
          {quickActions.map((item) => (
            <FeatureMosaicCard key={item.route} item={item} onOpen={(route) => navigate(route)} />
          ))}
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
