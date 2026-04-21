import { useNavigate } from 'react-router-dom'

import { ResourceTabBar } from '../components/ResourceTabBar'
import { BookItem } from '../components/BookItem'
import type { BukuItem } from '../types/manasik.types'

interface ManasikBukuViewProps {
  bukuItems: BukuItem[]
}

export function ManasikBukuView({ bukuItems }: ManasikBukuViewProps) {
  const navigate = useNavigate()

  return (
    <div className="space-y-4 pb-4">
      <ResourceTabBar
        activeTab="buku"
        onChange={(tab) => navigate(tab === 'buku' ? '/manasik/buku' : '/manasik/video')}
      />

      <div className="space-y-3">
        {bukuItems.map((item) => (
          <BookItem key={`${item.index}-${item.judul}`} item={item} />
        ))}
      </div>
    </div>
  )
}
