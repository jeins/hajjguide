import { useNavigate } from 'react-router-dom'

import { Badge, Card } from '@/components/ui'

import { PanduanCategoryCard } from '../components/PanduanCategoryCard'
import type { PanduanCategory } from '../types/panduan.types'

interface PanduanCategoryViewProps {
  categories: PanduanCategory[]
}

export function PanduanCategoryView({ categories }: PanduanCategoryViewProps) {
  const navigate = useNavigate()

  return (
    <div className="space-y-4 pb-4">
      <Card className="bg-[linear-gradient(145deg,_rgba(1,105,111,1)_0%,_rgba(39,139,145,0.92)_100%)] text-white">
        <div className="space-y-2">
          <Badge className="bg-white/16 text-white" variant="gold">
            Panduan Jamaah
          </Badge>
          <p className="text-lg font-bold tracking-[-0.02em]">Panduan Haji & Umrah</p>
          <p className="text-sm leading-6 text-white/80">
            Buka panduan ibadah, larangan ihram, dan checklist barang perjalanan dalam satu tempat.
          </p>
        </div>
      </Card>

      {categories.map((category) => (
        <PanduanCategoryCard
          key={category.id}
          icon={category.icon}
          label={category.label}
          description={category.description}
          count={category.count}
          accentClassName={category.accentClassName}
          onClick={() => navigate(category.route)}
        />
      ))}
    </div>
  )
}
