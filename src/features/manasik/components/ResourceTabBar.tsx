import { BookOpen, Video } from 'lucide-react'

import { cn } from '@/utils/cn'

interface ResourceTabBarProps {
  activeTab: 'video' | 'buku'
  onChange: (tab: 'video' | 'buku') => void
}

export function ResourceTabBar({ activeTab, onChange }: ResourceTabBarProps) {
  const tabs = [
    {
      id: 'video' as const,
      label: 'Video',
      icon: Video,
    },
    {
      id: 'buku' as const,
      label: 'Buku',
      icon: BookOpen,
    },
  ]

  return (
    <div className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] p-1 shadow-[var(--shadow-card)]">
      <div className="grid grid-cols-2 gap-1">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = tab.id === activeTab

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              className={cn(
                'flex h-12 items-center justify-center gap-2 rounded-full text-sm font-semibold transition-all duration-200',
                isActive
                  ? 'bg-[var(--color-primary)] text-white shadow-[var(--shadow-card)]'
                  : 'bg-transparent text-[var(--color-text-muted)]'
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
