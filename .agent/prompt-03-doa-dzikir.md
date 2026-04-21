# PROMPT 03 — Doa & Dzikir Feature

## Haji Guidance 2026 · Content Feature

---

## 🎯 OBJECTIVE

Build the complete **Doa & Dzikir** feature — a 3-view content flow that allows users to browse doa/dzikir by category, navigate through individual doa content, and jump to any doa via an index sheet.

This feature reads from `public/data/doa.json` using the existing `useJsonCache` hook. All data must be served from cache (no direct fetch in components).

---

## 📋 PREREQUISITES

- Prompts 01, 02, 03 are complete
- `useJsonCache` hook works correctly
- `useCacheStore` Zustand store exists
- `BottomNav` tab "Doa & Dzikir" routes to `/#/doa`
- `src/components/ui/` components (Button, Card, Badge, EmptyState, SkeletonCard) exist
- `public/data/doa.json` exists with the following structure (see below)

---

## 📦 JSON DATA STRUCTURE

The `doa.json` is an **array of category objects**. Each category object has a single key (the category ID) whose value is an array of doa objects. Each doa object has a single key (the doa ID) containing the doa data.

```json
[
  {
    "haji&Umrah": [
      {
        "bacaanNiatHaji": {
          "doaName": "Bacaan Niat Haji",
          "latin": "Labbaik Allahumma Hajjan",
          "ar": "لَبَّيْكَ اللَّهُمَّ حَجًّا"
        }
      }
    ]
  },
  {
    "kegiatanSehariHari": [
      {
        "doaBepergianSaatKeluarRumah": {
          "doaName": "Doa Bepergian Saat Keluar Rumah",
          "latin": "Bismillaahi robbi...",
          "ar": "بِسْمِ اللهِ رَبِّ..."
        }
      }
    ]
  }
]
```

### Key observations:

- Top-level array → each item = one **category**
- Category key (e.g. `"haji&Umrah"`) = category ID (used for routing and display)
- Each category value = array of doa objects
- Each doa object key (e.g. `"bacaanNiatHaji"`) = doa ID (used for anchor/jump)
- Each doa has exactly 3 fields for now: `doaName`, `latin`, `ar`
- More fields may be added later (`arti`, `referensi`) — the component must gracefully show them if present, skip if absent

---

## 🗂️ NEW FILES TO CREATE

```
src/
├── pages/
│   └── DoaPage.tsx                   ← UPDATE: was placeholder, now entry/router
│
├── features/
│   └── doa/
│       ├── index.ts                  ← Re-export
│       │
│       ├── types/
│       │   └── doa.types.ts          ← TypeScript interfaces for doa data
│       │
│       ├── hooks/
│       │   └── useDoaData.ts         ← Parse + transform raw JSON into typed structures
│       │
│       ├── views/
│       │   ├── DoaCategoryView.tsx   ← VIEW 1: category grid (main_doa_view)
│       │   ├── DoaListView.tsx       ← VIEW 2: list of doa in a category (doa_index_view)
│       │   └── DoaDetailView.tsx     ← VIEW 3: single doa reader (doa_view)
│       │
│       └── components/
│           ├── CategoryCard.tsx      ← Category tile for the grid
│           ├── DoaListItem.tsx       ← Row item in the doa list
│           ├── DoaContent.tsx        ← Arabic + latin + arti + referensi block
│           ├── DoaIndexSheet.tsx     ← Bottom sheet: numbered doa index
│           ├── DoaNavBar.tsx         ← Bottom prev/next navigation (1/14 →)
│           ├── FontSizeControl.tsx   ← A+ / A- floating controls (right side)
│           └── DoaSearchBar.tsx      ← Search input for category view
```

---

## 🗺️ ROUTING

### Update `src/App.tsx` — replace DoaPage placeholder route:

```typescript
{
  path: '/doa',
  element: <DoaPage />,           // renders DoaCategoryView
},
{
  path: '/doa/:categoryId',
  element: <DoaPage />,           // renders DoaListView (index sheet style)
},
{
  path: '/doa/:categoryId/:doaIndex',
  element: <DoaPage />,           // renders DoaDetailView
}
```

> Use a single `DoaPage.tsx` as the routing shell that reads URL params and decides which view to render. This keeps the router clean.

### `DoaPage.tsx` — routing shell:

