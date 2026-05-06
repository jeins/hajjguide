# PROMPT 11 — Ziarah Feature

## Haji Guidance 2026 · Islamic Heritage Sites Explorer

---

## 🎯 OBJECTIVE

Implement the public **Ziarah** feature as an immersive heritage-site explorer for Hajj & Umrah pilgrims. The feature presents curated pilgrimage locations in **Makkah** and **Madinah** with rich descriptions, location-specific icons, and direct Google Maps navigation integration.

The feature reads from `public/data/ziarah.json` through `useJsonCache`, and normalization logic lives in `useZiarahData.ts`.

---

## 📋 PREREQUISITES

- Prompt 01 (Project Environment) is complete
- Prompt 02 (Admin Control Panel) is complete
- `useJsonCache` is available and stable
- `AppShell`, `TopBar`, `BottomNav` are implemented
- Shared UI components exist: `Button`, `Card`, `Badge`, `EmptyState`, `LoadingSpinner`, `SkeletonCard`
- `public/data/ziarah.json` exists with the required shape

---

## 📁 FILES TO CREATE

```
src/
├── pages/
│   └── ZiyarahPage.tsx               ← Route shell, delegates to ZiarahView
│
└── features/
    └── ziarah/
        ├── index.ts                   ← Re-export barrel
        ├── types/
        │   └── ziarah.types.ts        ← TypeScript types
        ├── hooks/
        │   └── useZiarahData.ts       ← Data fetching + normalization
        ├── views/
        │   ├── ZiarahListView.tsx     ← Tab + card grid (index view)
        │   └── ZiarahDetailView.tsx   ← Full-page detail view
        ├── components/
        │   ├── CityTabBar.tsx         ← Makkah / Madinah tab switcher
        │   ├── SiteCard.tsx           ← Location card on list view
        │   ├── SiteIconIllustration.tsx ← SVG icon resolver by place type
        │   ├── DirectionButton.tsx    ← Google Maps CTA button
        │   └── ZiarahSkeleton.tsx     ← Loading skeleton for list & detail
```

---

## 📂 DATA SOURCE

Primary file: `public/data/ziarah.json`

### Raw JSON Shape

```json
{
  "makkah": [
    {
      "placeName": "Makkah Al-Mukarramah",
      "direction": "https://maps.app.goo.gl/ao6hER4b1qQGgv3L7",
      "description": "Makkah Al-Mukarramah merupakan sebuah kota suci..."
    },
    {
      "placeName": "Jabal Nur – Jabal Hira dan Gua Hira",
      "direction": "https://maps.app.goo.gl/TwqiAaMDCsEiMdci9",
      "description": "Gua Hira adalah tempat suci..."
    }
  ],
  "madinah": [
    {
      "placeName": "Makam Rasulullah SAW",
      "direction": "https://maps.app.goo.gl/kfxpS79iCLENRA566",
      "description": "Barang siapa yang ingin menuju kota Madinah..."
    }
  ]
}
```

### Parsing Rules

- Top-level object has exactly two keys: `"makkah"` and `"madinah"`
- Each value is an array of place objects: `{ placeName, direction, description }`
- `direction` may be an empty string `""` — treat as no-direction (hide the button)
- `description` is long-form prose — may contain `**bold**` markdown syntax and `\n\n` paragraphs — render as styled text (parse manually or use a simple inline renderer)
- Never parse raw JSON directly inside view components

---

## 🔤 TYPE MODEL

```ts
// ziarah.types.ts

export type ZiarahCity = 'makkah' | 'madinah'

export interface ZiarahPlace {
  id: string // slug generated from placeName, e.g. "jabal-nur-jabal-hira"
  index: number // position in the city's list
  city: ZiarahCity
  placeName: string
  direction: string // Google Maps URL — empty string if not available
  hasDirection: boolean // direction !== ''
  description: string // raw description text
  placeType: ZiarahPlaceType // inferred from placeName
}

export type ZiarahPlaceType =
  | 'masjid'
  | 'jabal'
  | 'makam'
  | 'gua'
  | 'kota'
  | 'miqat'
  | 'padang'
  | 'rumah'
  | 'other'

export interface ZiarahData {
  makkah: ZiarahPlace[]
  madinah: ZiarahPlace[]
  totalMakkah: number
  totalMadinah: number
}
```

