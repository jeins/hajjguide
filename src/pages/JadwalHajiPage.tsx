import { AlertCircle, CalendarDays, CloudOff } from 'lucide-react'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

import { Card, EmptyState, SkeletonCard } from '@/components/ui'
import { JadwalHajiView, useJadwalHajiData } from '@/features/jadwalHaji'
import { useAppStore } from '@/store/useAppStore'

function getEmptyStateCopy(error: 'offline-no-cache' | 'fetch-failed' | null) {
  if (error === 'offline-no-cache') {
    return {
      title: 'Jadwal haji belum tersedia offline',
      description: 'Buka koneksi internet untuk memuat jadwal ini pertama kali.',
      icon: <CloudOff className="h-6 w-6" />,
    }
  }

  return {
    title: 'Data jadwal haji belum bisa dimuat',
    description: 'Coba lagi sebentar lagi atau segarkan cache jadwal.',
    icon: <AlertCircle className="h-6 w-6" />,
  }
}

export function JadwalHajiPage() {
  const navigate = useNavigate()
  const setLayoutState = useAppStore((state) => state.setLayoutState)
  const resetLayoutState = useAppStore((state) => state.resetLayoutState)
  const { data, isLoading, error, refresh } = useJadwalHajiData()

  useEffect(() => {
    setLayoutState({
      title: 'Jadwal Haji 2026',
      showBack: true,
      backPath: '/',
      actions: [],
      hideBottomNav: false,
    })
  }, [setLayoutState])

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

  if (!data || data.days.length === 0) {
    return (
      <Card>
        <EmptyState
          icon={<CalendarDays className="h-6 w-6" />}
          title="Jadwal haji belum tersedia"
          description="Tambahkan data hari dan aktivitas di public/data/jadwalHaji.json."
          action={{
            label: 'Kembali ke beranda',
            onClick: () => navigate('/'),
          }}
        />
      </Card>
    )
  }

  return <JadwalHajiView days={data.days} />
}
