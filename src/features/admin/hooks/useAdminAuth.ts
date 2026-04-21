import { useEffect, useMemo, useState } from 'react'

import { useAdminStore } from '@/features/admin/store/useAdminStore'

interface AdminAuthState {
  isAuthenticated: boolean
  loginError: string | null
  isLocked: boolean
  remainingLockSeconds: number
  login: (password: string) => boolean
  logout: () => void
  clearLoginError: () => void
}

export function useAdminAuth(): AdminAuthState {
  const isAuthenticated = useAdminStore((state) => state.isAuthenticated)
  const failedAttempts = useAdminStore((state) => state.failedAttempts)
  const lockedUntil = useAdminStore((state) => state.lockedUntil)
  const setAuthenticated = useAdminStore((state) => state.setAuthenticated)
  const incrementFailedAttempts = useAdminStore((state) => state.incrementFailedAttempts)
  const resetFailedAttempts = useAdminStore((state) => state.resetFailedAttempts)
  const lockAdmin = useAdminStore((state) => state.lockAdmin)
  const logoutStore = useAdminStore((state) => state.logout)
  const [loginError, setLoginError] = useState<string | null>(null)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!lockedUntil) {
      return
    }

    const interval = window.setInterval(() => {
      setNow(Date.now())
    }, 250)

    return () => window.clearInterval(interval)
  }, [lockedUntil])

  useEffect(() => {
    if (lockedUntil && now >= lockedUntil) {
      resetFailedAttempts()
      setLoginError(null)
    }
  }, [lockedUntil, now, resetFailedAttempts])

  const remainingLockSeconds = useMemo(() => {
    if (!lockedUntil) {
      return 0
    }

    return Math.max(0, Math.ceil((lockedUntil - now) / 1000))
  }, [lockedUntil, now])

  useEffect(() => {
    if (remainingLockSeconds > 0) {
      setLoginError(`Terlalu banyak percobaan. Coba lagi dalam ${remainingLockSeconds}s...`)
    }
  }, [remainingLockSeconds])

  const login = (password: string) => {
    const expectedPassword = import.meta.env.VITE_ADMIN_PASSWORD

    if (lockedUntil && Date.now() < lockedUntil) {
      setLoginError(`Terlalu banyak percobaan. Coba lagi dalam ${remainingLockSeconds}s...`)
      return false
    }

    if (!expectedPassword) {
      setLoginError('Password admin belum dikonfigurasi.')
      return false
    }

    if (password === expectedPassword) {
      setAuthenticated(true)
      resetFailedAttempts()
      setLoginError(null)
      return true
    }

    incrementFailedAttempts()
    const nextFailedAttempts = failedAttempts + 1

    if (nextFailedAttempts >= 3) {
      lockAdmin()
      setLoginError('Terlalu banyak percobaan. Coba lagi dalam 5s...')
      return false
    }

    setLoginError('Password salah. Coba lagi.')
    return false
  }

  return {
    isAuthenticated,
    loginError,
    isLocked: remainingLockSeconds > 0,
    remainingLockSeconds,
    login,
    logout: logoutStore,
    clearLoginError: () => setLoginError(null),
  }
}
