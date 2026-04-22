import { Package } from 'lucide-react'
import { useMemo, useState } from 'react'

import { Badge } from '@/components/ui'

import { PackingItem } from '../components/PackingItem'
import type { BarangItem } from '../types/panduan.types'

type KoperType = 'besar' | 'kecil'

interface BarangKoperViewProps {
  type: KoperType
  items: BarangItem[]
}

const heroConfig: Record<
  KoperType,
  { title: string; description: string; icon: string; className: string }
> = {
  besar: {
    title: 'Koper Besar',
    description: 'Panduan perlengkapan utama perjalanan haji dan umrah.',
    icon: '🧳',
    className: 'bg-[linear-gradient(135deg,#92400e_0%,#b45309_100%)]',
  },
  kecil: {
    title: 'Koper Kecil / Kabin',
    description: 'Barang penting yang sebaiknya tetap dekat selama perjalanan.',
    icon: '👜',
    className: 'bg-[linear-gradient(135deg,#4c1d95_0%,#6d28d9_100%)]',
  },
}

export function BarangKoperView({ type, items }: BarangKoperViewProps) {
  const [openIndices, setOpenIndices] = useState<Set<number>>(new Set())
  const config = heroConfig[type]

  const countLabel = useMemo(() => `${items.length} item perlengkapan`, [items.length])

  return (
    <div className="space-y-4 pb-4">
      <section
        className={`-mx-4 overflow-hidden rounded-b-[var(--radius-xl)] px-4 py-6 text-white shadow-[var(--shadow-card)] ${config.className}`}
      >
        <div className="space-y-2">
          <p className="text-[22px] font-bold leading-tight tracking-[-0.03em]">
            <span aria-hidden="true" className="mr-2">
              {config.icon}
            </span>
            {config.title}
          </p>
          <p className="max-w-[34ch] text-sm leading-6 text-white/85">{config.description}</p>
        </div>
      </section>

      <Badge className="gap-1.5">
        <Package className="h-3.5 w-3.5" />
        {countLabel}
      </Badge>

      <div className="space-y-3">
        {items.map((item) => {
          const isOpen = openIndices.has(item.index)

          return (
            <PackingItem
              key={`${item.title}-${item.index}`}
              title={item.title}
              description={item.description}
              isOpen={isOpen}
              onToggle={() =>
                setOpenIndices((current) => {
                  const next = new Set(current)

                  if (next.has(item.index)) {
                    next.delete(item.index)
                  } else {
                    next.add(item.index)
                  }

                  return next
                })
              }
            />
          )
        })}
      </div>
    </div>
  )
}
