# PROMPT 10 — Amalan Yaumiyah Feature

## Haji Guidance 2026 · Daily Deeds Tracker

---

## Objective

Build the **Amalan Yaumiyah** feature — a daily deeds checklist tracker
for Hajj pilgrims. The feature:

- Shows a summary card on `HomePage.tsx`
- Has a dedicated full-page view accessible from the bottom nav
- Persists checklist state across refreshes and PWA restarts using
  Zustand `persist` middleware with localStorage
- Auto-resets the checklist every new day (Makkah timezone)
- Works fully offline — no network dependency

This feature **replaces** the existing **Media** tab in `BottomNav.tsx`.
The Media feature remains accessible via its route `/#/media` but is
removed from the bottom navigation.

---

## Prerequisites

- Prompt 01 complete — `AppShell`, `BottomNav`, design tokens available
- Zustand is installed and configured
- `HomePage.tsx` exists
- `BottomNav.tsx` exists with 4 tabs

---

## Amalan List

The following 10 amalan are hardcoded as constants — not loaded from JSON.

```ts
export const AMALAN_LIST: AmalanItem[] = [
  { id: 'shalat-taubat', label: 'Shalat Taubat', icon: 'HeartHandshake', category: 'shalat' },
  { id: 'shalat-tahajud', label: 'Shalat Tahajud', icon: 'Moon', category: 'shalat' },
  { id: 'shalat-hajat', label: 'Shalat Hajat', icon: 'Star', category: 'shalat' },
  { id: 'shalat-dhuha', label: 'Shalat Dhuha', icon: 'Sunrise', category: 'shalat' },
  { id: 'dzikir-pagi', label: 'Dzikir Pagi', icon: 'Sun', category: 'dzikir' },
  { id: 'tilawah', label: 'Tilawah 2 Juz', icon: 'BookOpen', category: 'ibadah' },
  { id: 'infaq', label: 'Infaq', icon: 'HandCoins', category: 'ibadah' },
  { id: 'dzikir-petang', label: 'Dzikir Petang', icon: 'Sunset', category: 'dzikir' },
  { id: 'sunnah-rawatib', label: 'Sunnah Rawatib', icon: 'Repeat', category: 'shalat' },
  {
    id: 'tahiyatul-masjid',
    label: 'Shalat Tahiyatul Masjid',
    icon: 'Building2',
    category: 'shalat',
  },
]
```

All icon names are from Lucide React.

---

## Files to Create

```text
src/
├── pages/
│   └── AmalanPage.tsx                        ← Route shell
│
└── features/
    └── amalan/
        ├── index.ts
        ├── constants/
        │   └── amalanList.ts                 ← AMALAN_LIST constant
        ├── types/
        │   └── amalan.types.ts               ← TypeScript types
        ├── store/
        │   └── useAmalanStore.ts             ← Zustand persist store
        ├── hooks/
        │   └── useAmalanSession.ts           ← Daily reset logic
        ├── views/
        │   └── AmalanView.tsx                ← Full-page view
        └── components/
            ├── AmalanCard.tsx                ← Single amalan row
            ├── AmalanProgressRing.tsx        ← Circular progress indicator
            └── AmalanSummaryCard.tsx         ← Homepage summary widget
```

---

## Files to Modify

```text
src/components/layout/BottomNav.tsx    ← replace Media tab with Amalan
src/App.tsx                            ← add /amalan route
src/pages/HomePage.tsx                 ← add AmalanSummaryCard
```

---

## Route

```tsx
{ path: '/amalan', element: <AmalanPage /> }
```

`AmalanPage.tsx` renders inside `AppShell`.
`TopBar` title: **"Amalan Yaumiyah"**.
`BottomNav` remains visible on this route.

---

## Type Model

```ts
// amalan.types.ts

export type AmalanCategory = 'shalat' | 'dzikir' | 'ibadah'

export interface AmalanItem {
  id: string
  label: string
  icon: string // Lucide icon name
  category: AmalanCategory
}

export interface AmalanStore {
  dateKey: string // "YYYY-MM-DD" in Makkah timezone
  checked: string[] // array of checked amalan IDs
  toggle: (id: string) => void
  resetIfNewDay: () => void
}
```

---

## Store: `useAmalanStore.ts`

Use Zustand `persist` middleware with `localStorage`.

```ts
import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { AmalanStore } from '../types/amalan.types'

function getTodayMakkah(): string {
  return new Date().toLocaleDateString('en-CA', {
    timeZone: 'Asia/Riyadh',
  })
  // → "2026-05-10"
}

export const useAmalanStore = create<AmalanStore>()(
  persist(
    (set, get) => ({
      dateKey: getTodayMakkah(),
      checked: [],

      toggle: (id: string) => {
        const { checked } = get()
        const next = checked.includes(id) ? checked.filter((c) => c !== id) : [...checked, id]
        set({ checked: next })
      },

      resetIfNewDay: () => {
        const today = getTodayMakkah()
        if (get().dateKey !== today) {
          set({ dateKey: today, checked: [] })
        }
      },
    }),
    {
      name: 'amalan-harian',
      storage: createJSONStorage(() => localStorage),
    }
  )
)
```