```typescript
// Read params and render appropriate view:
// No params          → DoaCategoryView
// categoryId only    → DoaListView (list/index of doa in that category)
// categoryId + index → DoaDetailView (single doa reader)
```

---

## 📐 TYPESCRIPT TYPES — `doa.types.ts`

```typescript
// Raw JSON shape (as stored in file)
export interface RawDoaItem {
  doaName: string
  latin: string
  ar: string
  arti?: string // optional — may be added later
  referensi?: string // optional — may be added later
}

export interface RawDoaEntry {
  [doaId: string]: RawDoaItem
}

export interface RawCategoryEntry {
  [categoryId: string]: RawDoaEntry[]
}

// Normalized shape (used in components)
export interface DoaItem {
  id: string // doaId key (e.g. "bacaanNiatHaji")
  index: number // 0-based position in category
  doaName: string
  latin: string
  ar: string
  arti?: string
  referensi?: string
}

export interface DoaCategory {
  id: string // categoryId key (e.g. "haji&Umrah")
  label: string // human-readable: formatCategoryLabel(id)
  icon: string // emoji icon (mapped from categoryId)
  items: DoaItem[]
  totalCount: number
}
```

---

## 🔧 `useDoaData.ts` — Data Hook

Parses raw JSON from `useJsonCache` into `DoaCategory[]`.

```typescript
interface UseDoaDataReturn {
  categories: DoaCategory[]
  isLoading: boolean
  error: string | null
  isOffline: boolean
  refresh: () => Promise<void>

  // Helper selectors
  getCategoryById: (id: string) => DoaCategory | undefined
  getDoaByIndex: (categoryId: string, index: number) => DoaItem | undefined
  searchDoa: (query: string) => DoaSearchResult[]
}

interface DoaSearchResult {
  categoryId: string
  categoryLabel: string
  doa: DoaItem
}
```

### Category label formatter:

```typescript
function formatCategoryLabel(id: string): string {
  // "haji&Umrah"        → "Haji & Umrah"
  // "kegiatanSehariHari" → "Kegiatan Sehari-hari"
  // Handle: camelCase split, & separator, capitalize first letter
}
```

### Category icon map (hardcoded, extend as needed):

```typescript
const CATEGORY_ICONS: Record<string, string> = {
  'haji&Umrah': '🕌',
  kegiatanSehariHari: '🌙',
  // fallback:           '📿'
}
```

---

## 🖼️ VIEW 1 — `DoaCategoryView.tsx`

**Route:** `/#/doa`
**Reference:** `main_doa_view.jpg`

### Layout:

```
┌─────────────────────────────────────────────┐
│  TopBar: "Doa & Dzikir"          [🔍 search] │
├─────────────────────────────────────────────┤
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │  🔍  Cari doa atau dzikir...        │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  ┌─── Haji & Umrah ──────────────────┐     │
│  │  🕌                    16 doa  →  │     │
│  └───────────────────────────────────┘     │
│                                             │
│  ┌─── Kegiatan Sehari-hari ──────────┐     │
│  │  🌙                     5 doa  →  │     │
│  └───────────────────────────────────┘     │
│                                             │
│  [Search results — shown when searching]    │
│                                             │
└─────────────────────────────────────────────┘
```

### Design specs — `CategoryCard.tsx`:

- Full-width card (not grid — single column like the reference)
- White background, `border-radius: var(--radius-lg)`, `box-shadow: var(--shadow-card)`
- Left side: large emoji icon (48px) in a soft teal circle `--color-primary-light`
- Middle: category label (bold, 16px) + doa count ("16 doa", muted)
- Right side: `ChevronRight` icon in muted gray
- Tap → navigate to `/#/doa/:categoryId`
- Tap feedback: subtle scale (0.98) + background darkens slightly

### Search behavior — `DoaSearchBar.tsx`:

- Input at top of page, placeholder: "Cari doa atau dzikir..."
- Search icon (Lucide `Search`) inside input, left side
- Clear button (X) appears when input has text
- Searches across ALL categories: matches `doaName` and `latin` (case-insensitive)
- Results shown BELOW the search bar, replacing category grid
- Each result: shows category chip + doa name
- Tap result → navigate directly to `/#/doa/:categoryId/:doaIndex`
- Empty result: `EmptyState` — "Tidak ditemukan doa untuk '{query}'"
- Search is client-side only (no debounce needed — data is in memory)

---

