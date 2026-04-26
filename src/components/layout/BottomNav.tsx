import { BookHeart, CheckSquare, type LucideIcon, MoonStar, Scroll } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'

import { cn } from '@/utils/cn'
import { useAppStore, type AppTab } from '@/store/useAppStore'

interface NavItem {
  label: string
  route: string
  value: AppTab
  matchPaths: string[]
  icon: LucideIcon
}

const navItems: NavItem[] = [
  {
    label: 'Beranda',
    route: '/',
    value: 'home',
    matchPaths: ['/'],
    icon: MoonStar,
  },
  {
    label: 'Doa & Dzikir',
    route: '/doa',
    value: 'doa',
    matchPaths: ['/doa', '/dzikir'],
    icon: BookHeart,
  },
  {
    label: 'Panduan',
    route: '/panduan',
    value: 'panduan',
    matchPaths: ['/panduan'],
    icon: Scroll,
  },
  {
    label: 'Amalan',
    route: '/amalan',
    value: 'amalan',
    matchPaths: ['/amalan'],
    icon: CheckSquare,
  },
]

export function BottomNav() {
  const location = useLocation()
  const setActiveTab = useAppStore((state) => state.setActiveTab)
  const hideBottomNav = useAppStore((state) => state.layout.hideBottomNav)

  if (hideBottomNav) {
    return null
  }

  return (
    <nav
      className="bottom-nav fixed inset-x-0 bottom-0 left-1/2 z-40 w-full max-w-5xl -translate-x-1/2 bg-[color:color-mix(in_srgb,var(--color-surface)_92%,white_8%)] px-2 pt-2 shadow-[var(--shadow-nav)] backdrop-blur-xl md:px-4"
      aria-label="Navigasi utama"
    >
      <ul className="mx-auto grid max-w-3xl grid-cols-4 gap-1">
        {navItems.map((item) => {
          const isActive = item.matchPaths.some((path) =>
            path === '/'
              ? location.pathname === path
              : location.pathname === path || location.pathname.startsWith(`${path}/`)
          )
          const Icon = item.icon

          return (
            <li key={item.route}>
              <NavLink
                to={item.route}
                end={item.route === '/'}
                onClick={() => setActiveTab(item.value)}
                className={cn(
                  'flex min-h-[60px] flex-col items-center justify-center gap-1 rounded-[22px] px-2 py-1.5 text-center transition-all duration-200',
                  isActive
                    ? 'bg-[color:color-mix(in_srgb,var(--color-primary)_18%,var(--color-surface)_82%)] text-[var(--color-primary-hover)] shadow-[0_12px_28px_rgba(1,105,111,0.18)]'
                    : 'text-[var(--color-text-muted)] hover:bg-[var(--color-surface-2)]/70 hover:text-[var(--color-text)]'
                )}
              >
                <span
                  className={cn(
                    'relative flex h-8 w-8 items-center justify-center rounded-full transition-all duration-200',
                    isActive
                      ? 'bg-[color:color-mix(in_srgb,var(--color-primary)_14%,white_86%)] shadow-[0_4px_14px_rgba(1,105,111,0.16)]'
                      : 'bg-transparent'
                  )}
                >
                  <Icon
                    className={cn(
                      'h-5 w-5 transition-transform duration-200',
                      isActive ? 'scale-110' : 'scale-100'
                    )}
                    strokeWidth={2.25}
                  />
                </span>
                <span
                  className={cn(
                    'text-[11px] leading-tight font-semibold transition-all duration-200',
                    isActive ? 'tracking-[0.01em] text-[var(--color-primary-hover)]' : ''
                  )}
                >
                  {item.label}
                </span>
              </NavLink>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
