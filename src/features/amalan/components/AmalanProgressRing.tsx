import { Check } from 'lucide-react'

import { cn } from '@/utils/cn'

interface AmalanProgressRingProps {
  progress: number
  size?: number
  strokeWidth?: number
  completed: number
  total: number
  variant?: 'default' | 'inverse'
}

export function AmalanProgressRing({
  progress,
  size = 80,
  strokeWidth = 6,
  completed,
  total,
  variant = 'default',
}: AmalanProgressRingProps) {
  const clampedProgress = Math.min(1, Math.max(0, progress))
  const isComplete = clampedProgress === 1
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference * (1 - clampedProgress)
  const center = size / 2
  const isInverse = variant === 'inverse'
  const trackStroke = isInverse ? 'rgba(255,255,255,0.12)' : 'var(--color-border)'
  const progressStroke = isComplete
    ? 'var(--color-success)'
    : isInverse
      ? '#6ee7f2'
      : 'var(--color-primary)'
  const countTextClassName = isInverse ? 'text-white' : 'text-[var(--color-text)]'
  const subTextClassName = isInverse ? 'text-white/65' : 'text-[var(--color-text-muted)]'
  const checkClassName = isInverse ? 'text-white' : 'text-[var(--color-success)]'

  return (
    <div
      className={cn('relative inline-flex items-center justify-center', isComplete && 'animate-pulse')}
      style={{ height: size, width: size }}
    >
      <svg
        aria-hidden="true"
        className="-rotate-90"
        height={size}
        width={size}
        viewBox={`0 0 ${size} ${size}`}
      >
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={trackStroke}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={progressStroke}
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          strokeWidth={strokeWidth}
          style={{ transition: 'stroke-dashoffset 600ms ease, stroke 200ms ease' }}
        />
      </svg>

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        {isComplete ? (
          <Check className={cn('h-5 w-5', checkClassName)} strokeWidth={2.8} />
        ) : (
          <span className={cn('text-[13px] font-bold tracking-[-0.02em]', countTextClassName)}>
            {completed}/{total}
          </span>
        )}
        <span className={cn('text-[9px] font-medium', subTextClassName)}>selesai</span>
      </div>
    </div>
  )
}