### `placeType` Inference Rules

Infer `placeType` from `placeName` using case-insensitive keyword matching:

| Keyword in `placeName`                                         | `placeType` |
| -------------------------------------------------------------- | ----------- |
| `masjid`                                                       | `masjid`    |
| `jabal`                                                        | `jabal`     |
| `makam`, `maqbarah`, `maqbarat`                                | `makam`     |
| `gua`                                                          | `gua`       |
| `makkah al-mukarramah`, `madinah al-munawwarah`                | `kota`      |
| `hudaibiyah`, `muzdalifah`, `mina`, `arafah`, `raudhah`        | `padang`    |
| `rumah`                                                        | `rumah`     |
| `masjid aisyah`, `masjid ji'ranah`, `tan'im` (miqat locations) | `miqat`     |
| fallback                                                       | `other`     |

Check in this order — `masjid` takes precedence over anything else, then the rest in order.

### `id` Generation

```ts
const generateId = (placeName: string, index: number): string => {
  const slug = placeName
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 40)
  return `${slug}-${index}`
}
```

---

## 🎣 DATA HOOK

### `useZiarahData.ts`

```ts
interface UseZiarahDataReturn {
  data: ZiarahData | null
  isLoading: boolean
  error: string | null
  isOffline: boolean
  refresh: () => Promise<void>
}
```

### Parse Behavior

1. Fetch `/data/ziarah.json` via `useJsonCache` with cache key `'ziarah'`
2. Validate top-level keys `makkah` and `madinah` exist and are arrays
3. For each city array, map each raw item into a normalized `ZiarahPlace`:
   - Generate `id` using the slug function above
   - Assign `index` from array position
   - Assign `city`
   - Set `hasDirection = direction !== ''`
   - Infer `placeType` using keyword matching
4. Return `ZiarahData` with both city arrays and total counts
5. If fetch fails: expose `error` string, keep `data: null`
6. If offline: expose `isOffline: true`

---

## 🗺️ ROUTES

```ts
{ path: '/ziarah', element: <ZiyarahPage /> }
{ path: '/ziarah/:city/:placeId', element: <ZiyarahPage /> }
```

> Note: The file is named `ZiyarahPage.tsx` (old spelling) for consistency with existing `src/pages/` naming. The feature folder uses the corrected spelling `ziarah/`.

### Routing Behavior

- `/ziarah` → renders `ZiarahListView` with `city = 'makkah'` as default active tab
- `/ziarah/makkah` → renders `ZiarahListView` with Makkah tab active (optional alias)
- `/ziarah/madinah` → renders `ZiarahListView` with Madinah tab active (optional alias)
- `/ziarah/:city/:placeId` → renders `ZiarahDetailView` for the specified place

**Active city tab must be derived from the URL**, not from local component state.

Tab switching → navigate to `/ziarah/makkah` or `/ziarah/madinah`.

Tapping a card → navigate to `/ziarah/makkah/jabal-nur-jabal-hira-2`.

Back button on detail page → navigate back to the previous city tab using `navigate(-1)`.

---

## 🎨 UI DESIGN SPECIFICATION

### Visual Theme

The Ziarah feature uses a **warm golden-amber** accent alongside the app's primary teal. This palette evokes the warmth of the holy cities and differentiates Ziarah from other features.

- **Header gradient:** `linear-gradient(135deg, #01696f 0%, #014d4f 60%, #1a3a2a 100%)`
- **Icon illustration background:** warm amber `rgba(209, 153, 0, 0.12)` with gold border `rgba(209, 153, 0, 0.3)`
- **Direction button:** teal primary button with `MapPin` icon
- **Card hover/active:** subtle teal left border accent on interaction

---

## 📐 VIEW SPECIFICATIONS

### 1. ZiarahListView (`/#/ziarah`)

#### Layout

