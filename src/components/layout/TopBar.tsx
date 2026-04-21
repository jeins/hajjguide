import { ChevronLeft } from 'lucide-react'
import { useLocation, useMatches, useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui'

interface RouteHandle {
  title?: string
  showBack?: boolean
}

const rootTabs = new Set(['/', '/doa', '/ziyarah', '/manasik'])

export function TopBar() {
  const matches = useMatches()
  const location = useLocation()
  const navigate = useNavigate()

  const currentHandle = [...matches]
    .reverse()
    .map((match) => match.handle as RouteHandle | undefined)
    .find((handle) => handle?.title)

  const title = currentHandle?.title ?? 'Haji Guidance 2026'
  const showBack = currentHandle?.showBack ?? !rootTabs.has(location.pathname)

  return (
    <header className="top-bar absolute inset-x-0 top-0 z-20 border-b border-[var(--color-divider)] bg-[var(--color-bg)]/95 backdrop-blur-xl">
      <div className="flex h-[var(--top-bar-height)] items-center justify-between px-4">
        <div className="w-12">
          {showBack ? (
            <Button
              aria-label="Kembali"
              className="h-10 w-10 rounded-full px-0"
              variant="ghost"
              onClick={() => navigate(-1)}
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
          ) : null}
        </div>
        <div className="min-w-0 flex-1 text-center">
          <p className="truncate text-sm font-semibold tracking-[-0.01em] text-[var(--color-text)]">
            {title}
          </p>
        </div>
        <div className="w-12" />
      </div>
    </header>
  )
}
