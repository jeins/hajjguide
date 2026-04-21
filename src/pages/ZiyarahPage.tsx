import { MapPinned, RefreshCw } from 'lucide-react'

import { Badge, Button, Card, EmptyState, SkeletonCard } from '@/components/ui'
import { useJsonCache } from '@/hooks/useJsonCache'
import type { ZiyarahItem } from '@/types'

function getZiyarahDescription(
  error: 'offline-no-cache' | 'fetch-failed' | null,
  count: number
): string {
  if (error === 'offline-no-cache') {
    return count > 0
      ? 'Offline · menampilkan data ziyarah yang sudah tersimpan.'
      : 'Buka koneksi internet untuk memuat data ziyarah ini pertama kali.'
  }

  if (error === 'fetch-failed') {
    return 'Data ziyarah belum bisa diperbarui. Coba lagi sebentar lagi.'
  }

  return `File /public/data/ziyarah.json tersedia dan saat ini berisi ${count} item.`
}

export function ZiyarahPage() {
  const { data, error, isLoading, refresh } = useJsonCache<ZiyarahItem[]>(
    'ziyarah',
    '/data/ziyarah.json'
  )

  return (
    <div className="space-y-4 pb-4">
      <Card>
        <div className="flex items-center justify-between gap-3">
          <div className="space-y-2">
            <Badge>Ziyarah</Badge>
            <h1 className="text-lg font-bold tracking-[-0.02em] text-[var(--color-text)]">
              Lokasi Ziyarah
            </h1>
            <p className="text-sm leading-6 text-[var(--color-text-muted)]">
              Placeholder card Nusuk-style untuk daftar tempat ziyarah yang akan diisi pada fase
              berikutnya.
            </p>
          </div>
          <Button
            variant="ghost"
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
            icon={<MapPinned className="h-6 w-6" />}
            title="Data ziyarah masih kosong"
            description={getZiyarahDescription(error, data?.length ?? 0)}
          />
        </Card>
      )}
    </div>
  )
}
