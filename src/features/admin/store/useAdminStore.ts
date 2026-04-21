import { create } from 'zustand'

interface AdminStore {
  isAuthenticated: boolean
  failedAttempts: number
  lockedUntil: number | null
  activeFileKey: string | null
  setAuthenticated: (val: boolean) => void
  incrementFailedAttempts: () => void
  resetFailedAttempts: () => void
  lockAdmin: () => void
  setActiveFileKey: (key: string | null) => void
  logout: () => void
}

export const useAdminStore = create<AdminStore>((set) => ({
  isAuthenticated: false,
  failedAttempts: 0,
  lockedUntil: null,
  activeFileKey: null,
  setAuthenticated: (val) => set({ isAuthenticated: val }),
  incrementFailedAttempts: () =>
    set((state) => ({
      failedAttempts: state.failedAttempts + 1,
    })),
  resetFailedAttempts: () =>
    set({
      failedAttempts: 0,
      lockedUntil: null,
    }),
  lockAdmin: () =>
    set({
      lockedUntil: Date.now() + 5000,
    }),
  setActiveFileKey: (key) => set({ activeFileKey: key }),
  logout: () =>
    set({
      isAuthenticated: false,
      failedAttempts: 0,
      lockedUntil: null,
      activeFileKey: null,
    }),
}))
