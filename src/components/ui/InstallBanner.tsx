import { Download, Smartphone, X } from 'lucide-react'

import { Button } from '@/components/ui/Button'
import { usePwaInstall } from '@/hooks/usePwaInstall'

export function InstallBanner() {
  const { canInstall, isInstalled, showBanner, installLabel, installDescription, install, dismiss } =
    usePwaInstall()

  if (!showBanner || isInstalled) {
    return null
  }

  return (
    <div className="mb-4">
      <div className="rounded-[20px] border border-[var(--color-border)] bg-[var(--color-surface)] p-3 shadow-[var(--shadow-card)]">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-[14px] bg-[var(--color-primary-light)] text-[var(--color-primary)]">
            <Smartphone className="h-5 w-5" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <p className="text-sm font-bold tracking-[-0.02em] text-[var(--color-text)]">
                  Install Teman Haji
                </p>
                <p className="text-xs leading-5 text-[var(--color-text-muted)]">
                  {installDescription}
                </p>
              </div>
              <button
                type="button"
                onClick={dismiss}
                className="rounded-full p-1 text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-2)]"
                aria-label="Tutup banner install"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 flex justify-end">
              {canInstall ? (
                <Button
                  size="sm"
                  leftIcon={<Download className="h-4 w-4" />}
                  onClick={() => void install()}
                >
                  {installLabel}
                </Button>
              ) : (
                <span className="rounded-full bg-[var(--color-primary-light)] px-3 py-1.5 text-[11px] font-semibold tracking-[0.04em] text-[var(--color-primary)] uppercase">
                  {installLabel}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
