import { useCallback, useEffect, useMemo, useState } from 'react'

interface UsePwaInstallReturn {
  canInstall: boolean
  isInstalled: boolean
  install: () => Promise<void>
  dismiss: () => void
}

export function usePwaInstall(): UsePwaInstallReturn {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [isDismissed, setIsDismissed] = useState(false)
  const [isStandalone, setIsStandalone] = useState<boolean>(() => {
    return (
      window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true
    )
  })

  useEffect(() => {
    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault()
      setDeferredPrompt(event as BeforeInstallPromptEvent)
    }

    const mediaQuery = window.matchMedia('(display-mode: standalone)')
    const handleDisplayModeChange = () => {
      setIsStandalone(mediaQuery.matches || navigator.standalone === true)
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    window.addEventListener('appinstalled', handleDisplayModeChange)
    mediaQuery.addEventListener('change', handleDisplayModeChange)

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
      window.removeEventListener('appinstalled', handleDisplayModeChange)
      mediaQuery.removeEventListener('change', handleDisplayModeChange)
    }
  }, [])

  const canInstall = useMemo(
    () => Boolean(deferredPrompt) && !isStandalone && !isDismissed,
    [deferredPrompt, isDismissed, isStandalone]
  )

  const install = useCallback(async () => {
    if (!deferredPrompt) {
      return
    }

    await deferredPrompt.prompt()
    await deferredPrompt.userChoice
    setDeferredPrompt(null)
  }, [deferredPrompt])

  return {
    canInstall,
    isInstalled: isStandalone,
    install,
    dismiss: () => setIsDismissed(true),
  }
}
