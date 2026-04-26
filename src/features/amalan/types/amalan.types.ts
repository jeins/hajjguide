export type AmalanCategory = 'shalat' | 'dzikir' | 'ibadah'

export interface AmalanItem {
  id: string
  label: string
  icon: string
  category: AmalanCategory
}

export interface AmalanStore {
  dateKey: string
  checked: string[]
  toggle: (id: string) => void
  resetIfNewDay: () => void
}