```
┌─────────────────────────────────────────┐
│  TopBar: "Ziarah"  [back hidden]        │
├─────────────────────────────────────────┤
│  Hero Banner (gradient)                 │
│  ┌─────────────────────────────────┐    │
│  │  🕌  Tempat-Tempat Ziarah       │    │
│  │  Kunjungi lokasi-lokasi bersejarah   │
│  │  dalam perjalanan ibadah Anda   │    │
│  └─────────────────────────────────┘    │
├─────────────────────────────────────────┤
│  CityTabBar (sticky)                    │
│  [ 🕋 Makkah (17) ]  [ 🌙 Madinah (n)] │
├─────────────────────────────────────────┤
│  Card grid (1 column, full-width)       │
│  ┌───────────────────────────────────┐  │
│  │ [SiteIconIllustration]  PlaceName │  │
│  │                         short desc│  │
│  │                    [→ Direction?] │  │
│  └───────────────────────────────────┘  │
│  ... (more cards)                       │
└─────────────────────────────────────────┘
```

#### Hero Banner

- Full-width, teal-to-dark gradient background
- Height: `~140px`
- Left-aligned content with horizontal padding `16px`
- Icon: large mosque SVG (Lucide `Landmark` or custom 40×40 SVG)
- Title: `"Tempat-Tempat Ziarah"` — white, `font-size: 20px`, `font-weight: 700`
- Subtitle: `"Kunjungi lokasi-lokasi bersejarah dalam perjalanan ibadah Anda"` — white 70% opacity, `font-size: 13px`
- Decorative: subtle crescent moon SVG watermark in top-right corner (20% opacity)

#### CityTabBar

- **Sticky** below `TopBar` — `position: sticky; top: var(--top-bar-height)`
- White background, `border-bottom: 1px solid var(--color-divider)`
- Two tabs: **Makkah** and **Madinah**
- Active tab: teal underline border `2px`, teal text, icon colored teal
- Inactive tab: muted gray text, icon gray
- Each tab shows: city icon + city name + count badge pill
  - Makkah icon: Kaaba SVG (inline, 18×18)
  - Madinah icon: Crescent + Star SVG (inline, 18×18)
  - Count badge: small gold pill — `e.g. "17"` places
- Tab switching updates URL and resets scroll to top

#### SiteCard

Each card is a tappable row navigating to the detail view.

```
┌──────────────────────────────────────────────────────┐
│  ┌──────────┐  PlaceName (bold, 15px, 2 lines max)  │
│  │  Icon    │  Description preview (2 lines, muted) │
│  │  Illust  │                           [ChevronRight]│
│  └──────────┘                                        │
└──────────────────────────────────────────────────────┘
```

- Card padding: `16px`
- Border-radius: `var(--radius-lg)` = `16px`
- Shadow: `var(--shadow-card)`
- Background: `var(--color-surface)` = white
- Icon illustration: `56×56px` rounded square (`border-radius: 12px`), warm amber background
- PlaceName: `font-weight: 700`, `font-size: 15px`, `color: var(--color-text)`, max 2 lines (`-webkit-line-clamp: 2`)
- Description preview: first 80 characters of `description`, `font-size: 13px`, `color: var(--color-text-muted)`, 2 lines clamped
- ChevronRight icon: `16px`, `color: var(--color-text-faint)` — Lucide `ChevronRight`
- Tap feedback: `active:scale-[0.98]` + `active:shadow-sm` transition

---

### 2. ZiarahDetailView (`/#/ziarah/:city/:placeId`)

#### TopBar

- Shows `TopBar` with `showBackButton={true}` and `title=""` (empty — title is in content)
- Back button navigates to `navigate(-1)` — returns to correct city tab

#### Layout

