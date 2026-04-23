import {
  AlertTriangle,
  CloudSun,
  MapPin,
  Moon,
  Sparkles,
  Sun,
  Sunrise,
  Sunset,
  type LucideIcon,
} from 'lucide-react'

import prayingTimeBackground from '@/assets/praying_time.png'
import { Card } from '@/components/ui'
import { cn } from '@/utils/cn'

import { usePrayerTime } from '../hooks/usePrayerTime'
import type { PrayerName } from '../types/prayerTime.types'

const cardClassName =
  'overflow-hidden rounded-[var(--radius-xl)] border border-white/10 bg-[#082c33] p-0 text-white shadow-[0_18px_48px_rgba(2,23,27,0.34)]'

const prayerIcons: Record<PrayerName, LucideIcon> = {
  Subuh: Sunrise,
  Terbit: Sun,
  Dzuhur: Sun,
  Ashr: CloudSun,
  Maghrib: Sunset,
  Isya: Moon,
}

function PrayerTimeWidgetShell({
  children,
  dimmed = false,
}: {
  children: React.ReactNode
  dimmed?: boolean
}) {
  return (
    <Card className={cardClassName}>
      <div
        className="relative overflow-hidden px-4 py-4 sm:px-5 sm:py-5"
        style={{
          backgroundImage: `url(${prayingTimeBackground})`,
          backgroundPosition: 'right center',
          backgroundSize: 'cover',
        }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(125deg,rgba(4,32,41,0.94)_10%,rgba(5,61,66,0.86)_55%,rgba(10,93,95,0.62)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.08),transparent_32%),radial-gradient(circle_at_78%_18%,rgba(251,191,36,0.16),transparent_18%)]" />
        <div className={cn('relative z-[1]', dimmed && 'opacity-90')}>{children}</div>
      </div>
    </Card>
  )
}

function PrayerTimeWidgetSkeleton() {
  return (
    <PrayerTimeWidgetShell dimmed>
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-2">
            <div className="skeleton-shimmer h-3.5 w-28 rounded-full bg-white/10" />
            <div className="skeleton-shimmer h-5 w-40 rounded-full bg-white/10" />
          </div>
          <div className="skeleton-shimmer h-8 w-24 rounded-full bg-white/10" />
        </div>

        <div className="rounded-[22px] border border-white/10 bg-[linear-gradient(180deg,rgba(8,28,35,0.52),rgba(7,23,29,0.68))] px-4 py-5 backdrop-blur-md">
          <div className="space-y-3 text-center">
            <div className="mx-auto skeleton-shimmer h-[62px] w-[230px] rounded-[20px] bg-white/10" />
            <div className="mx-auto skeleton-shimmer h-4 w-48 rounded-full bg-white/10" />
            <div className="mx-auto skeleton-shimmer h-5 w-36 rounded-full bg-white/10" />
          </div>
        </div>

        <div className="flex gap-2.5 overflow-x-auto pb-1 no-scrollbar">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="min-w-[82px] flex-1 rounded-[18px] border border-white/8 bg-white/8 px-3 py-3"
            >
              <div className="mx-auto mb-3 skeleton-shimmer h-10 w-10 rounded-full bg-white/10" />
              <div className="mx-auto mb-2 skeleton-shimmer h-3 w-12 rounded-full bg-white/10" />
              <div className="mx-auto skeleton-shimmer h-4 w-14 rounded-full bg-white/10" />
            </div>
          ))}
        </div>
      </div>
    </PrayerTimeWidgetShell>
  )
}

function PrayerTimeWidgetError({ location }: { location: string }) {
  return (
    <PrayerTimeWidgetShell>
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/8 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/78 backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5" />
              Makkah Time
            </div>
            <p className="text-base font-semibold text-white">{location}</p>
          </div>
        </div>

        <div className="rounded-[22px] border border-white/10 bg-[linear-gradient(180deg,rgba(8,28,35,0.55),rgba(7,23,29,0.76))] px-5 py-8 text-center backdrop-blur-md">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white/80">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <p className="text-base font-semibold text-white/90">Jadwal sholat tidak tersedia</p>
          <p className="mt-1 text-sm text-white/68">untuk tanggal ini</p>
        </div>
      </div>
    </PrayerTimeWidgetShell>
  )
}

