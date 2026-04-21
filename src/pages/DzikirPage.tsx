import { BookHeart, MoonStar } from 'lucide-react'

import { Badge, Card, EmptyState, SkeletonCard } from '@/components/ui'
import { useJsonCache } from '@/hooks/useJsonCache'
import type { DzikirItem } from '@/types'

function getDzikirDescription(
  error: 'offline-no-cache' | 'fetch-failed' | null,
  count: number
): string {
  if (error === 'offline-no-cache') {
    return count > 0
      ? 'Offline · menampilkan dzikir yang sudah tersimpan di perangkat.'
      : 'Buka koneksi internet untuk memuat konten dzikir ini pertama kali.'
  }

  if (error === 'fetch-failed') {
    return 'Konten dzikir belum bisa diperbarui. Coba lagi sebentar lagi.'
  }

  return `Cache key "dzikir" siap digunakan. Saat ini ada ${count} item lokal.`
}

export function DzikirPage() {
  const { data, error, isLoading, refresh } = useJsonCache<DzikirItem[]>(
    'dzikir',
    '/data/dzikir.json'
  )

  if (isLoading && !data) {
    return <SkeletonCard size="lg" />
  }

  return (
    <div className="space-y-4 pb-4">
      <Card>
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-2">
            <Badge variant="gold">Placeholder</Badge>
            <h1 className="text-lg font-bold tracking-[-0.02em] text-[var(--color-text)]">
              Dzikir Harian
            </h1>
            <p className="text-sm leading-6 text-[var(--color-text-muted)]">
              Rute tambahan ini membuktikan bahwa shell dan hash router menangani halaman di luar
              empat tab utama.
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-gold-light)] text-[var(--color-gold)]">
            <BookHeart className="h-5 w-5" />
          </div>
        </div>
      </Card>

      <Card>
        <EmptyState
          icon={<MoonStar className="h-6 w-6" />}
          title="Konten dzikir belum diisi"
          description={getDzikirDescription(error, data?.length ?? 0)}
          action={{
            label: 'Refresh cache',
            onClick: () => void refresh(),
          }}
        />
      </Card>
    </div>
  )
}
