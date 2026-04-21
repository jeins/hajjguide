import { cn } from '@/utils/cn'

interface SkeletonCardProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeClasses = {
  sm: 'h-24',
  md: 'h-32',
  lg: 'h-40',
}

export function SkeletonCard({ size = 'md', className }: SkeletonCardProps) {
  return (
    <div
      className={cn(
        'skeleton-shimmer rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-2)] p-4 shadow-[var(--shadow-card)]',
        sizeClasses[size],
        className
      )}
    />
  )
}
