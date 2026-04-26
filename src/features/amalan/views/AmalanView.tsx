import { useMemo } from 'react'

import { useAmalanSession } from '../hooks/useAmalanSession'
import type { AmalanCategory, AmalanItem } from '../types/amalan.types'
import { AmalanCard } from '../components/AmalanCard'

const CATEGORY_ORDER: AmalanCategory[] = ['shalat', 'dzikir', 'ibadah']

const CATEGORY_LABELS: Record<AmalanCategory, string> = {
  shalat: 'Shalat Sunnah',
  dzikir: 'Dzikir',
  ibadah: 'Ibadah Lainnya',
}

function getMakkahDateLabel() {
  const label = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    timeZone: 'Asia/Riyadh',
    weekday: 'long',
    year: 'numeric',
  })

  return label.charAt(0).toUpperCase() + label.slice(1)
}

export function AmalanView() {
  const { items, checked, toggle, completed, total, progress } = useAmalanSession()
  const isComplete = completed === total && total > 0
  const makkahDateLabel = getMakkahDateLabel()
  const remaining = Math.max(total - completed, 0)
  const percent = Math.round(progress * 100)

  const groupedItems = useMemo(() => {
    return CATEGORY_ORDER.map((category) => ({
      category,
      items: items.filter((item) => item.category === category),
    })).filter((section) => section.items.length > 0)
  }, [items])

  return (
    <div className="space-y-6 pb-4">
      <section className="-mx-4 overflow-hidden rounded-b-[var(--radius-xl)] bg-[linear-gradient(180deg,#f4fbfb_0%,#eaf7f7_100%)] px-4 py-5 shadow-[var(--shadow-card)]">
        <div className="relative overflow-hidden rounded-[28px] border border-[#d9eeee] bg-[linear-gradient(135deg,#1a6b70_0%,#0d4f54_55%,#0a3940_100%)] px-5 py-6 text-white shadow-[0_18px_50px_rgba(6,46,53,0.18)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.16),transparent_34%),radial-gradient(circle_at_85%_20%,rgba(110,231,242,0.18),transparent_18%)]" />
          <div className="absolute -top-10 right-[-18px] h-32 w-32 rounded-full bg-white/6 blur-2xl" />
          <div className="absolute bottom-[-44px] left-[-10px] h-28 w-28 rounded-full bg-[#6ee7f2]/10 blur-2xl" />

          <div className="relative mx-auto max-w-md text-center">
            <p className="text-[17px] font-bold tracking-[-0.03em] text-white">
              {isComplete
                ? 'Alhamdulillah target minimum amalan selesai!'
                : 'Bismillah, semangat beribadah!'}
            </p>
            <p className="mt-1 text-sm text-white/72">{makkahDateLabel}</p>

            <div className="mt-4 w-full rounded-[22px] border border-white/10 bg-white/8 p-4 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-white/62 uppercase">
                    Progress Hari Ini
                  </p>
                  <p className="mt-1 text-2xl font-black tracking-[-0.04em] text-white">
                    {completed}
                    <span className="ml-1 text-base font-semibold text-white/62">/ {total}</span>
                  </p>
                </div>
                <p className="text-sm font-semibold text-[#b6f7ff]">{percent}% selesai</p>
              </div>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/12">
                <div
                  className="h-full rounded-full bg-[linear-gradient(90deg,#8af5ff_0%,#52d7e3_100%)] shadow-[0_0_18px_rgba(110,231,242,0.38)] transition-[width] duration-500 ease-out"
                  style={{ width: `${percent}%` }}
                />
              </div>

              <p className="mt-3 text-sm text-white/74">
                {isComplete
                  ? 'Alhamdulillah, seluruh amalan hari ini sudah tertunaikan.'
                  : `${remaining} amalan lagi untuk menutup hari dengan lebih baik.`}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="space-y-6">
        {groupedItems.map((section) => (
          <section key={section.category} className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold tracking-[0.05em] text-[var(--color-text-muted)] uppercase">
                {CATEGORY_LABELS[section.category]}
              </p>
              <span className="text-xs text-[var(--color-text-faint)]">
                {section.items.length} item
              </span>
            </div>

            <div className="space-y-4">
              {section.items.map((item: AmalanItem) => (
                <AmalanCard
                  key={item.id}
                  item={item}
                  isChecked={checked.includes(item.id)}
                  onToggle={toggle}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
