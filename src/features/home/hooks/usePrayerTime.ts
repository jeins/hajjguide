import { useEffect, useMemo, useState } from 'react'

import { useJsonCache } from '@/hooks/useJsonCache'

import type {
  HijriahData,
  PrayerEntry,
  PrayerName,
  PrayerScheduleData,
  PrayerSlot,
  PrayerTimeState,
} from '../types/prayerTime.types'

const MAKKAH_TIMEZONE = 'Asia/Riyadh'
const FALLBACK_LOCATION = 'Makkah Al-Mukarramah'

const PRAYER_ORDER: Array<{ name: PrayerName; key: keyof Omit<PrayerEntry, 'day'> }> = [
  { name: 'Subuh', key: 'subuh' },
  { name: 'Terbit', key: 'terbit' },
  { name: 'Dzuhur', key: 'dzuhur' },
  { name: 'Ashr', key: 'ashr' },
  { name: 'Maghrib', key: 'maghrib' },
  { name: 'Isya', key: 'isya' },
]

const ACTIVE_PRAYER_NAMES: PrayerName[] = ['Subuh', 'Dzuhur', 'Ashr', 'Maghrib', 'Isya']

function getCurrentSourceTime() {
  return new Date()
}

function getMakkahNow(sourceNow: Date) {
  return new Date(sourceNow.toLocaleString('en-US', { timeZone: MAKKAH_TIMEZONE }))
}

function getMakkahClockLabel(sourceNow: Date) {
  return sourceNow.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZone: MAKKAH_TIMEZONE,
  })
}

function getMakkahDateLabel(sourceNow: Date) {
  const label = sourceNow.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: MAKKAH_TIMEZONE,
  })

  return label.charAt(0).toUpperCase() + label.slice(1)
}

function getPrayerDate(nowMakkah: Date, name: PrayerName, time: string) {
  const [rawHours = 0, rawMinutes = 0] = time.split(':').map(Number)
  let normalizedHours = rawHours

  if (['Ashr', 'Maghrib', 'Isya'].includes(name) && rawHours < 12) {
    normalizedHours += 12
  }

  return new Date(
    nowMakkah.getFullYear(),
    nowMakkah.getMonth(),
    nowMakkah.getDate(),
    normalizedHours,
    rawMinutes,
    0,
    0
  )
}

function formatCountdown(targetDate: Date, nowMakkah: Date) {
  const diffMs = targetDate.getTime() - nowMakkah.getTime()
  const totalMinutes = diffMs <= 0 ? 0 : Math.max(1, Math.ceil(diffMs / 60000))

  if (totalMinutes < 60) {
    return `\u00B1 ${totalMinutes} menit lagi`
  }

  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60

  if (minutes === 0) {
    return `\u00B1 ${hours} jam lagi`
  }

  return `\u00B1 ${hours} jam ${minutes} menit lagi`
}

function getMonthKey(nowMakkah: Date) {
  return nowMakkah.toLocaleString('en-US', { month: 'long' }).toLowerCase()
}

function getHijriDate(date: Date, hijriData: HijriahData): string {
  const monthKey = date.toLocaleString('en-US', { month: 'long' })
  const entry = hijriData[monthKey]

  if (!entry) return ''

  const day = date.getDate()
  const secondMonthChangeDate = entry.secondaryMonthChangedate || entry.secondMonthStartDate
  let hijriDay: number
  let hijriMonth: string
  let hijriYear: number

  if (day >= secondMonthChangeDate) {
    hijriMonth = entry.secondMonth
    hijriYear = entry.secondMonthYear
    hijriDay = day - secondMonthChangeDate + 1
  } else {
    hijriMonth = entry.firstMonth
    hijriYear = entry.firstMonthYear
    hijriDay = entry.secondMonthStartDate + day - 1
  }

  return `${hijriDay} ${hijriMonth} ${hijriYear} H`
}

