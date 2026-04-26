import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

import type { AmalanStore } from '../types/amalan.types'

function getTodayMakkah(): string {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    day: '2-digit',
    month: '2-digit',
    timeZone: 'Asia/Riyadh',
    year: 'numeric',
  })

  const parts = formatter.formatToParts(new Date())
  const year = parts.find((part) => part.type === 'year')?.value ?? '0000'
  const month = parts.find((part) => part.type === 'month')?.value ?? '01'
  const day = parts.find((part) => part.type === 'day')?.value ?? '01'

  return `${year}-${month}-${day}`
}

export const useAmalanStore = create<AmalanStore>()(
  persist(
    (set, get) => ({
      dateKey: getTodayMakkah(),
      checked: [],
      toggle: (id: string) => {
        const checked = get().checked
        const next = checked.includes(id)
          ? checked.filter((currentId) => currentId !== id)
          : [...checked, id]

        set({ checked: next })
      },
      resetIfNewDay: () => {
        const today = getTodayMakkah()

        if (get().dateKey !== today) {
          set({ dateKey: today, checked: [] })
        }
      },
    }),
    {
      name: 'amalan-harian',
      storage: createJSONStorage(() => localStorage),
    }
  )
)