export function PrayerTimeWidget() {
  const {
    todaySlots,
    currentPrayer,
    nextPrayer,
    countdown,
    currentTimeMakkah,
    currentDateLabel,
    hijriDateLabel,
    location,
    isLoading,
    error,
  } = usePrayerTime()

  if (isLoading) {
    return <PrayerTimeWidgetSkeleton />
  }

  if (error) {
    return <PrayerTimeWidgetError location={location} />
  }

  return (
    <PrayerTimeWidgetShell>
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/8 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/78 backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5" />
              Waktu Makkah
            </div>
            <p className="truncate text-base font-semibold tracking-[-0.02em] text-white">
              {location}
            </p>
          </div>

          <div className="rounded-[20px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] px-3.5 py-2 text-right shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-md">
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#ffe29d]">
              Live
            </p>
            {hijriDateLabel && (
              <span className="prayer-widget__hijri block text-[14px] font-semibold tracking-[-0.01em] text-[#f6cd69] sm:text-[15px]">
                {hijriDateLabel}
              </span>
            )}
            <p className="mt-0.5 text-[11px] font-medium text-white/72">{currentDateLabel}</p>
          </div>
        </div>

        <div
          className="rounded-[24px] border border-white/12 bg-[linear-gradient(180deg,rgba(8,28,35,0.52),rgba(7,23,29,0.76))] px-4 py-4 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md sm:px-5 sm:py-5"
          aria-live="polite"
        >
          <div className="mx-auto mb-2 inline-flex items-center gap-2 rounded-full bg-white/8 px-3 py-1 text-[11px] font-medium text-white/74">
            <Sparkles className="h-3.5 w-3.5 text-[#f4c75d]" />
            Zona waktu Asia/Riyadh
          </div>

          <p className="text-[34px] font-black tracking-[-0.05em] text-white [font-variant-numeric:tabular-nums] sm:text-[46px]">
            {currentTimeMakkah}
          </p>

          {nextPrayer ? (
            <div className="mt-2 space-y-0.5">
              <p className="text-[13px] text-white/78">{countdown}</p>
              <p className="text-sm font-semibold text-white/90">
                menuju waktu <span className="text-[#f7c84d]">{nextPrayer.name}</span>
              </p>
            </div>
          ) : (
            <p className="mt-2 text-[13px] italic text-white/68">
              Alhamdulillah, semua sholat hari ini selesai
            </p>
          )}
        </div>

        <div className="flex gap-2.5 overflow-x-auto pb-1 no-scrollbar">
          {todaySlots.map((slot) => {
            const Icon = prayerIcons[slot.name]

            return (
              <div
                key={slot.name}
                className={cn(
                  'min-w-[84px] flex-1 rounded-[20px] border px-3 py-3 text-center backdrop-blur-sm transition-all duration-200',
                  slot.isCurrent
                    ? 'border-[#f6cb61]/45 bg-[linear-gradient(180deg,rgba(252,214,104,0.2),rgba(255,255,255,0.08))] shadow-[0_12px_28px_rgba(10,12,18,0.18)]'
                    : 'border-white/8 bg-white/8',
                  slot.isPast && 'opacity-45'
                )}
              >
                <div
                  className={cn(
                    'mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full border',
                    slot.isCurrent
                      ? 'border-[#f6cb61]/50 bg-[#f6cb61]/18 text-[#ffd56a]'
                      : 'border-white/12 bg-white/8 text-white'
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <p
                  className={cn(
                    'text-[11px] font-semibold uppercase tracking-[0.12em] text-white/72',
                    slot.isCurrent && 'text-[#ffe4a3]'
                  )}
                >
                  {slot.name}
                </p>
                <p
                  className={cn(
                    'mt-1 text-[15px] font-bold [font-variant-numeric:tabular-nums] text-white',
                    slot.isCurrent && 'text-[#ffd56a]'
                  )}
                >
                  {slot.time}
                </p>
                {slot.isCurrent ? (
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#ffe4a3]">
                    Sekarang
                  </p>
                ) : currentPrayer?.name === slot.name ? (
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-transparent">
                    Sekarang
                  </p>
                ) : null}
              </div>
            )
          })}
        </div>
      </div>
    </PrayerTimeWidgetShell>
  )
}
