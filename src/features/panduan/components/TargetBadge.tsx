import { User, Users } from 'lucide-react'

import { cn } from '@/utils/cn'

import type { LaranganTarget } from '../types/panduan.types'

interface TargetBadgeProps {
  target: LaranganTarget
}

const targetStyles: Record<LaranganTarget, { className: string; Icon: typeof User }> = {
  Semua: {
    className: 'bg-[rgba(1,105,111,0.1)] text-[var(--color-primary)]',
    Icon: Users,
  },
  Pria: {
    className: 'bg-[rgba(37,99,235,0.1)] text-[#1d4ed8]',
    Icon: User,
  },
  Wanita: {
    className: 'bg-[rgba(124,58,237,0.1)] text-[#6d28d9]',
    Icon: User,
  },
}

export function TargetBadge({ target }: TargetBadgeProps) {
  const { className, Icon } = targetStyles[target]

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold',
        className
      )}
    >
      <Icon className="h-3.5 w-3.5" />
      {target}
    </span>
  )
}