## 🖼️ VIEW 2 — `DoaListView.tsx`

**Route:** `/#/doa/:categoryId`
**Reference:** `doa_index_view.jpg` (the bottom sheet/list screen)

> Note: This is the **standalone full-page list view** — not the bottom sheet. The bottom sheet is a separate component (`DoaIndexSheet`) accessible from the detail view. This list view is what you see when first entering a category.

### Layout:

```
┌─────────────────────────────────────────────┐
│  TopBar: ← "Haji & Umrah"     [index] [🔍]  │
├─────────────────────────────────────────────┤
│                                             │
│  1   Bacaan Niat Haji              →        │
│  ────────────────────────────────────────   │
│  2   Bacaan Niat Umrah             →        │
│  ────────────────────────────────────────   │
│  3   Bacaan Talbiyah               →        │
│  ...                                        │
│                                             │
└─────────────────────────────────────────────┘
```

### Design specs — `DoaListItem.tsx`:

- Full-width row, no card shadow — just divider lines between items
- Left: number badge (teal text, monospace, min-width 32px)
- Middle: `doaName` (16px, semi-bold)
- Right: `ChevronRight` muted
- Tap → navigate to `/#/doa/:categoryId/:doaIndex` where doaIndex = 0-based index

### TopBar:

- Back arrow (←) → navigate to `/#/doa`
- Title: category label (e.g. "Haji & Umrah")
- Right icons: `List` (index — same sheet as detail view) + `Search` → focus search in DoaCategoryView

---

## 🖼️ VIEW 3 — `DoaDetailView.tsx`

**Route:** `/#/doa/:categoryId/:doaIndex`
**Reference:** `doa_view.jpg`

### Layout:

```
┌─────────────────────────────────────────────────┐
│  TopBar: ← "{doaName}"    [index icon] [🔍]     │
├─────────────────────────────────────────────────┤
│                                                 │
│                                                 │
│   ┌────── Arabic Text ──────────────────────┐  │
│   │                                         │  │
│   │   بِسْمِ اللهِ رَبِّ أَعُوذُ بِكَ      │  │
│   │                                         │  │
│   └─────────────────────────────────────────┘  │
│                                                 │
│   Bismillaahi robbi a'uudzu bika min...         │
│   (Latin — soft teal italic)                    │
│                                                 │
│   ─────────────────────────────────────────     │
│                                                 │
│   [Arti block — if present in JSON]             │
│   [Referensi block — if present in JSON]        │
│                                                 │
│                                        [A+]     │
│                                        [A-]     │
│                                        [🔖]     │
│                                                 │
├─────────────────────────────────────────────────┤
│  BottomNav: ←   1 / 14   →                     │
└─────────────────────────────────────────────────┘
```

### `DoaContent.tsx` — Content block specs:

**Arabic text block:**

- Font: `'Amiri', serif`
- Font size: controlled by `fontSize` state (default: `32px`, range: `24px`–`48px`)
- Direction: `rtl`, text-align: `right`
- Line height: `2.4` (generous for Arabic diacritics)
- Color: `var(--color-text)` — deep readable black
- Padding: `var(--space-6)` horizontal, `var(--space-8)` vertical
- Background: subtle `var(--color-primary-light)` tinted card — distinguishes Arabic block visually

**Latin transliteration block:**

- Font: `'Plus Jakarta Sans'`, italic
- Font size: arabic font size × 0.52 (scales with Arabic)
- Color: `var(--color-primary)` — soft teal, readable
- Line height: `1.8`
- Margin top: `var(--space-5)`

**Arti block (if present):**

- Label: "Artinya" — small caps, muted, uppercase tracking
- Content: regular body text, `var(--color-text)`
- Divider line above
- If absent: render nothing (do not show empty label)

**Referensi block (if present):**

- Label: "Referensi" — small caps, muted
- Content: smaller text `14px`, `var(--color-text-muted)`
- If absent: render nothing

### `FontSizeControl.tsx` — Floating A+/A- panel:

```
┌──────┐
│  A+  │  ← increase Arabic font size (+2px per tap, max 48px)
├──────┤
│  A-  │  ← decrease Arabic font size (-2px per tap, min 24px)
├──────┤
│  🔖  │  ← bookmark (visual only for now — no backend)
└──────┘
```

