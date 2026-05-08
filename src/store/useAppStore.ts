import { create } from 'zustand'

export type AppTab = 'home' | 'doa' | 'ziyarah' | 'amalan' | 'panduan' | 'media'
export type AppTheme = 'light' | 'dark'
export type TopBarAction = 'focus-search' | 'open-doa-index'

interface LayoutState {
  title: string | null
  showBack: boolean | null
  backPath: string | null
  actions: TopBarAction[]
  hideBottomNav: boolean
}

interface AppState {
  activeTab: AppTab
  theme: AppTheme
  layout: LayoutState
  setActiveTab: (tab: AppTab) => void
  setTheme: (theme: AppTheme) => void
  setLayoutState: (layout: Partial<LayoutState>) => void
  resetLayoutState: () => void
}

const defaultLayoutState: LayoutState = {
  title: null,
  showBack: null,
  backPath: null,
  actions: [],
  hideBottomNav: false,
}

export const useAppStore = create<AppState>((set) => ({
  activeTab: 'home',
  theme: 'light',
  layout: defaultLayoutState,
  setActiveTab: (activeTab) => set({ activeTab }),
  setTheme: (theme) => set({ theme }),
  setLayoutState: (layout) =>
    set((state) => ({
      layout: {
        ...state.layout,
        ...layout,
      },
    })),
  resetLayoutState: () => set({ layout: defaultLayoutState }),
}))
