# PROMPT 06 — Jadwal Haji Feature

## Haji Guidance 2026 · Interactive Day-by-Day Schedule

---

## Objective

Build the **Jadwal Haji** feature as an interactive day-by-day schedule for 8–13 Dzulhijjah.
The feature has two major surfaces:

1. A **home banner** as the entry point from the homepage
2. A **full Jadwal Haji view** with sticky day navigation and a timeline of activities

Data is loaded from `public/data/jadwalHaji.json` through `useJsonCache`, then normalized by `useJadwalHajiData`.
Default selected day is always the first entry in the dataset.

---

## Prerequisites

- Prompt 01, 02, 03 complete
- `useJsonCache` is available and stable
- `HomePage.tsx` exists
- `public/data/jadwalHaji.json` exists
- Shared UI components already exist

---

## Data Structure

```json
[
  {
    "date": "8 Dzulhijjah",
    "name": "Hari Tarwiyah",
    "description": "Jamaah bersiap dan menuju Mina",
    "steps": [
      {
        "title": "Mengenakan Ihram Haji",
        "time": "Pagi",
        "place": "Penginapan di Mekah",
        "details": "Lakukan ghusl / bersuci, kenakan pakaian ihram..."
      }
    ]
  }
]
```

### Notes

- Data is a flat array of day objects
- Each day has `date`, `name`, `description`, and `steps`
- Each step has `title`, `time`, `place`, and `details`
- No nested day groups are used

---

## Files Involved

```text
src/
├── pages/
│   └── JadwalHajiPage.tsx
├── features/
│   └── jadwalHaji/
│       ├── index.ts
│       ├── types/
│       │   └── jadwalHaji.types.ts
│       ├── hooks/
│       │   └── useJadwalHajiData.ts
│       ├── views/
│       │   └── JadwalHajiView.tsx
│       └── components/
│           ├── ActivityCard.tsx
│           ├── DayHeader.tsx
│           ├── DaySelector.tsx
│           └── TimelineDot.tsx
└── features/
    └── home/
        └── components/
            └── JadwalHajiBanner.tsx

public/
└── data/
    └── jadwalHaji.json
```

### Route

```tsx
{ path: '/jadwal-haji', element: <JadwalHajiPage /> }
```

---

## Type Model

```ts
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
```

---

## Data Hook

### `useJadwalHajiData.ts`

```ts
interface UseJadwalHajiDataReturn {
  data: JadwalData | null
  isLoading: boolean
  error: string | null
  isOffline: boolean
  refresh: () => Promise<void>
}
```

### Parse behavior

- Normalize raw array into `JadwalDay[]`
- Add `index`
- Extract `dayNumber` from `date`
- Wrap final result in `JadwalData`

---

## Home Banner

### `JadwalHajiBanner.tsx`

The home widget is a prominent banner placed near the top of the homepage.

### Current implementation notes

- Uses the dark teal Nusuk-inspired gradient banner
- Uses the updated route illustration asset from `public/icons/hajj_route.png`
- Tapping the banner navigates to `/#/jadwal-haji`
- Banner chips are derived dynamically from schedule data
- Shows loading and empty states gracefully through the shared data hook pattern

### Placement

- Appears on `HomePage.tsx`
- Sits above the main feature grid

---

## Full View

### Route

`/#/jadwal-haji`

### High-level layout

```text
TopBar
DaySelector (sticky, flush below TopBar)
DayHeader (compact summary card)
Timeline of activity cards
```

### Current implementation behavior

- `DaySelector` stays sticky directly under `TopBar`
- The view opts out of shared top padding via `page-content--no-top-padding`
- `DayHeader` sits below the selector with explicit controlled spacing
- Timeline cards render below the compact header with safe bottom spacing

---

## DaySelector

### `DaySelector.tsx`

The selector is compact and scrollable, designed to save vertical space on mobile.

### Current UX rules

- Sticky below `TopBar`
- Horizontal scroll remains enabled
- Active tab is auto-centered via `scrollIntoView`
- Day number and label are center-aligned
- No decorative dot is shown on the left of the active number
- Inactive tabs use ghost styling with no visible card border

### Current visual spec

