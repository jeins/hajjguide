import { BookOpen, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Badge, Card, EmptyState, SkeletonCard } from '@/components/ui'
import { useJsonCache } from '@/hooks/useJsonCache'
import type { DoaItem } from '@/types'

function getDoaDescription(error: 'offline-no-cache' | 'fetch-failed' | null, count: number): string {
  if (error === 'offline-no-cache') {
    return count > 0
      ? 'Offline · menampilkan data doa yang sudah pernah tersimpan.'
      : 'Buka koneksi internet untuk memuat data doa ini pertama kali.'
  }

  if (error === 'fetch-failed') {
    return 'Data doa belum bisa diperbarui. Coba lagi sebentar lagi.'
  }

  return `Placeholder JSON aktif. Saat ini ada ${count} item di /public/data/doa.json.`
}

export function DoaPage() {
  const { data, error, isLoading, refresh } = useJsonCache<DoaItem[]>('doa', '/data/doa.json')

  if (isLoading && !data) {
    return (
      <div className="space-y-3">
        <SkeletonCard size="lg" />
        <SkeletonCard size="md" />
      </div>
    )
  }

  return (
    <div className="space-y-4 pb-4">
      <Card>
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-2">
            <Badge>Placeholder</Badge>
            <h1 className="text-lg font-bold tracking-[-0.02em] text-[var(--color-text)]">
              Koleksi Doa
            </h1>
            <p className="text-sm leading-6 text-[var(--color-text-muted)]">
              Struktur halaman sudah siap. Data akan dibaca sekali dari JSON lokal lalu disimpan di
              cache Zustand.
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-primary-light)] text-[var(--color-primary)]">
            <BookOpen className="h-5 w-5" />
          </div>
        </div>
      </Card>

      <Card>
        <EmptyState
          icon={<Sparkles className="h-6 w-6" />}
          title="Belum ada data doa"
          description={getDoaDescription(error, data?.length ?? 0)}
          action={{
            label: 'Muat ulang',
            onClick: () => void refresh(),
          }}
        />
      </Card>

      <Card className="bg-[var(--color-surface-2)]">
        <p className="text-sm leading-6 text-[var(--color-text-muted)]">
          Halaman dzikir placeholder tersedia terpisah di{' '}
          <Link className="font-semibold text-[var(--color-primary)]" to="/dzikir">
            /dzikir
          </Link>
          .
        </p>
      </Card>
    </div>
  )
}
