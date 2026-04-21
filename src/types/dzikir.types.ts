export interface DzikirItem {
  id: string
  title: string
  arabic: string
  latin: string
  translation: string
  cadence: 'daily' | 'ritual' | 'other'
}
