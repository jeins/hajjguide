import { AlertCircle, BookOpen, CloudOff } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import { Card, EmptyState, SkeletonCard } from '@/components/ui'
import {
  DoaCategoryView,
  DoaDetailView,
  DoaIndexSheet,
  DoaListView,
  useDoaData,
} from '@/features/doa'
import { useAppStore } from '@/store/useAppStore'

function getEmptyStateCopy(error: 'offline-no-cache' | 'fetch-failed' | null) {
  if (error === 'offline-no-cache') {
    return {
      title: 'Doa belum tersedia offline',
      description: 'Buka koneksi internet untuk memuat doa ini pertama kali.',
      icon: <CloudOff className="h-6 w-6" />,
    }
  }

  return {
    title: 'Data doa belum bisa dimuat',
    description: 'Coba lagi sebentar lagi atau segarkan cache doa.',
    icon: <AlertCircle className="h-6 w-6" />,
  }
}

export function DoaPage() {
  const navigate = useNavigate()
  const { categoryId, doaIndex } = useParams()
  const [isIndexSheetOpen, setIsIndexSheetOpen] = useState(false)
  const setLayoutState = useAppStore((state) => state.setLayoutState)
  const resetLayoutState = useAppStore((state) => state.resetLayoutState)
  const { categories, isLoading, error, refresh, getCategoryById, getDoaByIndex, searchDoa } =
    useDoaData()

  const category = useMemo(
    () => (categoryId ? getCategoryById(categoryId) : undefined),
    [categoryId, getCategoryById]
  )
  const parsedDoaIndex =
    doaIndex !== undefined && /^\d+$/.test(doaIndex) ? Number.parseInt(doaIndex, 10) : null
  const currentDoa =
    category && parsedDoaIndex !== null ? getDoaByIndex(category.id, parsedDoaIndex) : undefined
  const isDetailView = category !== undefined && currentDoa !== undefined && parsedDoaIndex !== null

  useEffect(() => {
    const handleOpenIndex = () => {
      if (category) {
        setIsIndexSheetOpen(true)
      }
    }

    window.addEventListener('doa:open-index', handleOpenIndex)

    return () => {
      window.removeEventListener('doa:open-index', handleOpenIndex)
    }
  }, [category])

  useEffect(() => {
    if (!categoryId) {
      setLayoutState({
        title: 'Doa & Dzikir',
        showBack: false,
        backPath: null,
        actions: ['focus-search'],
        hideBottomNav: false,
      })
      return
    }

    if (category && isDetailView && currentDoa) {
      setLayoutState({
        title: currentDoa.doaName,
        showBack: true,
        backPath: category.opensDirectly ? '/doa' : `/doa/${category.id}`,
        actions: ['open-doa-index', 'focus-search'],
        hideBottomNav: true,
      })
      return
    }

    if (category) {
      setLayoutState({
        title: category.label,
        showBack: true,
        backPath: '/doa',
        actions: ['open-doa-index', 'focus-search'],
        hideBottomNav: false,
      })
      return
    }

    setLayoutState({
      title: 'Doa & Dzikir',
      showBack: true,
      backPath: '/doa',
      actions: [],
      hideBottomNav: false,
    })
  }, [category, categoryId, currentDoa, isDetailView, setLayoutState])

  useEffect(() => resetLayoutState, [resetLayoutState])

  if (isLoading && categories.length === 0) {
    return (
      <div className="space-y-3">
        <SkeletonCard size="lg" />
        <SkeletonCard size="md" />
        <SkeletonCard size="md" />
      </div>
    )
  }

  if (error && categories.length === 0) {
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

  if (categoryId && !category) {
    return (
      <Card>
        <EmptyState
          icon={<BookOpen className="h-6 w-6" />}
          title="Kategori doa tidak ditemukan"
          description="Kategori yang Anda buka belum tersedia di data lokal."
          action={{
            label: 'Kembali ke daftar',
            onClick: () => navigate('/doa'),
          }}
        />
      </Card>
    )
  }

  if (category && parsedDoaIndex !== null && !currentDoa) {
    return (
      <Card>
        <EmptyState
          icon={<BookOpen className="h-6 w-6" />}
          title="Doa tidak ditemukan"
          description="Nomor doa yang Anda buka tidak tersedia pada kategori ini."
          action={{
            label: 'Lihat daftar doa',
            onClick: () => navigate(`/doa/${category.id}`),
          }}
        />
      </Card>
    )
  }

  return (
    <>
      {!category ? (
        <DoaCategoryView categories={categories} searchDoa={searchDoa} />
      ) : isDetailView && currentDoa ? (
        <DoaDetailView
          category={category}
          item={currentDoa}
          onNavigate={(index) => navigate(`/doa/${category.id}/${index}`)}
        />
      ) : (
        <DoaListView
          category={category}
          onSelect={(index) => navigate(`/doa/${category.id}/${index}`)}
        />
      )}

      <DoaIndexSheet
        open={isIndexSheetOpen}
        category={category ?? null}
        activeIndex={isDetailView ? parsedDoaIndex : null}
        onClose={() => setIsIndexSheetOpen(false)}
        onSelect={(index) => {
          setIsIndexSheetOpen(false)

          if (!category) {
            return
          }

          navigate(`/doa/${category.id}/${index}`)
        }}
      />
    </>
  )
}
