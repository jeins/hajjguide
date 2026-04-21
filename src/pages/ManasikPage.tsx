import { ListChecks, RefreshCw } from 'lucide-react'

import { Badge, Button, Card, EmptyState, SkeletonCard } from '@/components/ui'
import { useJsonCache } from '@/hooks/useJsonCache'
import type { ManasikItem } from '@/types'

function getManasikDescription(
  error: 'offline-no-cache' | 'fetch-failed' | null,
  count: number
): string {
  if (error === 'offline-no-cache') {
    return count > 0
      ? 'Offline · menampilkan langkah manasik yang sudah tersimpan.'
      : 'Buka koneksi internet untuk memuat data manasik ini pertama kali.'
  }

  if (error === 'fetch-failed') {
    return 'Data manasik belum bisa diperbarui. Coba lagi sebentar lagi.'
  }

  return `Placeholder JSON aktif. Saat ini ada ${count} langkah di cache lokal.`
}

export function ManasikPage() {
  const { data, error, isLoading, refresh } = useJsonCache<ManasikItem[]>(
    'manasik',
    '/data/manasik.json'
  )

  return (
    <div className="space-y-4 pb-4">
      <Card>
        <div className="flex items-center justify-between gap-3">
          <div className="space-y-2">
            <Badge variant="gold">Urutan Ibadah</Badge>
            <h1 className="text-lg font-bold tracking-[-0.02em] text-[var(--color-text)]">
              Panduan Manasik
            </h1>
            <p className="text-sm leading-6 text-[var(--color-text-muted)]">
              Halaman ini menyiapkan pola list, status, dan refresh cache sebelum konten manasik
              yang sebenarnya ditambahkan.
            </p>
          </div>
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<RefreshCw className="h-4 w-4" />}
            onClick={() => void refresh()}
          >
            Refresh
          </Button>
        </div>
      </Card>

      {isLoading && !data ? (
        <SkeletonCard size="lg" />
      ) : (
        <Card>
          <EmptyState
            icon={<ListChecks className="h-6 w-6" />}
            title="Langkah manasik belum tersedia"
            description={getManasikDescription(error, data?.length ?? 0)}
          />
        </Card>
      )}
    </div>
  )
}
