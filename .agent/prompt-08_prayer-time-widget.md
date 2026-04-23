# PROMPT 08 — Prayer Time Widget

## Haji Guidance 2026 · Jadwal Sholat Makkah on Homepage

---

## Objective

Replace the existing static prayer time chip on `HomePage.tsx` with a
fully dynamic, elegant **Prayer Time Widget** that reads from
`public/data/jadwal-sholat.json`.

The widget displays:

- Current date (Gregorian) and day name in Indonesian
- Location label: **Makkah Al-Mukarramah**
- Current time in **Makkah timezone (Asia/Riyadh, UTC+3)** — live clock, updates every second
- Countdown to the next prayer time
- All 6 prayer times for today: Subuh, Terbit, Dzuhur, Ashr, Maghrib, Isya
- The currently active (next upcoming) prayer is visually highlighted

---

## Prerequisites

- Prompt 01 complete
- `useJsonCache` available and stable
- `HomePage.tsx` exists
- `public/data/jadwal-sholat.json` exists with the structure below

---

## Data Structure

```json
{
  "location": "Makkah Al-Mukarramah",
  "prayers": {
    "january": [
      {
        "day": 1,
        "subuh": "05:31",
        "terbit": "06:51",
        "dzuhur": "12:19",
        "ashr": "15:25",
        "maghrib": "17:46",
        "isya": "19:16"
      }
    ],
    "february": []
  }
}
```

Month keys are lowercase English month names:
`january` `february` `march` `april` `may` `june`
`july` `august` `september` `october` `november` `december`

---

## Files to Create

```text
src/features/home/components/
└── PrayerTimeWidget.tsx        ← full widget component

src/features/home/hooks/
└── usePrayerTime.ts            ← data + clock logic

src/features/home/types/
└── prayerTime.types.ts         ← TypeScript types
```

---

## Files to Modify

```text
src/pages/HomePage.tsx          ← replace old prayer chip with PrayerTimeWidget
```

---

## Type Model

```ts
// prayerTime.types.ts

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
  time: string // "HH:mm"
  isNext: boolean // true = next upcoming prayer
  isPast: boolean // true = already passed today
}

export interface PrayerTimeState {
  todaySlots: PrayerSlot[]
  nextPrayer: PrayerSlot | null
  countdown: string // "1 jam 16 menit lagi" format
  currentTimeMakkah: string // "HH:mm:ss" live
  currentDateLabel: string // "Kamis, 23 April 2026"
  location: string
  isLoading: boolean
  error: string | null
}
```

---

## Hook: `usePrayerTime.ts`

```ts
export function usePrayerTime(): PrayerTimeState
```

### Makkah Timezone

Always use `Asia/Riyadh` (UTC+3) for all time calculations.
Never use the user's local device timezone.

```ts
const nowMakkah = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Riyadh' }))
```

### Data Loading

- Load `public/data/jadwal-sholat.json` via `useJsonCache` with key `"jadwal-sholat"`
- Derive today's month key: lowercase English month name from `nowMakkah`
- Find the entry where `entry.day === nowMakkah.getDate()`
- If not found (e.g. incomplete data): return `error: "Jadwal tidak tersedia"`

### Prayer Slots Order

Render in this fixed order:

```
Subuh → Terbit → Dzuhur → Ashr → Maghrib → Isya
```

### Next Prayer & Countdown Logic

- Parse each prayer time as `HH:mm` in Makkah timezone
- Compare against current Makkah time
- The first prayer whose time is still in the future = `isNext: true`
- All prayers before it = `isPast: true`
- If all prayers have passed (after Isya): `nextPrayer = null`, countdown shows `"Menunggu jadwal besok"`
- Countdown format:
  - `"45 menit lagi"` — if less than 1 hour
  - `"1 jam 16 menit lagi"` — if 1 hour or more
  - Always prefix with `"± "` to indicate approximation

### Live Clock

Use `setInterval` with 1000ms to update:

- `currentTimeMakkah` — `"HH:mm:ss"`
- Countdown string
- Recalculate `isNext` and `isPast` each tick

Cleanup interval on unmount.

### Date Label Format

```ts
nowMakkah.toLocaleDateString('id-ID', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Asia/Riyadh',
})
// → "Kamis, 23 April 2026"
```

---

## Component: `PrayerTimeWidget.tsx`

### Layout

```text
┌─────────────────────────────────────────────────┐
│  📍 Makkah Al-Mukarramah    Kamis, 23 April 2026│  ← header row
├─────────────────────────────────────────────────┤
│                                                 │
│               15:47:22                          │  ← live clock, large
│                                                 │
│       ± 1 jam 16 menit lagi menuju              │
│              waktu Ashr                         │  ← countdown
│                                                 │
├─────────────────────────────────────────────────┤
│  Subuh   Terbit   Dzuhur   Ashr   Maghrib  Isya │  ← 6 prayer slots
│  05:31   06:51   12:19   15:25   17:46   19:16  │
└─────────────────────────────────────────────────┘
```

### Visual Spec

**Widget container:**

- Background: deep teal gradient
  ```css
  background: linear-gradient(135deg, #0d4f4f 0%, #0a3d3d 60%, #062e2e 100%);
  ```
