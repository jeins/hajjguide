import { AlertCircle, BookOpen, CloudOff } from 'lucide-react'
import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import { Card, EmptyState, SkeletonCard } from '@/components/ui'
import {
  BarangKoperView,
  LaranganIhramView,
  PanduanCategoryView,
  PanduanUmrahView,
  usePanduanData,
  type PanduanCategory,
} from '@/features/panduan'
import { useAppStore } from '@/store/useAppStore'

function getEmptyStateCopy(error: 'offline-no-cache' | 'fetch-failed' | null) {
  if (error === 'offline-no-cache') {
    return {
      title: 'Panduan belum tersedia offline',
      description: 'Buka koneksi internet untuk memuat panduan ini pertama kali.',
      icon: <CloudOff className="h-6 w-6" />,
    }
  }

  return {
    title: 'Data panduan belum bisa dimuat',
    description: 'Coba lagi sebentar lagi atau segarkan cache panduan.',
    icon: <AlertCircle className="h-6 w-6" />,
  }
}

export function PanduanPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const setLayoutState = useAppStore((state) => state.setLayoutState)
  const resetLayoutState = useAppStore((state) => state.resetLayoutState)
  const { data, isLoading, error, refresh } = usePanduanData()

  const routeKey = location.pathname.replace('/panduan', '').replace(/^\//, '')

  useEffect(() => {
    const layoutMap: Record<string, { title: string; backPath: string | null; showBack: boolean }> = {
      '': { title: 'Panduan Haji', backPath: null, showBack: false },
      umrah: { title: 'Panduan Umrah', backPath: '/panduan', showBack: true },
      larangan: { title: 'Larangan Ihram', backPath: '/panduan', showBack: true },
      'koper-besar': { title: 'Koper Besar', backPath: '/panduan', showBack: true },
      'koper-kecil': { title: 'Koper Kecil / Kabin', backPath: '/panduan', showBack: true },
    }

    const current = layoutMap[routeKey] ?? layoutMap['']!

    setLayoutState({
      title: current.title,
      showBack: current.showBack,
      backPath: current.backPath,
      actions: [],
      hideBottomNav: false,
    })
  }, [routeKey, setLayoutState])

  useEffect(() => resetLayoutState, [resetLayoutState])

  if (isLoading && !data) {
    return (
      <div className="space-y-3">
        <SkeletonCard size="lg" />
        <SkeletonCard size="md" />
        <SkeletonCard size="md" />
      </div>
    )
  }

  if (error && !data) {
    const copy = getEmptyStateCopy(error)

    return (
      <Card>
        <EmptyState
          icon={copy.icon}
          title={copy.title}
          description={copy.description}
          action={{
            label: 'Muat ulang',
            onClick: () => void refresh(),
          }}
        />
      </Card>
    )
  }

  if (!data) {
    return null
  }

  const categories: PanduanCategory[] = [
    {
      id: 'umrah',
      label: 'Panduan Umrah',
      description: 'Langkah demi langkah ibadah umrah.',
      icon: '📋',
      route: '/panduan/umrah',
      count: data.panduanUmrah.length,
      accentClassName: 'bg-[var(--color-primary-light)]',
    },
    {
      id: 'larangan',
      label: 'Larangan Ihram',
      description: 'Hal yang dilarang saat berihram.',
      icon: '🚫',
      route: '/panduan/larangan',
      count: data.laranganIhram.length,
      accentClassName: 'bg-[rgba(220,38,38,0.08)]',
    },
    {
      id: 'koper-besar',
      label: 'Koper Besar',
      description: 'Perlengkapan utama perjalanan.',
      icon: '🧳',
      route: '/panduan/koper-besar',
      count: data.barangKoperBesar.length,
      accentClassName: 'bg-[rgba(245,158,11,0.10)]',
    },
    {
      id: 'koper-kecil',
      label: 'Koper Kecil / Kabin',
      description: 'Barang penting di tas tangan.',
      icon: '👜',
      route: '/panduan/koper-kecil',
      count: data.barangKoperKecil.length,
      accentClassName: 'bg-[rgba(124,58,237,0.08)]',
    },
  ]

  if (routeKey === '') {
    return <PanduanCategoryView categories={categories} />
  }

  if (routeKey === 'umrah') {
    return <PanduanUmrahView items={data.panduanUmrah} />
  }

  if (routeKey === 'larangan') {
    return <LaranganIhramView items={data.laranganIhram} />
  }

  if (routeKey === 'koper-besar') {
    return <BarangKoperView type="besar" items={data.barangKoperBesar} />
  }

  if (routeKey === 'koper-kecil') {
    return <BarangKoperView type="kecil" items={data.barangKoperKecil} />
  }

  return (
    <Card>
      <EmptyState
        icon={<BookOpen className="h-6 w-6" />}
        title="Halaman panduan tidak ditemukan"
        description="Bagian panduan yang Anda buka belum tersedia pada data lokal."
        action={{
          label: 'Kembali ke panduan',
          onClick: () => navigate('/panduan'),
        }}
      />
    </Card>
  )
}
