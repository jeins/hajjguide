import { AlertCircle, BookOpen, CloudOff, Video } from 'lucide-react'
import { useEffect, useMemo } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'

import { Card, EmptyState, SkeletonCard } from '@/components/ui'
import {
  ManasikBukuView,
  ManasikCategoryView,
  ManasikVideoView,
  useManasikData,
} from '@/features/manasik'
import { useAppStore } from '@/store/useAppStore'

function getEmptyStateCopy(error: 'offline-no-cache' | 'fetch-failed' | null) {
  if (error === 'offline-no-cache') {
    return {
      title: 'Konten manasik belum tersedia offline',
      description: 'Buka koneksi internet untuk memuat materi manasik ini pertama kali.',
      icon: <CloudOff className="h-6 w-6" />,
    }
  }

  return {
    title: 'Data manasik belum bisa dimuat',
    description: 'Coba lagi sebentar lagi atau segarkan cache manasik.',
    icon: <AlertCircle className="h-6 w-6" />,
  }
}

export function ManasikPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { subCategoryId } = useParams()
  const setLayoutState = useAppStore((state) => state.setLayoutState)
  const resetLayoutState = useAppStore((state) => state.resetLayoutState)
  const { data, isLoading, error, isOffline, refresh } = useManasikData()

  const activeTab: 'video' | 'buku' = location.pathname.includes('/buku') ? 'buku' : 'video'
  const activeSubCategory = useMemo(
    () => data?.videoSubCategories.find((item) => item.id === subCategoryId),
    [data?.videoSubCategories, subCategoryId]
  )

  useEffect(() => {
    if (subCategoryId && activeSubCategory) {
      setLayoutState({
        title: activeSubCategory.label,
        showBack: true,
        backPath: '/manasik/video',
        actions: [],
        hideBottomNav: false,
      })
      return
    }

    if (activeTab === 'buku') {
      setLayoutState({
        title: 'Manasik Haji',
        showBack: true,
        backPath: '/manasik',
        actions: [],
        hideBottomNav: false,
      })
      return
    }

    setLayoutState({
      title: 'Manasik Haji',
      showBack: false,
      backPath: null,
      actions: [],
      hideBottomNav: false,
    })
  }, [activeSubCategory, activeTab, setLayoutState, subCategoryId])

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

  if (subCategoryId && !activeSubCategory) {
    return (
      <Card>
        <EmptyState
          icon={<Video className="h-6 w-6" />}
          title="Kategori video tidak ditemukan"
          description="Kategori video yang Anda buka belum tersedia pada data Manasik."
          action={{
            label: 'Kembali ke video',
            onClick: () => navigate('/manasik/video'),
          }}
        />
      </Card>
    )
  }

  if (activeTab === 'buku') {
    return <ManasikBukuView bukuItems={data.bukuItems} />
  }

  if (activeSubCategory) {
    return <ManasikVideoView subCategory={activeSubCategory} isOffline={isOffline} />
  }

  if (data.videoSubCategories.length === 0) {
    return (
      <Card>
        <EmptyState
          icon={<BookOpen className="h-6 w-6" />}
          title="Kategori video belum tersedia"
          description="Tambahkan sub-kategori video di public/data/manasik.json untuk menampilkannya di sini."
          action={{
            label: 'Refresh data',
            onClick: () => void refresh(),
          }}
        />
      </Card>
    )
  }

  return (
    <ManasikCategoryView videoSubCategories={data.videoSubCategories} activeTab={activeTab} />
  )
}
