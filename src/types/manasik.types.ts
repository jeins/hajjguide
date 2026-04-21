export interface ManasikItem {
  id: string
  title: string
  order: number
  summary: string
  phase: 'before-hajj' | 'during-hajj' | 'after-hajj'
}
