import { MapPinned, RefreshCw } from 'lucide-react'

import { Badge, Button, Card, EmptyState, SkeletonCard } from '@/components/ui'
import { useJsonCache } from '@/hooks/useJsonCache'
import type { ZiyarahItem } from '@/types'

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
            onClick={refresh}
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
            description={
              error
                ? error
                : `File /public/data/ziyarah.json tersedia dan saat ini berisi ${data?.length ?? 0} item.`
            }
          />
        </Card>
      )}
    </div>
  )
}