- Fixed position: `right: 0`, `top: 50%` (vertically centered in content area)
- Semi-transparent teal background `rgba(1, 105, 111, 0.85)`, white text
- Rounded left corners only (`border-radius: var(--radius-md) 0 0 var(--radius-md)`)
- Font size preference stored in `useAppStore` (persists during session)
- Bookmark: visual feedback only (filled icon on tap) — no persistence yet

### `DoaNavBar.tsx` — Bottom navigation:

```
┌──────────────────────────────────────────────┐
│   ←        1 / 14        →                  │
└──────────────────────────────────────────────┘
```

- Replaces bottom nav bar on this view (render above BottomNav OR replace it within AppShell)
- Previous arrow (←): disabled + muted at index 0
- Next arrow (→): disabled + muted at last item
- Center: "{currentIndex + 1} / {totalCount}" — monospace, muted
- Navigation: update URL to `/#/doa/:categoryId/:newIndex`
- Swipe left/right gesture support (use `touchstart` + `touchend` delta detection)
- Both arrows are circular teal buttons (matching reference design)

### TopBar in detail view:

- Back arrow (←) → navigate to `/#/doa/:categoryId` (the list view)
- Title: `doaName` (truncated to 1 line with ellipsis if too long)
- Right: `List` icon → open `DoaIndexSheet` + `Search` icon → navigate to `/#/doa`

---

## 📋 `DoaIndexSheet.tsx` — Index Bottom Sheet

**Reference:** `doa_index_view.jpg` (the drawer/sheet)

Triggered by tapping the `List` icon in the detail view's TopBar.

### Layout:

```
┌──────────────────────────────────────────────┐
│  ▬  (drag handle)                            │
│  ≡  Haji & Umrah                             │
│  ────────────────────────────────────────    │
│  1  Bacaan Niat Haji           ← active      │
│  2  Bacaan Niat Umrah                        │
│  3  Bacaan Talbiyah                          │
│  4  Doa Masuk Kota Makkah...                 │
│  ...                                         │
└──────────────────────────────────────────────┘
```

### Specs:

- Bottom sheet (slides up from bottom), covers ~70% of screen height
- Background: `var(--color-surface)`, top border-radius: `var(--radius-xl)`
- Drag handle: small gray pill at top center
- Header: `List` icon + category name, bold
- Divider below header
- Numbered list: same style as `DoaListItem` but compact (12px number, 14px name)
- Currently active doa: teal text + teal left border highlight
- Auto-scrolls to active item when sheet opens
- Tap any item → close sheet + navigate to that doa index
- Tap outside or drag down → close sheet
- Backdrop: semi-transparent dark overlay

---

## 🔍 SEARCH IN DETAIL VIEW

Tapping the `Search` icon in the detail view TopBar navigates back to `/#/doa` and auto-focuses the search input. Pass a URL query param `?focus=search` to trigger auto-focus:

```typescript
// Navigate to:
navigate('/#/doa?focus=search')

// In DoaCategoryView, detect:
const searchParams = new URLSearchParams(location.search)
if (searchParams.get('focus') === 'search') {
  searchInputRef.current?.focus()
}
```

---

## 🎨 DESIGN TOKENS (specific to this feature)

```css
/* Add to globals.css or arabic.css */

/* Arabic content block */
.doa-arabic-block {
  background: var(--color-primary-light);
  border-radius: var(--radius-lg);
  padding: var(--space-6) var(--space-5);
  direction: rtl;
  text-align: right;
}

.doa-arabic-text {
  font-family: 'Amiri', serif;
  line-height: 2.4;
  color: var(--color-text);
  /* font-size controlled via inline style from FontSizeControl state */
}

.doa-latin-text {
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-style: italic;
  color: var(--color-primary);
  line-height: 1.8;
}

.doa-section-label {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-faint);
  font-weight: 600;
  margin-bottom: var(--space-2);
}

/* Category card */
.category-icon-circle {
  width: 48px;
  height: 48px;
  background: var(--color-primary-light);
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  flex-shrink: 0;
}

/* DoaNavBar */
.doa-nav-bar {
  height: 64px;
  background: var(--color-surface);
  border-top: 1px solid var(--color-divider);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--space-6);
}

.doa-nav-btn {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-full);
  background: var(--color-primary);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
}

.doa-nav-btn:disabled {
  background: var(--color-border);
  color: var(--color-text-faint);
}
```

---

## 🔄 STATE MANAGEMENT

### Local state (component-level):

