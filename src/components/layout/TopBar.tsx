import type { ReactNode } from 'react'
import { ChevronLeft, List, Search } from 'lucide-react'
import { useLocation, useMatches, useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui'
import { useAppStore, type TopBarAction } from '@/store/useAppStore'

interface RouteHandle {
  title?: string
  showBack?: boolean
}

const rootTabs = new Set(['/', '/doa', '/panduan', '/media', '/ziarah', '/ziyarah'])

export function TopBar() {
  const matches = useMatches()
  const location = useLocation()
  const navigate = useNavigate()
  const layout = useAppStore((state) => state.layout)

  const currentHandle = [...matches]
    .reverse()
    .map((match) => match.handle as RouteHandle | undefined)
    .find((handle) => handle?.title)

  const title = layout.title ?? currentHandle?.title ?? 'Haji Guidance 2026'
  const showBack = layout.showBack ?? currentHandle?.showBack ?? !rootTabs.has(location.pathname)

  const actionButtons: Record<TopBarAction, ReactNode> = {
    'focus-search': (
      <Button
        key="focus-search"
        aria-label="Cari doa"
        className="h-10 w-10 rounded-full px-0"
        variant="ghost"
        onClick={() => {
          if (location.pathname === '/doa') {
            window.dispatchEvent(new CustomEvent('doa:focus-search'))
            return
          }

          navigate('/doa?focus=search')
        }}
      >
        <Search className="h-4 w-4" />
      </Button>
    ),
    'open-doa-index': (
      <Button
        key="open-doa-index"
        aria-label="Buka indeks doa"
        className="h-10 w-10 rounded-full px-0"
        variant="ghost"
        onClick={() => window.dispatchEvent(new CustomEvent('doa:open-index'))}
      >
        <List className="h-4 w-4" />
      </Button>
    ),
  }

  return (
    <header className="top-bar absolute inset-x-0 top-0 z-20 border-b border-[var(--color-divider)] bg-[var(--color-bg)]/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[var(--top-bar-height)] w-full max-w-5xl items-center justify-between px-4 md:px-6 lg:px-8">
        <div className="w-12">
          {showBack ? (
            <Button
              aria-label="Kembali"
              className="h-10 w-10 rounded-full px-0"
              variant="ghost"
              onClick={() => {
                if (layout.backPath) {
                  navigate(layout.backPath)
                  return
                }

                navigate(-1)
              }}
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
        <div className="flex min-w-12 justify-end gap-1">
          {layout.actions.map((action) => actionButtons[action])}
        </div>
      </div>
    </header>
  )
}
