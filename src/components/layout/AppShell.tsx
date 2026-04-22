import { useRef } from 'react'
import { Outlet } from 'react-router-dom'

import { InstallBanner, OfflineBanner } from '@/components/ui'
import { useScrollReset } from '@/hooks/useScrollReset'

import { BottomNav } from './BottomNav'
import { TopBar } from './TopBar'

export function AppShell() {
  const contentRef = useRef<HTMLElement | null>(null)

  useScrollReset(contentRef)

  return (
    <div className="relative mx-auto h-dvh w-full overflow-hidden bg-[var(--color-bg)] text-[var(--color-text)]">
      <TopBar />
      <OfflineBanner />
      <main
        ref={contentRef}
        className="page-content absolute inset-x-0 top-0 bottom-0 overflow-y-auto px-4 pt-[calc(var(--top-bar-height)+var(--safe-area-top)+1rem)] md:px-6 lg:px-8"
      >
        <div className="mx-auto w-full max-w-5xl">
          <InstallBanner />
          <Outlet />
        </div>
      </main>
      <BottomNav />
    </div>
  )
}
