export interface PrayerEntry {
  day: number
  subuh: string
  terbit: string
  dzuhur: string
  ashr: string
  maghrib: string
  isya: string
}

export interface PrayerScheduleData {
  location: string
  prayers: Record<string, PrayerEntry[]>
}

export type PrayerName = 'Subuh' | 'Terbit' | 'Dzuhur' | 'Ashr' | 'Maghrib' | 'Isya'

export interface PrayerSlot {
  name: PrayerName
  time: string
  isCurrent: boolean
  isNext: boolean
  isPast: boolean
}

export interface PrayerTimeState {
  todaySlots: PrayerSlot[]
  currentPrayer: PrayerSlot | null
  nextPrayer: PrayerSlot | null
  countdown: string
  currentTimeMakkah: string
  currentDateLabel: string
  hijriDateLabel: string
  location: string
  isLoading: boolean
  error: string | null
}

export interface HijriMonthEntry {
  firstMonth: string
  firstMonthYear: number
  secondMonth: string
  secondMonthYear: number
  secondMonthStartDate: number
  secondaryMonthChangedate: number
  numberOfDays: number
}

export type HijriahData = Record<string, HijriMonthEntry>

export interface HijriDate {
  day: number
  month: string
  year: number
  label: string
}
