# PROMPT 09 — Jadwal Haji Smart Day Selection

## Haji Guidance 2026 · Auto-select Today's Hijri Date

---

## Objective

Update `JadwalHajiView.tsx` so that when the user opens the Jadwal Haji
page during the Hajj period (8–13 Dzulhijjah), the view automatically
selects the day that matches today's Hijri date instead of always
defaulting to index `0` (8 Dzulhijjah).

If today is outside the Hajj period, fall back to index `0` as before.

> **Important:** Do not change any layout, styles, or other logic
> in `JadwalHajiView.tsx` or related components. Only modify the
> initial selected day index logic.

---

## Prerequisites

- Prompt 06 complete — Jadwal Haji feature is working
- Prompt 08-FIX complete — `usePrayerTime` exposes `hijriDateLabel`
- `JadwalHajiView.tsx` exists with `selectedDayIndex` local state
- `useJadwalHajiData.ts` exposes normalized `JadwalDay[]`
- `usePrayerTime.ts` exposes `hijriDateLabel` (e.g. `"6 Dhul Qadah 1447 H"`)

---

## Files to Modify

```text
src/features/jadwalHaji/views/JadwalHajiView.tsx    ← update initial index logic only
```

No other files are modified.

---

## Data Reference

### `jadwalHaji.json` date field format

Each day entry uses this exact `date` field format:

```
"8 Dzulhijjah"
"9 Dzulhijjah"
"10 Dzulhijjah"
"11 Dzulhijjah"
"12 Dzulhijjah"
"13 Dzulhijjah"
```

### `hijriDateLabel` from `usePrayerTime`

Returns a string like:

```
"6 Dhul Qadah 1447 H"
"8 Dhul Hijjah 1447 H"
"12 Dhul Hijjah 1447 H"
```

---

## Matching Logic

### Step 1 — Extract Hijri day number and month name

Parse `hijriDateLabel` to get the day number and month name:

```ts
function parseHijriLabel(label: string): { day: number; month: string } | null {
  // label format: "12 Dhul Hijjah 1447 H"
  const parts = label.trim().split(' ')
  if (parts.length < 2) return null
  const day = parseInt(parts, 10)
  // month name is everything between day and year: parts[1..n-2]
  const month = parts.slice(1, parts.length - 2).join(' ')
  if (isNaN(day) || !month) return null
  return { day, month }
}
```

### Step 2 — Check if today is Dzulhijjah

The Hajj period is **8–13 Dzulhijjah**. The month name in `hijriDateLabel`
comes from `hijriahDate.json` and will be one of:

```
"Dhul Hijjah"
"Dhul Qadah"
```

Check for Dzulhijjah:

```ts
function isDzulhijjah(month: string): boolean {
  return month.toLowerCase().includes('hijjah') || month.toLowerCase().includes('hijja')
}
```

### Step 3 — Match day number to `jadwalHaji` entry

Each `JadwalDay` has a `date` field like `"8 Dzulhijjah"`.
Extract the day number from it and compare:

```ts
function extractDayNumber(dateStr: string): number {
  return parseInt(dateStr.split(' '), 10)
}
```

Match condition:

```ts
const todayIndex = days.findIndex((d) => extractDayNumber(d.date) === hijriDay)
```

### Step 4 — Determine initial index

```ts
function getInitialDayIndex(days: JadwalDay[], hijriDateLabel: string): number {
  if (!hijriDateLabel) return 0

  const parsed = parseHijriLabel(hijriDateLabel)
  if (!parsed) return 0

  const { day, month } = parsed

  // Only auto-select during Hajj period (8–13 Dzulhijjah)
  if (!isDzulhijjah(month)) return 0
  if (day < 8 || day > 13) return 0

  const matchIndex = days.findIndex((d) => extractDayNumber(d.date) === day)

  // If no match found (e.g. data mismatch), fall back to 0
  return matchIndex !== -1 ? matchIndex : 0
}
```

---

## Update `JadwalHajiView.tsx`

### Current code (do not remove):

```ts
const [selectedDayIndex, setSelectedDayIndex] = useState(0)
```

### Replace with:

```ts
const { hijriDateLabel } = usePrayerTime()

const initialIndex = useMemo(
  () => getInitialDayIndex(data?.days ?? [], hijriDateLabel),
  [data?.days, hijriDateLabel]
)

const [selectedDayIndex, setSelectedDayIndex] = useState(initialIndex)
```

Add the three pure helper functions (`parseHijriLabel`, `isDzulhijjah`,
`extractDayNumber`, `getInitialDayIndex`) at the top of the file,
outside the component.

> `useMemo` is used so the initial index is only computed once from
> stable inputs, not recalculated on every render.

---

## Behavior Summary

| Today's Hijri Date        | Result                                       |
| ------------------------- | -------------------------------------------- |
| `"6 Dhul Qadah 1447 H"`   | Falls back to index `0` (not Dzulhijjah)     |
| `"7 Dhul Hijjah 1447 H"`  | Falls back to index `0` (before Hajj period) |
| `"8 Dhul Hijjah 1447 H"`  | Auto-selects index `0` (8 Dzulhijjah)        |
| `"10 Dhul Hijjah 1447 H"` | Auto-selects index `2` (10 Dzulhijjah)       |
| `"12 Dhul Hijjah 1447 H"` | Auto-selects index `4` (12 Dzulhijjah)       |
| `"14 Dhul Hijjah 1447 H"` | Falls back to index `0` (after Hajj period)  |
| `hijriDateLabel` is empty | Falls back to index `0`                      |

---

## Definition Of Done

- Opening Jadwal Haji on 10 Dzulhijjah auto-selects "10 Dzulhijjah"
- Opening Jadwal Haji on 12 Dzulhijjah auto-selects "12 Dzulhijjah"
- Opening outside the 8–13 Dzulhijjah range defaults to index `0`
- User can still manually change the selected day after auto-selection
- No layout, style, or animation changes in the view
- All four helper functions are pure — no side effects
- `npm run lint` passes
- `npm run build` passes
- No `any` types are introduced

---

## Constraints

1. Only modify `JadwalHajiView.tsx` — no other files.
2. All helper functions must be pure and defined outside the component.
3. Never mutate `data.days` — read only.
4. If `hijriDateLabel` is an empty string or fails to parse, always fall back to index `0`.
5. Do not change `DaySelector`, `DayHeader`, `ActivityCard`, or any other component.
6. Do not add any new UI element — this is logic-only.