- Border radius: `var(--radius-xl)`
- Padding: `20px`
- Shadow: `0 8px 32px rgba(0, 0, 0, 0.25)`
- Subtle mosque silhouette as background image (use CSS `opacity: 0.08` overlay):
  ```css
  background-image: url('/icons/mosque-silhouette.svg');
  background-repeat: no-repeat;
  background-position: center bottom;
  background-size: contain;
  ```
  > If SVG not available, skip the silhouette — do not block implementation.

**Header row:**

- Location: `MapPin` icon (Lucide) + `"Makkah Al-Mukarramah"` — white, font-size `12px`, opacity `0.8`
- Date label: right-aligned, white, font-size `12px`, opacity `0.7`

**Live clock:**

- Font size: `52px`, font-weight `700`, color: white
- Letter spacing: `-1px`
- Center-aligned
- Monospace fallback: `font-variant-numeric: tabular-nums` to prevent layout shift

**Countdown:**

- Center-aligned below clock
- Format: `"± 1 jam 16 menit lagi menuju waktu"` on first line
- Prayer name on second line: font-weight `700`, font-size `18px`, color: white
- Normal text: white, font-size `14px`, opacity `0.85`
- When no next prayer: `"Alhamdulillah, semua sholat hari ini selesai"` — italic, opacity `0.7`

**Prayer slots row:**

- Horizontal scroll if needed (mobile)
- Each slot: flex column, center-aligned, min-width `52px`
- Prayer name: font-size `11px`, uppercase, letter spacing `0.5px`, opacity `0.7`, white
- Prayer time: font-size `13px`, font-weight `600`, white

**Active (next) slot:**

- Background: `rgba(255, 255, 255, 0.15)`
- Border: `1px solid rgba(255, 255, 255, 0.3)`
- Border radius: `var(--radius-md)`
- Prayer name: color `#fbbf24` (amber/gold) — matching the golden highlight in reference design
- Prayer time: color `#fbbf24`, font-weight `700`
- Icon above name: sun/moon icon from Lucide based on prayer:
  - Subuh → `Sunrise`
  - Terbit → `Sun`
  - Dzuhur → `Sun`
  - Ashr → `CloudSun`
  - Maghrib → `Sunset`
  - Isya → `Moon`

**Past slots:**

- Opacity: `0.4`
- No special border

**Future slots:**

- Normal style (white, full opacity)

### Divider

Thin horizontal rule between clock area and prayer slots:

```css
border-top: 1px solid rgba(255, 255, 255, 0.1);
margin: 16px 0;
```

### Loading State

Show skeleton version of the widget:

- Same container shape and gradient
- Clock area: shimmer bar `200px × 52px`
- Prayer slots: 6 shimmer bars
- Use `@keyframes shimmer` already defined in `globals.css`

### Error State

If `error` is not null:

```text
┌─────────────────────────────────────────────────┐
│  📍 Makkah Al-Mukarramah                        │
│                                                 │
│  ⚠️  Jadwal sholat tidak tersedia               │
│      untuk tanggal ini                          │
│                                                 │
└─────────────────────────────────────────────────┘
```

- Same gradient background
- Error text: white, opacity `0.7`, center-aligned

---

## HomePage.tsx Integration

**Remove:**

- The existing static prayer time chip: `"Asr · 15:30"` with clock icon

**Add:**

```tsx
import { PrayerTimeWidget } from '@/features/home/components/PrayerTimeWidget'

// In JSX, place it as the FIRST item after the greeting card,
// ABOVE JadwalHajiBanner and ChatBanner:

<GreetingCard />
<PrayerTimeWidget />       {/* ← here */}
<JadwalHajiBanner />
<ChatBanner />
<FeatureGrid />
```

---

## Definition Of Done

- Widget renders on homepage replacing the old prayer chip
- All 6 prayer times displayed: Subuh, Terbit, Dzuhur, Ashr, Maghrib, Isya
- Times are read from the correct day entry in `jadwal-sholat.json`
- Live clock updates every second in Makkah timezone (Asia/Riyadh)
- Countdown updates every second and shows correct format
- Next upcoming prayer slot is highlighted in amber/gold
- Past prayer slots are dimmed (opacity 0.4)
- Location label "Makkah Al-Mukarramah" is visible with MapPin icon
- Date label shows current Makkah date in Indonesian format
- Loading skeleton matches widget dimensions
- Error state shown if today's data is missing
- No layout shift during clock tick (tabular-nums)
- Interval is cleaned up on component unmount
- `npm run lint` passes
- `npm run build` passes
- No `any` types are introduced

---

## Constraints

1. Always use `Asia/Riyadh` timezone — never use `new Date()` without timezone conversion.
2. Load data via `useJsonCache` with key `"jadwal-sholat"` — do not fetch directly in component.
3. All time calculation logic lives in `usePrayerTime.ts` — `PrayerTimeWidget.tsx` is display only.
4. `setInterval` must be cleared in the `useEffect` cleanup function.
5. Do not install external date/hijri libraries for this prompt — Gregorian only.
6. Prayer slot icons use Lucide only — no external icon libraries.
7. Widget must be responsive — prayer slots row scrolls horizontally on narrow screens rather than wrapping to two rows.
8. Do not hardcode today's date — always derive from live Makkah clock.
