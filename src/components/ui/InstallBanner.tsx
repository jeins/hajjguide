import { Download, X } from 'lucide-react'

import { Button } from '@/components/ui/Button'
import { usePwaInstall } from '@/hooks/usePwaInstall'

export function InstallBanner() {
  const { canInstall, isInstalled, install, dismiss } = usePwaInstall()

  if (!canInstall || isInstalled) {
    return null
  }

  return (
    <div className="absolute inset-x-4 bottom-[calc(var(--bottom-nav-height)+var(--safe-area-bottom)+0.75rem)] z-30">
      <div className="rounded-[20px] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-modal)]">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="text-sm font-bold tracking-[-0.01em]">Install Haji Guidance</p>
            <p className="text-sm leading-6 text-[var(--color-text-muted)]">
              Akses panduan haji kapan saja, termasuk offline.
            </p>
          </div>
          <button
            type="button"
            onClick={dismiss}
            className="rounded-full p-1 text-[var(--color-text-muted)]"
            aria-label="Tutup banner install"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-3 flex justify-end">
          <Button size="sm" leftIcon={<Download className="h-4 w-4" />} onClick={() => void install()}>
            Install Sekarang
          </Button>
        </div>
      </div>
    </div>
  )
}