export function usePrayerTime(): PrayerTimeState {
  const [sourceNow, setSourceNow] = useState(getCurrentSourceTime)
  const { data, isLoading, error: dataError } = useJsonCache<PrayerScheduleData>(
    'jadwal-sholat',
    '/data/jadwal-sholat.json'
  )
  const { data: hijriData } = useJsonCache<HijriahData>('hijriah-date', '/data/hijriahDate.json')

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setSourceNow(getCurrentSourceTime())
    }, 1000)

    return () => window.clearInterval(intervalId)
  }, [])

  return useMemo(() => {
    const nowMakkah = getMakkahNow(sourceNow)
    const currentTimeMakkah = getMakkahClockLabel(sourceNow)
    const currentDateLabel = getMakkahDateLabel(sourceNow)
    const hijriDateLabel = hijriData ? getHijriDate(nowMakkah, hijriData) : ''
    const location = data?.location ?? FALLBACK_LOCATION
    const loadingState = isLoading && !data

    if (!data) {
      return {
        todaySlots: [],
        currentPrayer: null,
        nextPrayer: null,
        countdown: 'Menunggu jadwal besok',
        currentTimeMakkah,
        currentDateLabel,
        hijriDateLabel,
        location,
        isLoading: loadingState,
        error: loadingState || !dataError ? null : 'Jadwal tidak tersedia',
      }
    }

    const monthEntries = data.prayers[getMonthKey(nowMakkah)] ?? []
    const todayEntry = monthEntries.find((entry) => entry.day === nowMakkah.getDate())

    if (!todayEntry) {
      return {
        todaySlots: [],
        currentPrayer: null,
        nextPrayer: null,
        countdown: 'Menunggu jadwal besok',
        currentTimeMakkah,
        currentDateLabel,
        hijriDateLabel,
        location,
        isLoading: false,
        error: 'Jadwal tidak tersedia',
      }
    }

    const baseSlots = PRAYER_ORDER.map<PrayerSlot>((slot) => ({
      name: slot.name,
      time: todayEntry[slot.key],
      isCurrent: false,
      isNext: false,
      isPast: false,
    }))

    const slotDates = baseSlots.map((slot) => getPrayerDate(nowMakkah, slot.name, slot.time))
    const slotDateMap = new Map(baseSlots.map((slot, index) => [slot.name, slotDates[index] as Date]))
    const subuhDate = slotDateMap.get('Subuh')
    const terbitDate = slotDateMap.get('Terbit')
    const dzuhurDate = slotDateMap.get('Dzuhur')
    const ashrDate = slotDateMap.get('Ashr')
    const maghribDate = slotDateMap.get('Maghrib')
    const isyaDate = slotDateMap.get('Isya')

    let currentPrayerIndex = -1

    if (subuhDate && terbitDate && nowMakkah >= subuhDate && nowMakkah < terbitDate) {
      currentPrayerIndex = baseSlots.findIndex((slot) => slot.name === 'Subuh')
    } else if (dzuhurDate && ashrDate && nowMakkah >= dzuhurDate && nowMakkah < ashrDate) {
      currentPrayerIndex = baseSlots.findIndex((slot) => slot.name === 'Dzuhur')
    } else if (ashrDate && maghribDate && nowMakkah >= ashrDate && nowMakkah < maghribDate) {
      currentPrayerIndex = baseSlots.findIndex((slot) => slot.name === 'Ashr')
    } else if (maghribDate && isyaDate && nowMakkah >= maghribDate && nowMakkah < isyaDate) {
      currentPrayerIndex = baseSlots.findIndex((slot) => slot.name === 'Maghrib')
    } else if (isyaDate && nowMakkah >= isyaDate) {
      currentPrayerIndex = baseSlots.findIndex((slot) => slot.name === 'Isya')
    }

    const nextPrayerIndex = baseSlots.findIndex((slot, index) => {
      if (!ACTIVE_PRAYER_NAMES.includes(slot.name)) {
        return false
      }

      return slotDates[index]!.getTime() > nowMakkah.getTime()
    })

    if (nextPrayerIndex === -1) {
      const lastPrayer = baseSlots[baseSlots.length - 1] as PrayerSlot

      return {
        todaySlots: baseSlots.map((slot, index) => ({
          ...slot,
          isCurrent: index === baseSlots.length - 1,
          isPast: index !== baseSlots.length - 1,
        })),
        currentPrayer: {
          ...lastPrayer,
          isCurrent: true,
          isNext: false,
          isPast: false,
        },
        nextPrayer: null,
        countdown: 'Menunggu jadwal besok',
        currentTimeMakkah,
        currentDateLabel,
        hijriDateLabel,
        location,
        isLoading: false,
        error: null,
      }
    }

    const nextPrayer = baseSlots[nextPrayerIndex] as PrayerSlot
    const countdown = formatCountdown(slotDates[nextPrayerIndex] as Date, nowMakkah)
    const currentPrayer =
      currentPrayerIndex >= 0
        ? ({
            ...baseSlots[currentPrayerIndex],
            isCurrent: true,
            isNext: false,
            isPast: false,
          } as PrayerSlot)
        : null

    return {
      todaySlots: baseSlots.map((slot, index) => ({
        ...slot,
        isCurrent: index === currentPrayerIndex,
        isNext: index === nextPrayerIndex,
        isPast: slotDates[index]!.getTime() <= nowMakkah.getTime() && index !== currentPrayerIndex,
      })),
      currentPrayer,
      nextPrayer: {
        ...nextPrayer,
        isCurrent: false,
        isNext: true,
        isPast: false,
      },
      countdown,
      currentTimeMakkah,
      currentDateLabel,
      hijriDateLabel,
      location,
      isLoading: false,
      error: null,
    }
  }, [data, dataError, hijriData, isLoading, sourceNow])
}
