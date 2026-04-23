import { useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

import { InstallBanner, OfflineBanner } from '@/components/ui'
import { useScrollReset } from '@/hooks/useScrollReset'
import { cn } from '@/utils/cn'

import { BottomNav } from './BottomNav'
import { TopBar } from './TopBar'

export function AppShell() {
  const contentRef = useRef<HTMLElement | null>(null)
  const location = useLocation()
  const hideBottomNav = location.pathname === '/chat'

  useScrollReset(contentRef)

  return (
    <div className="relative mx-auto h-dvh w-full overflow-hidden bg-[var(--color-bg)] text-[var(--color-text)]">
      <TopBar />
      {!hideBottomNav ? <OfflineBanner /> : null}
      <main
        ref={contentRef}
        className={cn(
          'page-content absolute inset-x-0 top-0 bottom-0 px-4 pt-[calc(var(--top-bar-height)+var(--safe-area-top)+1rem)] md:px-6 lg:px-8',
          hideBottomNav ? 'page-content--no-bottom-nav overflow-hidden' : 'overflow-y-auto'
        )}
      >
        <div className="mx-auto w-full max-w-5xl">
          {!hideBottomNav ? <InstallBanner /> : null}
          <Outlet />
        </div>
      </main>
      {!hideBottomNav ? <BottomNav /> : null}
    </div>
  )
}