```
┌─────────────────────────────────────────┐
│  TopBar [← Back]                        │
├─────────────────────────────────────────┤
│  Hero Section (gradient background)     │
│  ┌─────────────────────────────────┐    │
│  │  [SiteIconIllustration 80×80]   │    │
│  │  PlaceName (large, white, bold) │    │
│  │  City badge pill (Makkah/Madinah│    │
│  └─────────────────────────────────┘    │
├─────────────────────────────────────────┤
│  Content Section (white card)           │
│  ┌─────────────────────────────────┐    │
│  │  DirectionButton (if available) │    │
│  │  ─────────────────────────────  │    │
│  │  Description text               │    │
│  │  (formatted paragraphs,         │    │
│  │   bold text support)            │    │
│  └─────────────────────────────────┘    │
└─────────────────────────────────────────┘
```

#### Hero Section

- Full-width, teal gradient (same as list hero)
- Height: ~`180px`
- Center-aligned layout
- Icon illustration: `80×80px`, warm amber background, larger version
- PlaceName: white, `font-size: 20px`, `font-weight: 700`, centered, max 3 lines
- City pill badge: below the name — gold background `var(--color-gold-light)`, gold text `var(--color-gold)`, `font-size: 11px`, `font-weight: 600`
  - Makkah: `"🕋 Makkah Al-Mukarramah"`
  - Madinah: `"🌙 Madinah Al-Munawwarah"`

#### DirectionButton

- Only rendered when `place.hasDirection === true`
- Full-width button, teal background
- Icon: Lucide `MapPin` (16px) on the left
- Label: `"Buka di Google Maps"`
- Sub-label: `"Navigasi ke lokasi ini"` (smaller, below main label)
- `onClick`: `window.open(place.direction, '_blank', 'noopener,noreferrer')`
- Border-radius: `var(--radius-md)` = `12px`
- Padding: `14px 20px`
- When direction is empty → **do not render** this section, no empty placeholder

#### Description Renderer

The `description` field is long-form text with:

- `\n\n` paragraph breaks
- `**bold text**` markdown syntax
- Occasional `*italic text*` (image captions) — render as `<em>` with muted color
- Arabic text (hadis/quran quotes) — auto-detect RTL using `formatArabic` utility

**Rendering rules:**

1. Split by `\n\n` to get paragraphs
2. For each paragraph, detect if it starts with Arabic characters (`/^[\u0600-\u06FF]/`)
   - If Arabic: wrap in `<p dir="rtl" className="arabic-text">` — Amiri font, centered
3. For non-Arabic paragraphs: parse `**text**` → `<strong>` and `*text*` → `<em>` inline
4. Skip empty paragraphs (after trim)
5. Each paragraph: `margin-bottom: 16px`, `font-size: 15px`, `line-height: 1.75`, `color: var(--color-text)`

Do **not** use `dangerouslySetInnerHTML`. Implement a simple inline parser as a pure utility function in `ziarahUtils.ts`.

---

## 🖼️ SiteIconIllustration Component

This component renders a **category-appropriate SVG icon** inside a styled container. It receives `placeType: ZiarahPlaceType` and `size: number` (default `56`).

### Icon Mapping

| `placeType` | Icon                 | Description                |
| ----------- | -------------------- | -------------------------- |
| `masjid`    | Custom mosque SVG    | Dome + minaret silhouette  |
| `jabal`     | Custom mountain SVG  | Two peaks with sun         |
| `makam`     | Lucide `BookMarked`  | Tomb/memorial              |
| `gua`       | Custom cave/arch SVG | Stone arch opening         |
| `kota`      | Custom kaaba SVG     | Cubic structure with cloth |
| `miqat`     | Lucide `Navigation`  | Miqat/checkpoint           |
| `padang`    | Custom landscape SVG | Rolling hills + crescent   |
| `rumah`     | Lucide `Home`        | House                      |
| `other`     | Lucide `MapPin`      | Generic pin                |

**Custom SVGs** (for `masjid`, `jabal`, `gua`, `kota`, `padang`): write clean, minimal inline SVGs — 24×24 viewBox, single-color using `currentColor`, simple geometric shapes. These are icons, not detailed illustrations — 5–12 paths maximum.

### Container Style

```tsx
<div
  className="site-icon-container"
  style={{
    width: size,
    height: size,
    borderRadius: 12,
    backgroundColor: 'rgba(209, 153, 0, 0.12)',
    border: '1px solid rgba(209, 153, 0, 0.3)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#d19900', // gold color for icons
    flexShrink: 0,
  }}
>
  <SvgIcon size={size * 0.5} />
</div>
```