### Reset behavior

- `resetIfNewDay()` is called once on app mount inside `useAmalanSession.ts`
- If `dateKey` stored !== today's Makkah date → wipe `checked` and update `dateKey`
- This handles: device left on overnight, multiple days offline, PWA restart

---

## Hook: `useAmalanSession.ts`

```ts
export function useAmalanSession() {
  const { checked, toggle, resetIfNewDay } = useAmalanStore()

  useEffect(() => {
    resetIfNewDay()
  }, []) // run once on mount

  const total = AMALAN_LIST.length
  const completed = checked.length
  const progress = total > 0 ? completed / total : 0

  return {
    items: AMALAN_LIST,
    checked,
    toggle,
    total,
    completed,
    progress, // 0.0 – 1.0
  }
}
```

---

## BottomNav Update

Replace the **Media** tab (tab 4) with **Amalan**:

| Tab | Icon          | Label        | Route        |
| --- | ------------- | ------------ | ------------ |
| 1   | `Home`        | Beranda      | `/#/`        |
| 2   | `BookOpen`    | Doa & Dzikir | `/#/doa`     |
| 3   | `MapPin`      | Ziyarah      | `/#/ziyarah` |
| 4   | `CheckSquare` | Amalan       | `/#/amalan`  |

- Remove the Media tab entry from `BottomNav.tsx`
- Do not remove the Media route from `App.tsx` — it stays accessible at `/#/media`
- Active state, animation, and styling follow the existing bottom nav pattern

---

## Component Specs

### `AmalanCard.tsx`

Single amalan row in the full-page list.

```ts
interface AmalanCardProps {
  item: AmalanItem
  isChecked: boolean
  onToggle: (id: string) => void
}
```

Layout:

```text
┌─────────────────────────────────────────────┐
│  [icon]  Shalat Tahajud          [checkbox] │
│          Shalat · Malam                     │
└─────────────────────────────────────────────┘
```

Visual spec:

- Background: `var(--color-surface)`
- Border radius: `var(--radius-md)`
- Shadow: `var(--shadow-card)`
- Icon container: `40px × 40px`, teal background `var(--color-primary-light)`,
  icon color `var(--color-primary)`, border-radius `var(--radius-sm)`
- Label: `14px`, `font-weight: 600`, `var(--color-text)`
- Category sub-label: `11px`, `var(--color-text-muted)`, capitalize

**Checked state:**

- Background: `var(--color-primary-light)`
- Label: `text-decoration: line-through`, color `var(--color-text-muted)`
- Checkbox: filled teal circle with white `Check` icon
- Icon container: opacity `0.5`
- Transition: `200ms ease` on all properties

**Checkbox:**

- Unchecked: `24px × 24px` circle, border `2px solid var(--color-border)`
- Checked: `24px × 24px` filled circle, `var(--color-primary)` background,
  white `Check` icon `14px`
- Tap target: minimum `44px × 44px`

---

### `AmalanProgressRing.tsx`

Circular SVG progress ring.

```ts
interface AmalanProgressRingProps {
  progress: number // 0.0 – 1.0
  size?: number // default 80
  strokeWidth?: number // default 6
  completed: number
  total: number
}
```

Visual spec:

- Background circle: `var(--color-border)`
- Progress arc: `var(--color-primary)` with `stroke-linecap: round`
- Center text: `${completed}/${total}` — `font-size: 13px`, `font-weight: 700`
- Sub-text: `"selesai"` — `font-size: 9px`, `var(--color-text-muted)`
- Smooth arc transition: `stroke-dashoffset` with `transition: 600ms ease`

**Completion state** (progress === 1.0):

- Progress arc: `var(--color-success)` (`#34c759`)
- Center text: `Check` icon instead of count
- Subtle pulse animation on the ring

---

### `AmalanSummaryCard.tsx`

Homepage widget — entry point to the full Amalan page.

```text
┌──────────────────────────────────────────────────┐
│                                          [ring]  │
│  ☑  Amalan Yaumiyah                    7 / 10   │
│     3 amalan tersisa hari ini                    │
│                                                  │
│  ████████████░░░░  70%          Lihat Semua →   │
└──────────────────────────────────────────────────┘
```

Visual spec:

- Background: white `var(--color-surface)`
- Border radius: `var(--radius-lg)`
- Shadow: `var(--shadow-card)`
- Left icon: `CheckSquare` from Lucide, teal, `20px`
- Title: `"Amalan Yaumiyah"`, `14px`, `font-weight: 700`
- Sub-label: dynamic — `"${remaining} amalan tersisa hari ini"` or
  `"Semua amalan selesai! 🎉"` when complete
