# PROMPT 08 - Prayer Time Widget

## Haji Guidance 2026 · Homepage Prayer Time Widget

---

## Objective

Document the current implementation of the homepage `PrayerTimeWidget`
as it exists in the app today.

This widget replaces the old static prayer chip on `HomePage.tsx` with
a dynamic Makkah prayer-time card that:

- reads prayer data from `public/data/jadwal-sholat.json`
- reads Hijri month data from `public/data/hijriahDate.json`
- renders a live Makkah clock in `Asia/Riyadh`
- shows Gregorian and Hijri date labels
- highlights the currently active prayer window
- counts down to the next upcoming prayer

---

## Current Files

```text
src/features/home/components/PrayerTimeWidget.tsx
src/features/home/hooks/usePrayerTime.ts
src/features/home/types/prayerTime.types.ts
src/pages/HomePage.tsx

public/data/jadwal-sholat.json
public/data/hijriahDate.json
src/assets/praying_time.png
```

---

## Homepage Integration

`PrayerTimeWidget` is rendered directly under the greeting card on the
homepage.

Current order:

```tsx
<GreetingCardEquivalent />
<PrayerTimeWidget />
<JadwalHajiBanner />
<ChatBanner />
```

The previous static prayer chip has been removed.

---

## Data Sources

### 1. Prayer schedule

Source:

```text
public/data/jadwal-sholat.json
```

Structure:

```json
{
  "location": "Makkah Al-Mukarramah",
  "prayers": {
    "april": [
      {
        "day": 23,
        "subuh": "04:49",
        "terbit": "06:03",
        "dzuhur": "12:08",
        "ashr": "15:32",
        "maghrib": "18:11",
        "isya": "19:41"
      }
    ]
  }
}
```

Month keys use lowercase English month names.

### 2. Hijri month mapping

Source:

```text
public/data/hijriahDate.json
```

Structure used by the widget:

```json
{
  "April": {
    "firstMonth": "Shawwal",
    "firstMonthYear": 1447,
    "secondMonth": "Dhul Qadah",
    "secondMonthYear": 1447,
    "secondMonthStartDate": 13,
    "numberOfDays": 30
  }
}
```

Month keys use title-case English month names.

---

## Type Model

```ts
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

export interface HijriMonthEntry {
  firstMonth: string
  firstMonthYear: number
  secondMonth: string
  secondMonthYear: number
  secondMonthStartDate: number
  numberOfDays: number
}

export type HijriahData = Record<string, HijriMonthEntry>

export interface HijriDate {
  day: number
  month: string
  year: number
  label: string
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
```

---

## Hook Behavior

File:

```text
src/features/home/hooks/usePrayerTime.ts
```

### Timezone rules

All calculations use:

```ts
Asia/Riyadh
```

The widget never uses the viewer's local timezone for prayer logic.

### Data loading

The hook loads:

- `jadwal-sholat` from `/data/jadwal-sholat.json`
- `hijriah-date` from `/data/hijriahDate.json`

Both use `useJsonCache`.

### Live clock

The hook updates every 1000ms with `setInterval`.

Each tick recalculates:

- current Makkah clock
- Gregorian date label
- Hijri date label
- current prayer slot
- next prayer slot
- countdown string

The interval is cleared in `useEffect` cleanup.

### Prayer slot order

Fixed order:

```text
Subuh -> Terbit -> Dzuhur -> Ashr -> Maghrib -> Isya
```

### Active vs next logic

The widget now uses two different concepts:

- `currentPrayer`: the most recent prayer whose time has already started
- `nextPrayer`: the first prayer whose time is still in the future

This means:

- if current time is `20:30`
- and `Maghrib` was `18:11`
- and `Isya` is `19:41`

then the highlighted slot is the prayer currently in progress window,
not the next upcoming one.

Practical behavior:

- before the first prayer of the day: no current prayer yet
- between two prayer times: highlight the previous prayer
- after the last prayer of the day: keep the final prayer highlighted

### Countdown format

Examples:

- `± 45 menit lagi`
- `± 1 jam 16 menit lagi`
- `Menunggu jadwal besok`

### Hijri date calculation

The hook contains a pure helper:

```ts
function getHijriDate(date: Date, hijriData: HijriahData): string
```

It:

- reads the title-case Gregorian month key such as `April`
- picks the corresponding Hijri month mapping
- switches month when `day >= secondMonthStartDate`
- returns labels like:

```text
6 Dhul Qadah 1447 H
```

If Hijri data is unavailable, the widget returns:

```ts
hijriDateLabel: ''
```

with no error state.

---

## Visual Implementation

File:

```text
src/features/home/components/PrayerTimeWidget.tsx
```

### Overall style

The current widget is not the original flat card from the first draft.
It uses a more polished hero-card approach:

- dark teal base card
- layered gradient overlays
- `src/assets/praying_time.png` as the decorative background
- glass-like header/date block
- compact center clock panel
- icon-based prayer chips

### Header area

The header shows:

- Makkah location pill with `MapPin`
- location text
- right-aligned date block with:
  - `Live`
  - Hijri date as the primary label
  - Gregorian date as the secondary label

The Hijri date is intentionally larger than the Gregorian date.

### Clock panel

The center panel shows:

- `Zona waktu Asia/Riyadh`
- live clock in `HH:mm:ss`
- countdown toward the next prayer

Recent refinements:

- clock size reduced to avoid dominating the card
- countdown stack tightened vertically
- panel padding made more compact

### Prayer chips

All 6 daily slots are shown in a horizontally scrollable row.

Icons:

- `Subuh` -> `Sunrise`
- `Terbit` -> `Sun`
- `Dzuhur` -> `Sun`
- `Ashr` -> `CloudSun`
- `Maghrib` -> `Sunset`
- `Isya` -> `Moon`

State styles:

- `isCurrent`: amber/gold highlight with stronger border and icon tint
- `isPast`: dimmed opacity
- `isNext`: used by logic for countdown, not the main visual highlight

The currently active slot also shows:

```text
Sekarang
```

---

## States

### Loading state

The widget keeps the same overall card shape and shows shimmer
placeholders for:

- header labels
- clock panel
- 6 prayer chips

### Error state

If today's prayer schedule entry is missing:

- the widget still renders the branded card shell
- location remains visible
- centered error message is shown

Message:

```text
Jadwal sholat tidak tersedia
untuk tanggal ini
```

If only Hijri data fails to load:

- the widget still works normally
- only `hijriDateLabel` becomes empty

---

## Definition Of Done

The current implementation is considered complete when:

- widget renders on homepage under the greeting section
- all 6 prayer times are read from `jadwal-sholat.json`
- clock updates every second in `Asia/Riyadh`
- countdown updates every second
- current active prayer slot is highlighted
- next prayer is still used for countdown messaging
- Hijri date is shown from `hijriahDate.json`
- Gregorian date remains visible as secondary date text
- loading state and error state both render cleanly
- no layout shift occurs in the live clock
- `npm run lint` passes
- `npm run build` passes

---

## Constraints

1. Always use `Asia/Riyadh` for prayer-time logic.
2. Load both JSON files through `useJsonCache`.
3. Keep time calculation logic inside `usePrayerTime.ts`.
4. Keep Hijri calculation as a pure helper.
5. Do not install external date or Hijri libraries.
6. Keep the widget responsive; prayer chips must remain horizontally scrollable on narrow screens.
7. Do not hardcode today's date.