Icon `size` inside container = `size * 0.5` (e.g., 56px container → 28px icon).

---

## 💀 SKELETON LOADING

### `ZiarahSkeleton.tsx`

Used during data loading on both list and detail views.

**List skeleton**: render 5 skeleton cards matching `SiteCard` layout:

- `56×56` square skeleton (icon area)
- Two skeleton bars (title: 60% width, description: 85% width)
- All using the standard shimmer animation from `globals.css`

**Detail skeleton**: hero area skeleton + 6 paragraph-length skeleton bars

---

## 🔄 EMPTY & ERROR STATES

### Empty State (no places in city)

Use shared `EmptyState` component:

- Icon: Lucide `MapPin` (40px, teal)
- Title: `"Belum Ada Lokasi"`
- Description: `"Data lokasi ziarah untuk kota ini belum tersedia."`

### Error State

Use shared `EmptyState` component:

- Icon: Lucide `WifiOff` (40px, muted) for offline, or `AlertCircle` for parse error
- Title: offline → `"Tidak Ada Koneksi"`, error → `"Gagal Memuat Data"`
- Description: relevant message
- Action button: `"Coba Lagi"` that calls `refresh()`

### Place Not Found (404 on detail)

- If `placeId` in URL doesn't match any `ZiarahPlace.id`: show not-found state
- Button: `"Kembali ke Daftar Ziarah"` → `navigate('/ziarah')`

---

## 🏠 HOMEPAGE INTEGRATION

Add a quick-action shortcut card for Ziarah on `HomePage.tsx` (in the main feature grid).

- Icon: Lucide `Landmark` (or `MapPin`)
- Label: `"Ziarah"`
- Color: gold/amber accent (`var(--color-gold)` background light)
- `onClick`: navigate to `/#/ziarah`

The shortcut should be consistent in size and style with other quick-action cards on the homepage (Doa, Media, Panduan, Jadwal Haji).

---

## 🔁 BOTTOM NAVIGATION

Ziarah should appear in `BottomNav.tsx` if there is a slot for it, or replace one of the existing placeholder slots.

Check the current `BottomNav` implementation and add/update the Ziarah tab:

- Icon: Lucide `Landmark`
- Label: `"Ziarah"`
- Route: `/#/ziarah`

If the bottom nav already has 5 tabs and is full, do NOT add a 6th — instead, confirm the existing Ziarah placeholder tab links correctly to `/#/ziarah`.

---

## 🛠️ UTILITY FUNCTIONS

### `ziarahUtils.ts`

```ts
// Infer place type from place name
export const inferPlaceType = (placeName: string): ZiarahPlaceType

// Generate URL-safe id from place name
export const generateZiarahId = (placeName: string, index: number): string

// Parse description text into renderable segments
export interface DescriptionSegment {
  type: 'paragraph' | 'arabic'
  content: string           // plain text for paragraphs, raw Arabic for arabic type
  parts?: InlinePart[]      // only for 'paragraph' type
}

export interface InlinePart {
  type: 'text' | 'bold' | 'italic'
  content: string
}

export const parseDescription = (raw: string): DescriptionSegment[]
```

### `DescriptionRenderer.tsx`

A pure presentation component that takes `segments: DescriptionSegment[]` and renders them using React elements — no `dangerouslySetInnerHTML`.

```tsx
interface DescriptionRendererProps {
  segments: DescriptionSegment[]
}
```

---

## 🗂️ FILE STRUCTURE SUMMARY

```
src/
├── pages/
│   └── ZiyarahPage.tsx
└── features/
    └── ziarah/
        ├── index.ts
        ├── types/
        │   └── ziarah.types.ts
        ├── hooks/
        │   └── useZiarahData.ts
        ├── views/
        │   ├── ZiarahListView.tsx
        │   └── ZiarahDetailView.tsx
        ├── components/
        │   ├── CityTabBar.tsx
        │   ├── SiteCard.tsx
        │   ├── SiteIconIllustration.tsx
        │   ├── DirectionButton.tsx
        │   ├── DescriptionRenderer.tsx
        │   └── ZiarahSkeleton.tsx
        └── utils/
            └── ziarahUtils.ts

public/
└── data/
    └── ziarah.json   ← already exists, do NOT modify
```