- Progress bar: `6px` height, teal fill, rounded, `var(--color-primary-light)` track
- Progress bar transitions smoothly on state change
- Right side: `AmalanProgressRing` (size `64`, strokeWidth `5`)
- "Lihat Semua →" link: `12px`, teal, navigates to `/#/amalan`
- On card tap: navigate to `/#/amalan`
- Pressable: `active:scale-[0.98]` transition

**Completion state:**

- Background: soft green `#f0fdf4`
- Border: `1px solid #86efac`
- Sub-label: `"MasyaAllah! Semua amalan selesai 🎉"`

---

## Full Page View: `AmalanView.tsx`

```text
TopBar: "Amalan Yaumiyah"
│
├── Header section
│   ┌────────────────────────────────────────────┐
│   │  [Progress Ring large 96px]                │
│   │  Bismillah, semangat beribadah! 🕌         │
│   │  Kamis, 23 April 2026                      │
│   └────────────────────────────────────────────┘
│
├── Category: Shalat Sunnah (6 items)
│   ├── AmalanCard: Shalat Taubat
│   ├── AmalanCard: Shalat Tahajud
│   ├── AmalanCard: Shalat Hajat
│   ├── AmalanCard: Shalat Dhuha
│   ├── AmalanCard: Sunnah Rawatib
│   └── AmalanCard: Shalat Tahiyatul Masjid
│
├── Category: Dzikir (2 items)
│   ├── AmalanCard: Dzikir Pagi
│   └── AmalanCard: Dzikir Petang
│
└── Category: Ibadah Lainnya (2 items)
    ├── AmalanCard: Tilawah 2 Juz
    └── AmalanCard: Infaq
```

**Header section visual:**

- Background: teal gradient (same as `PrayerTimeWidget`)
  ```css
  background: linear-gradient(135deg, #0d4f4f 0%, #0a3d3d 60%, #062e2e 100%);
  ```
- `AmalanProgressRing` size `96px`, strokeWidth `7`, centered
- Motivational text: white, `15px`, center-aligned
  - Default: `"Bismillah, semangat beribadah! 🕌"`
  - Complete: `"MasyaAllah! Semua amalan selesai! 🎉"`
- Date: white, `12px`, opacity `0.7`, format `"Kamis, 23 April 2026"` (Makkah tz)

**Category sections:**

Category label mapping:

```ts
const CATEGORY_LABELS: Record<AmalanCategory, string> = {
  shalat: 'Shalat Sunnah',
  dzikir: 'Dzikir',
  ibadah: 'Ibadah Lainnya',
}
```

- Section header: `12px`, uppercase, `letter-spacing: 0.5px`,
  `var(--color-text-muted)`, `font-weight: 600`
- `16px` gap between cards
- `24px` gap between category sections
- Bottom padding accounts for `BottomNav` height

---

## HomePage Integration

Add `AmalanSummaryCard` to `HomePage.tsx`:

```tsx
import { AmalanSummaryCard } from '@/features/amalan/components/AmalanSummaryCard'

// Placement — below ChatBanner, above FeatureGrid:
<GreetingCard />
<PrayerTimeWidget />
<JadwalHajiBanner />
<ChatBanner />
<AmalanSummaryCard />     {/* ← add here */}
<FeatureGrid />
```

---

## Definition Of Done

- `/#/amalan` renders the full amalan checklist grouped by category
- Tapping a card toggles checked/unchecked with smooth visual transition
- Checked state persists after PWA refresh (localStorage via Zustand persist)
- Checklist auto-resets on new day (Makkah timezone)
- `AmalanSummaryCard` shows correct progress on homepage
- Progress ring animates smoothly on state change
- Completion state (all 10 checked) shows special UI on both card and full page
- Media tab is removed from `BottomNav` — replaced by Amalan tab
- Media route `/#/media` still works via direct navigation
- `useAmalanSession` calls `resetIfNewDay()` on mount
- Works 100% offline — no network dependency
- `npm run lint` passes
- `npm run build` passes
- No `any` types are introduced

---

## Constraints

1. Amalan list is a hardcoded constant — never load from JSON or API.
2. All persistence uses Zustand `persist` middleware — no raw `localStorage` calls in components.
3. `getTodayMakkah()` always uses `Asia/Riyadh` timezone.
4. `resetIfNewDay()` is called only in `useAmalanSession` on mount — not on every render.
5. `AmalanProgressRing` is a pure display component — receives `progress` as prop only.
6. Do not add Amalan to the existing `FeatureGrid` quick actions — homepage entry point is `AmalanSummaryCard` only.
7. Do not modify any existing feature routes, components, or styles outside the files listed above.
8. Media route must remain functional — only the bottom nav tab is replaced.
9. All icon names must be valid Lucide React exports.
10. Bottom nav active state follows the existing pattern — do not change nav styling.
