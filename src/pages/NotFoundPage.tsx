import { Compass, House } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { Button, Card, EmptyState } from '@/components/ui'

export function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <div className="space-y-4 pb-4">
      <Card>
        <EmptyState
          icon={<Compass className="h-6 w-6" />}
          title="Rute tidak ditemukan"
          description="Hash route ini belum tersedia. Kembali ke beranda untuk melanjutkan navigasi."
        />
        <div className="mt-4 flex justify-center">
          <Button leftIcon={<House className="h-4 w-4" />} onClick={() => navigate('/')}>
            Kembali ke Beranda
          </Button>
        </div>
      </Card>
    </div>
  )
}
