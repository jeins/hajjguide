import { create } from 'zustand'

export type AppTab = 'home' | 'doa' | 'ziyarah' | 'manasik'
export type AppTheme = 'light' | 'dark'

interface AppState {
  activeTab: AppTab
  theme: AppTheme
  setActiveTab: (tab: AppTab) => void
  setTheme: (theme: AppTheme) => void
}

export const useAppStore = create<AppState>((set) => ({
  activeTab: 'home',
  theme: 'light',
  setActiveTab: (activeTab) => set({ activeTab }),
  setTheme: (theme) => set({ theme }),
}))
