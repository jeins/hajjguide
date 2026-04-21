import type { ReactNode } from 'react'
import { ArrowLeft, LogOut } from 'lucide-react'

import { Button } from '@/components/ui'

interface AdminShellProps {
  sidebar: ReactNode
  children: ReactNode
  onBackToApp: () => void
  onLogout: () => void
}

function KaabaGlyph() {
  return (
    <svg viewBox="0 0 64 64" className="h-8 w-8 text-[var(--color-primary)]" aria-hidden="true">
      <path
        d="M18 16h28l4 8v24H14V24l4-8Z"
        fill="currentColor"
        opacity="0.12"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <path d="M18 16h28" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M14 24h36" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M23 30h18v18H23z" fill="currentColor" opacity="0.92" />
      <path d="M38 31h3v7h-3z" fill="#d19900" />
    </svg>
  )
}

export function AdminShell({ sidebar, children, onBackToApp, onLogout }: AdminShellProps) {
  return (
    <div className="min-h-dvh bg-[var(--color-bg)] text-[var(--color-text)]">
      <header className="admin-header">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <KaabaGlyph />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold tracking-[-0.02em]">Haji Guidance · Admin</p>
            <p className="truncate text-xs text-[var(--color-text-muted)]">Admin Control Panel</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<ArrowLeft className="h-4 w-4" />}
            onClick={onBackToApp}
          >
            Kembali ke App
          </Button>
          <Button
            variant="danger"
            size="sm"
            leftIcon={<LogOut className="h-4 w-4" />}
            onClick={onLogout}
          >
            Logout
          </Button>
        </div>
      </header>

      <div className="mx-auto flex min-h-[calc(100dvh-56px)] max-w-[1440px] flex-col md:flex-row">
        {sidebar}
        <section className="min-w-0 flex-1">{children}</section>
      </div>
    </div>
  )
}
