import { useCallback, useEffect, useMemo, useState } from 'react'

interface UsePwaInstallReturn {
  canInstall: boolean
  isInstalled: boolean
  showBanner: boolean
  installLabel: string
  installDescription: string
  install: () => Promise<void>
  dismiss: () => void
}

function getInstallCopy(userAgent: string, canInstall: boolean) {
  const normalizedAgent = userAgent.toLowerCase()
  const isIos = /iphone|ipad|ipod/.test(normalizedAgent)
  const isAndroid = /android/.test(normalizedAgent)

  if (canInstall) {
    return {
      label: 'Install App',
      description:
        'Tambahkan ke layar utama agar terasa seperti aplikasi mobile dan tetap nyaman dipakai offline.',
    }
  }

  if (isIos) {
    return {
      label: 'Buka Safari',
      description:
        'Di Safari, ketuk Share lalu pilih Add to Home Screen agar Teman Haji terpasang seperti aplikasi.',
    }
  }

  if (isAndroid) {
    return {
      label: 'Pakai menu browser',
      description:
        'Jika tombol install belum muncul, buka menu browser lalu pilih Install app atau Add to Home screen.',
    }
  }

  return {
    label: 'Install via browser',
    description:
      'Gunakan menu browser atau ikon install di address bar untuk menambahkan Teman Haji sebagai aplikasi.',
  }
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

  const installCopy = useMemo(
    () => getInstallCopy(window.navigator.userAgent, canInstall),
    [canInstall]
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
    showBanner: !isStandalone && !isDismissed,
    installLabel: installCopy.label,
    installDescription: installCopy.description,
    install,
    dismiss: () => setIsDismissed(true),
  }
}
