import { Download, FileText } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components/ui'

import type { BukuItem } from '../types/manasik.types'

interface BookItemProps {
  item: BukuItem
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

export function BookItem({ item }: BookItemProps) {
  const [isLoading, setIsLoading] = useState(false)

  return (
    <div className="flex items-center gap-4 rounded-[var(--radius-lg)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)]">
      <div className="category-icon-circle text-[var(--color-primary)]">
        <FileText className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-base font-semibold text-[var(--color-text)]">{item.judul}</p>
      </div>
      <Button
        className="btn-unduh"
        variant="ghost"
        size="sm"
        isLoading={isLoading}
        leftIcon={!isLoading ? <Download className="h-4 w-4" /> : undefined}
        onClick={async () => {
          if (isLoading) {
            return
          }

          setIsLoading(true)
          await wait(300)
          window.open(item.downloadUrl, '_blank', 'noopener,noreferrer')
          setIsLoading(false)
        }}
      >
        Unduh
      </Button>
    </div>
  )
}
