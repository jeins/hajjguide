interface ZiarahSkeletonProps {
  variant?: 'list' | 'detail'
}

function SkeletonBlock({ className }: { className: string }) {
  return <div className={`skeleton-shimmer ${className}`} />
}

export function ZiarahSkeleton({ variant = 'list' }: ZiarahSkeletonProps) {
  if (variant === 'detail') {
    return (
      <div className="space-y-4 pb-4">
        <div className="-mx-4 overflow-hidden rounded-b-[28px] bg-[linear-gradient(135deg,#01696f_0%,#014d4f_60%,#1a3a2a_100%)] px-4 py-6 md:-mx-6 md:px-6 lg:-mx-8 lg:px-8">
          <div className="mx-auto flex max-w-md flex-col items-center gap-4">
            <SkeletonBlock className="h-20 w-20 rounded-[20px] bg-white/18" />
            <SkeletonBlock className="h-6 w-3/4 rounded-full bg-white/18" />
            <SkeletonBlock className="h-5 w-40 rounded-full bg-white/14" />
          </div>
        </div>

        <div className="space-y-3 rounded-[var(--radius-lg)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)]">
          <SkeletonBlock className="h-16 rounded-[var(--radius-md)]" />
          {Array.from({ length: 6 }).map((_, index) => (
            <SkeletonBlock
              key={index}
              className={`h-4 rounded-full ${index === 5 ? 'w-2/3' : 'w-full'}`}
            />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4 pb-4">
      <div className="-mx-4 overflow-hidden rounded-b-[28px] bg-[linear-gradient(135deg,#01696f_0%,#014d4f_60%,#1a3a2a_100%)] px-4 py-5 md:-mx-6 md:px-6 lg:-mx-8 lg:px-8">
        <div className="space-y-3">
          <SkeletonBlock className="h-5 w-28 rounded-full bg-white/14" />
          <SkeletonBlock className="h-7 w-2/3 rounded-full bg-white/20" />
          <SkeletonBlock className="h-4 w-4/5 rounded-full bg-white/12" />
        </div>
      </div>

      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)]"
          >
            <div className="flex items-center gap-4">
              <SkeletonBlock className="h-14 w-14 rounded-[12px]" />
              <div className="min-w-0 flex-1 space-y-2">
                <SkeletonBlock className="h-4 w-3/5 rounded-full" />
                <SkeletonBlock className="h-3.5 w-[85%] rounded-full" />
              </div>
              <SkeletonBlock className="h-4 w-4 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
