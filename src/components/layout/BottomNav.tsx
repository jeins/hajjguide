import { BookHeart, type LucideIcon, MapPinned, MoonStar, ScrollText } from 'lucide-react'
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
    label: 'Ziyarah',
    route: '/ziyarah',
    value: 'ziyarah',
    matchPaths: ['/ziyarah'],
    icon: MapPinned,
  },
  {
    label: 'Manasik',
    route: '/manasik',
    value: 'manasik',
    matchPaths: ['/manasik'],
    icon: ScrollText,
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
      className="bottom-nav absolute inset-x-0 bottom-0 z-20 border-t border-[var(--color-border)] bg-[var(--color-surface)] px-2 pt-2 shadow-[var(--shadow-nav)]"
      aria-label="Navigasi utama"
    >
      <ul className="grid grid-cols-4 gap-1">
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
                  'flex min-h-[60px] flex-col items-center justify-center gap-1 rounded-[20px] px-2 py-1 text-center transition-all duration-200',
                  isActive
                    ? 'text-[var(--color-primary)]'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                )}
              >
                <span className="relative flex items-center justify-center">
                  <Icon
                    className={cn(
                      'h-5 w-5 transition-transform duration-200',
                      isActive ? 'scale-105' : 'scale-100'
                    )}
                    strokeWidth={2.25}
                  />
                  <span
                    className={cn(
                      'absolute -bottom-2 h-1.5 w-1.5 rounded-full bg-[var(--color-primary)] transition-opacity duration-200',
                      isActive ? 'opacity-100' : 'opacity-0'
                    )}
                  />
                </span>
                <span className="text-[11px] leading-tight font-semibold">{item.label}</span>
              </NavLink>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
