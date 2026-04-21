import { useEffect, useMemo, useState } from 'react'
import { Eye, EyeOff, Lock, ShieldCheck, TriangleAlert } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { Button, Card } from '@/components/ui'
import { useAdminAuth } from '@/features/admin/hooks/useAdminAuth'
import { cn } from '@/utils/cn'

function KaabaMark() {
  return (
    <svg viewBox="0 0 64 64" className="h-12 w-12 text-[var(--color-primary)]" aria-hidden="true">
      <path
        d="M18 16h28l4 8v24H14V24l4-8Z"
        fill="currentColor"
        opacity="0.12"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <path d="M18 16h28" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M14 24h36" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M22 29h20v19H22z" fill="currentColor" opacity="0.92" />
      <path d="M38 30h4v8h-4z" fill="#d19900" />
    </svg>
  )
}

export function AdminLoginPage() {
  const navigate = useNavigate()
  const { isAuthenticated, login, loginError, clearLoginError, isLocked, remainingLockSeconds } =
    useAdminAuth()
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [shakeToken, setShakeToken] = useState(0)

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin', { replace: true })
    }
  }, [isAuthenticated, navigate])

  const helperText = useMemo(() => {
    if (isLocked) {
      return `Terlalu banyak percobaan. Coba lagi dalam ${remainingLockSeconds}s...`
    }

    return loginError
  }, [isLocked, loginError, remainingLockSeconds])

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const success = login(password)

    if (success) {
      navigate('/admin', { replace: true })
      return
    }

    setShakeToken((current) => current + 1)
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-[var(--color-bg)] px-4">
      <Card className="w-full max-w-[380px] overflow-hidden p-0">
        <div className="bg-[linear-gradient(180deg,_rgba(1,105,111,0.09),_transparent)] px-6 pt-8 pb-6">
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-primary-light)]">
              <KaabaMark />
            </div>
            <p className="text-lg font-extrabold tracking-[-0.02em]">Haji Guidance 2026</p>
            <p className="mt-1 text-sm font-semibold text-[var(--color-primary)]">
              Admin Control Panel
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className={cn('mt-6 space-y-4', helperText ? 'shake-error' : '')}
            key={shakeToken}
          >
            <div className="space-y-2">
              <label
                htmlFor="admin-password"
                className="text-sm font-semibold text-[var(--color-text)]"
              >
                Password
              </label>
              <div className="flex items-center rounded-[18px] border border-[var(--color-border)] bg-[var(--color-surface)] px-3">
                <Lock className="h-4 w-4 text-[var(--color-text-muted)]" />
                <input
                  id="admin-password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value)
                    if (loginError) {
                      clearLoginError()
                    }
                  }}
                  type={showPassword ? 'text' : 'password'}
                  disabled={isLocked}
                  className="h-12 flex-1 bg-transparent px-3 text-sm outline-none"
                  placeholder="Masukkan password admin"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  className="rounded-full p-1 text-[var(--color-text-muted)]"
                  aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={isLocked || password.trim().length === 0}
              leftIcon={<ShieldCheck className="h-4 w-4" />}
            >
              Masuk
            </Button>

            {helperText ? (
              <div className="flex items-start gap-2 rounded-[16px] bg-rose-50 px-3 py-2 text-sm text-rose-700">
                <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{helperText}</span>
              </div>
            ) : null}
          </form>
        </div>
      </Card>
    </div>
  )
}
