import { GraduationCap } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { Card } from '@/components/ui'

import { ResourceTabBar } from '../components/ResourceTabBar'
import { VideoSubCategoryCard } from '../components/VideoSubCategoryCard'
import type { VideoSubCategory } from '../types/manasik.types'

interface ManasikCategoryViewProps {
  videoSubCategories: VideoSubCategory[]
  activeTab: 'video' | 'buku'
}

export function ManasikCategoryView({
  videoSubCategories,
  activeTab,
}: ManasikCategoryViewProps) {
  const navigate = useNavigate()

  return (
    <div className="space-y-4 pb-4">
      <ResourceTabBar
        activeTab={activeTab}
        onChange={(tab) => navigate(tab === 'buku' ? '/manasik/buku' : '/manasik/video')}
      />

      <Card className="bg-[linear-gradient(145deg,_rgba(1,105,111,1)_0%,_rgba(39,139,145,0.92)_100%)] text-white">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-white">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div className="space-y-1.5">
            <p className="text-lg font-bold tracking-[-0.02em]">Materi Manasik Haji</p>
            <p className="text-sm leading-6 text-white/80">
              Pilih kategori video untuk membuka pemutar dan playlist pembelajaran manasik.
            </p>
          </div>
        </div>
      </Card>

      {videoSubCategories.map((subCategory) => (
        <VideoSubCategoryCard
          key={subCategory.id}
          label={subCategory.label}
          videoCount={subCategory.videoCount}
          onClick={() => navigate(`/manasik/video/${subCategory.id}`)}
        />
      ))}
    </div>
  )
}