---

## 📋 DEFINITION OF DONE

- [ ] `/#/ziarah` renders `ZiarahListView` with Makkah tab active by default
- [ ] `CityTabBar` switches between Makkah and Madinah — updates URL, resets scroll
- [ ] Count badges on tabs are derived from parsed data (not hardcoded)
- [ ] Each `SiteCard` shows: icon illustration + place name + description preview + chevron
- [ ] Tapping a card navigates to `/#/ziarah/:city/:placeId`
- [ ] `SiteIconIllustration` renders the correct icon per `placeType`
- [ ] `ZiarahDetailView` shows: hero (icon + name + city badge) + description + direction button
- [ ] `DirectionButton` only renders when `place.hasDirection === true`
- [ ] `DirectionButton` opens Google Maps in a new tab with `noopener,noreferrer`
- [ ] `DescriptionRenderer` renders paragraphs, bold text, italic, and Arabic text correctly
- [ ] Arabic paragraphs render RTL with Amiri font
- [ ] Back button on detail returns to the correct city tab
- [ ] Loading: `ZiarahSkeleton` is shown on both list and detail during data fetch
- [ ] Error: `EmptyState` with refresh action is shown when fetch fails
- [ ] Offline: `EmptyState` with WifiOff icon and appropriate message is shown
- [ ] Place not found: graceful fallback with navigation back to list
- [ ] Homepage quick-action shortcut for Ziarah works
- [ ] Bottom nav Ziarah tab routes correctly to `/#/ziarah`
- [ ] No raw JSON parsing inside view components — all normalization in `useZiarahData.ts`
- [ ] No `any` TypeScript types
- [ ] `npm run lint` passes with zero errors
- [ ] `npm run build` succeeds

---

## ⚠️ CONSTRAINTS

1. **Never fetch `ziarah.json` directly in components** — always via `useZiarahData`
2. **All normalization in `useZiarahData.ts`** — views receive typed `ZiarahPlace[]` only
3. **No `dangerouslySetInnerHTML`** — description rendering is pure React
4. **Active city tab from URL** — do not use `useState` to track active tab
5. **`direction` may be empty** — always check `hasDirection` before rendering `DirectionButton`
6. **External links** — always use `window.open(url, '_blank', 'noopener,noreferrer')`
7. **No new Zustand store** — reuse `useCacheStore` through `useJsonCache`
8. **Back navigation** — use `navigate(-1)`, do not hardcode the list route
9. **Consistent with AppShell** — view content must respect `--bottom-nav-height` safe padding
10. **Mobile-first** — all layout decisions start at 375px width

---

## 💡 CREATIVE SUGGESTIONS (Optional Enhancements)

These are bonus ideas if implementation is going smoothly:

### A. Numbered Badge on Each Card

Show a subtle ordinal number (1, 2, 3...) in a small muted pill on each `SiteCard` — helps users track how many sites they've "visited" mentally.

### B. Sticky City Header During Scroll

When scrolling the list, show a slim sticky bar below `CityTabBar` that displays the currently visible section header (e.g., `"Makkah · 17 Lokasi"`).

### C. "Bagikan Lokasi" Share Button on Detail

Add a native Web Share API button (`navigator.share`) on the detail view to share the place name and Google Maps link. Fallback: copy URL to clipboard with a toast notification.

### D. Entrance Animation on Cards

Stagger-animate the card list appearance using CSS transitions: cards enter with `opacity: 0 → 1` and `translateY(12px → 0)`, staggered by `index * 40ms`.

### E. Pulse Animation on DirectionButton

A subtle teal ring pulse animation on the `DirectionButton` to draw attention on first view — once dismissed (user scrolls or taps), the pulse stops.
