export interface JadwalStep {
  index: number
  title: string
  time: string
  place: string
  details: string
}

export interface JadwalDay {
  index: number
  date: string
  dayNumber: number
  name: string
  arabicName?: string
  description: string
  steps: JadwalStep[]
  isHighlighted?: boolean
}

export interface JadwalData {
  days: JadwalDay[]
  totalDays: number
}

export interface RawJadwalStep {
  title: string
  time: string
  place: string
  details: string
}

export interface RawJadwalDay {
  date: string
  name: string
  description: string
  steps: RawJadwalStep[]
}