- `fontSize` — current Arabic font size (also in `useAppStore` for session persistence)
- `isIndexSheetOpen` — boolean, open/close bottom sheet
- `searchQuery` — controlled input value

### `useAppStore` additions:

```typescript
// Add to existing useAppStore:
doaFontSize: number              // default: 32
setDoaFontSize: (size: number) => void
```

### No new Zustand store needed — use existing `useCacheStore` via `useJsonCache`.

---

## 📄 DOCS.md — Update Section 7 (How to Add a New Feature)

Add a subsection:

```markdown
### Adding a new Doa category

1. Add a new category object to `public/data/doa.json`
2. Follow the existing structure: `{ "categoryId": [ { "doaId": { doaName, latin, ar } } ] }`
3. Add the category emoji icon to `CATEGORY_ICONS` map in `useDoaData.ts`
4. No code changes needed — the category will appear automatically in DoaCategoryView
```

---

## ✅ DEFINITION OF DONE

### View 1 — Category View:

- [ ] `/#/doa` renders category grid with all categories from JSON
- [ ] Each card shows emoji icon, label, doa count
- [ ] Tapping card navigates to `/#/doa/:categoryId`
- [ ] Search input filters across all categories
- [ ] Search shows matching doa with category chip
- [ ] Tapping search result navigates to correct `/#/doa/:categoryId/:doaIndex`
- [ ] Empty search result shows `EmptyState`
- [ ] Search clear button works

### View 2 — List View:

- [ ] `/#/doa/:categoryId` renders numbered list of all doa in category
- [ ] Back button → `/#/doa`
- [ ] Tapping item → `/#/doa/:categoryId/:index`
- [ ] Category label shown in TopBar

### View 3 — Detail View:

- [ ] `/#/doa/:categoryId/:doaIndex` renders single doa
- [ ] Arabic text displayed with Amiri font, correct RTL direction
- [ ] Latin text displayed in italic teal
- [ ] `arti` block shown ONLY if field exists in JSON
- [ ] `referensi` block shown ONLY if field exists in JSON
- [ ] A+ increases Arabic font size (max 48px)
- [ ] A- decreases Arabic font size (min 24px)
- [ ] Font size persists across doa navigation (stored in useAppStore)
- [ ] Bottom nav shows correct "{n} / {total}" counter
- [ ] → navigates to next doa (URL updates)
- [ ] ← navigates to previous doa (URL updates)
- [ ] → disabled and muted on last item
- [ ] ← disabled and muted on first item
- [ ] Swipe left/right gesture navigates between doa
- [ ] Tap `List` icon → opens DoaIndexSheet
- [ ] Tap `Search` icon → navigates to `/#/doa?focus=search`
- [ ] Back button → `/#/doa/:categoryId`

### Index Sheet:

- [ ] Bottom sheet slides up smoothly
- [ ] Shows numbered list of all doa in current category
- [ ] Active doa highlighted in teal
- [ ] Auto-scrolls to active item on open
- [ ] Tapping item closes sheet + navigates
- [ ] Drag handle visible, drag-down closes sheet
- [ ] Backdrop tap closes sheet

### General:

- [ ] Loading skeleton shown while JSON is being fetched
- [ ] Offline empty state shown if JSON not cached and offline
- [ ] `npm run lint` zero errors
- [ ] `npm run build` succeeds
- [ ] Zero `any` TypeScript types

---

## ⚠️ IMPORTANT CONSTRAINTS

1. **Read-only from JSON** — no writes, no user-generated content
2. **Use `useJsonCache`** — never fetch doa.json directly in components
3. **Parse in hook** — `useDoaData.ts` handles all JSON transformation; components receive typed `DoaCategory[]`
4. **Graceful optional fields** — `arti` and `referensi` may not exist; never assume they do
5. **Category IDs are dynamic** — never hardcode category IDs in view logic; always derive from parsed data
6. **Font size is session-persistent** — store in `useAppStore`, NOT localStorage
7. **Navigation via URL** — doa position is always reflected in URL (`/:index`), enabling back/forward browser navigation
8. **DoaIndexSheet is a portal** — render via React portal to avoid z-index stacking issues
9. **Swipe gestures** — implement with raw touch events, no external gesture library
10. **BottomNav visibility** — hide the main `BottomNav` on the detail view (it's replaced by `DoaNavBar`); restore on other views