- Outer bar uses compact vertical padding
- Gap between tabs is `8px`
- Tab min width is `44px`
- Number size is `16px`
- Label size is `9px`
- Active tab uses teal background and soft shadow
- Inactive tab is transparent with muted text

### Current short labels

- `Hari Tarwiyah` → `Tarw`
- `Hari Arafah` → `Araf`
- `Hari Nahr (Idul Adha)` → `IdAdha`
- `Hari Tasyriq 1` → `Tasy1`
- `Hari Tasyriq 2` → `Tasy2`
- `Hari Tasyriq 3` → `Tasy3`

---

## DayHeader

### `DayHeader.tsx`

The header was redesigned from a large hero card into a compact summary bar.

### Current layout

```text
[date chip] [day name]                        [arabic day name]
description
activity dots + "{n} aktivitas"
```

### Current visual rules

- Uses `var(--color-surface)` instead of gradient
- Rounded card with border and `var(--shadow-card)`
- Date appears as a small teal pill chip
- Day name is the primary text
- Arabic name is inline on the right with muted opacity
- Activity count is shown as small dots plus uppercase label

### Current Arabic mapping

Defined in `ARABIC_DAY_NAMES` inside `DayHeader.tsx`.

---

## Spacing Fixes

### Implemented after initial build

The shared `AppShell` adds top padding to `.page-content` so most pages clear the fixed `TopBar`.
That created an unwanted gap above `DaySelector` on the Jadwal Haji page.

### Current fix

- `JadwalHajiView.tsx` uses a marker wrapper class: `page-content--no-top-padding`
- `globals.css` contains a scoped override:

```css
.page-content:has(> .page-content--no-top-padding) {
  padding-top: 0;
}
```

### Result

- No visible gap between `TopBar` and `DaySelector`
- Other pages remain unaffected
- Bottom padding from the shared layout is preserved

---

## Timeline / Activity Cards

### `ActivityCard.tsx`

Each step is rendered as a card connected by a vertical timeline.

### Behavior

- Cards are collapsed by default
- Tapping a card toggles expand/collapse
- Multiple cards can stay open simultaneously
- Open state resets when selected day changes

### Content

- Title
- Time with icon
- Place with icon
- Expanded details body

---

## Local State

All interactive state remains local to `JadwalHajiView.tsx`.

```ts
const [selectedDayIndex, setSelectedDayIndex] = useState(0)
const [openStepIndices, setOpenStepIndices] = useState<Set<number>>(new Set())
```

### Rules

- Default selected day is index `0`
- Open cards reset on day change
- No Zustand store is used for per-view state

---

## Animation

Day changes re-trigger the compact header animation by using `key={selectedDayIndex}` on `DayHeader`.

Timeline content also re-renders with a keyed wrapper to keep the transition crisp when switching days.

---

## Current Acceptance Notes

### Implemented

- Home banner entry point
- Jadwal Haji route
- Sticky compact day selector
- Compact day header
- Timeline activity cards with expand/collapse
- Local state reset on day switch
- Spacing fix under `TopBar`
- Mobile-friendly centered day tabs

### Verification status

Recent follow-up adjustments were verified with:

- `npm run lint`
- `npm run build`

Both completed successfully after the compact selector/header and spacing fixes.

---

## Maintenance Notes

### If the schedule changes

1. Update `public/data/jadwalHaji.json`
2. Keep `date` starting with the numeric day so `dayNumber` parsing remains correct
3. Preserve step order in the JSON because that order is used directly in the timeline

### If day labels change

- Update `shortDayLabel()` in `DaySelector.tsx`
- Update `ARABIC_DAY_NAMES` in `DayHeader.tsx` if necessary

### If spacing regresses

- Check `AppShell.tsx` top padding on `.page-content`
- Check `page-content--no-top-padding` usage in `JadwalHajiView.tsx`
- Check the scoped `:has(...)` override in `globals.css`

---

## Constraints

1. Default day remains index `0`
2. Data must flow through `useJsonCache` via `useJadwalHajiData`
3. DaySelector must stay sticky
4. Active tab must stay auto-centered on change
5. Open activity cards reset when day changes
6. Arabic day text remains driven by static mapping, not parsed from JSON
7. Jadwal Haji spacing overrides must stay scoped to this view only
