import { AlertCircle, MapPin, WifiOff } from 'lucide-react'
import { useEffect, useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import { Card, EmptyState } from '@/components/ui'
import {
  useZiarahData,
  type ZiarahCity,
  type ZiarahPlace,
  ZiarahDetailView,
  ZiarahListView,
  ZiarahSkeleton,
} from '@/features/ziarah'
import { useAppStore } from '@/store/useAppStore'

function isZiarahCity(value: string | undefined): value is ZiarahCity {
  return value === 'makkah' || value === 'madinah'
}

export function ZiyarahPage() {
  const navigate = useNavigate()
  const { city: cityParam, placeId } = useParams()
  const setLayoutState = useAppStore((state) => state.setLayoutState)
  const resetLayoutState = useAppStore((state) => state.resetLayoutState)
  const { data, isLoading, error, isOffline, refresh } = useZiarahData()

  const isDetailRoute = typeof placeId === 'string'
  const hasCitySegment = cityParam !== undefined
  const validCity = isZiarahCity(cityParam) ? cityParam : null
  const activeCity: ZiarahCity = validCity ?? 'makkah'

  const currentPlace = useMemo(() => {
    if (!data || !validCity || !placeId) {
      return null
    }

    return data[validCity].find((place) => place.id === placeId) ?? null
  }, [data, placeId, validCity])

  useEffect(() => {
    setLayoutState({
      title: isDetailRoute ? '' : 'Ziarah',
      showBack: isDetailRoute,
      backPath: null,
      actions: [],
      hideBottomNav: false,
    })
  }, [isDetailRoute, setLayoutState])

  useEffect(() => resetLayoutState, [resetLayoutState])

  if (isLoading && !data) {
    return <ZiarahSkeleton variant={isDetailRoute ? 'detail' : 'list'} />
  }

  if (error && !data) {
    return (
      <Card>
        <EmptyState
          icon={
            isOffline ? <WifiOff className="h-6 w-6" /> : <AlertCircle className="h-6 w-6" />
          }
          title={isOffline ? 'Tidak Ada Koneksi' : 'Gagal Memuat Data'}
          description={error}
          action={{
            label: 'Coba Lagi',
            onClick: () => void refresh(),
          }}
        />
      </Card>
    )
  }

  if (!data) {
    return null
  }

  if (hasCitySegment && !validCity) {
    return (
      <Card>
        <EmptyState
          icon={<MapPin className="h-6 w-6" />}
          title="Kota Tidak Ditemukan"
          description="Rute ziarah yang Anda buka tidak tersedia."
          action={{
            label: 'Kembali ke Daftar Ziarah',
            onClick: () => navigate('/ziarah'),
          }}
        />
      </Card>
    )
  }

  if (isDetailRoute) {
    if (!currentPlace) {
      return (
        <Card>
          <EmptyState
            icon={<MapPin className="h-6 w-6" />}
            title="Lokasi Tidak Ditemukan"
            description="Lokasi ziarah yang Anda buka belum tersedia pada data lokal."
            action={{
              label: 'Kembali ke Daftar Ziarah',
              onClick: () => navigate('/ziarah'),
            }}
          />
        </Card>
      )
    }

    return <ZiarahDetailView place={currentPlace} />
  }

  return (
    <ZiarahListView
      data={data}
      activeCity={activeCity}
      onChangeCity={(city) => navigate(`/ziarah/${city}`)}
      onSelectPlace={(place: ZiarahPlace) => navigate(`/ziarah/${place.city}/${place.id}`)}
    />
  )
}
