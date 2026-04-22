# PROMPT 05 - Panduan Feature

## Haji Guidance 2026 · Guides, Restrictions, and Packing Lists

---

## Objective

Implement the public **Panduan** feature as a guide hub for four content groups:

- Panduan Umrah
- Larangan Ihram
- Barang Koper Besar
- Barang Koper Kecil / Kabin

All data is read from `public/data/panduan.json` through `useJsonCache`, then normalized in `usePanduanData.ts`.

---

## Current App Placement

- Public route root: `/#/panduan`
- Bottom nav tab: `Panduan`
- Homepage quick action: `Panduan`
- Views still run inside the shared `AppShell`

---

## Supported JSON Shape

`public/data/panduan.json` contains multiple top-level category objects.

### Panduan Umrah

The current implementation supports a flexible shape where one object inside `panduanUmrah` may contain one or many ritual keys.

```json
[
  {
    "panduanUmrah": [
      {
        "mengenakanIhram": {
          "title": "Mengenakan Ihram",
          "subtitle": "Miqat",
          "description": "...",
          "steps": [{ "title": "Bersuci", "description": "..." }]
        },
        "tawaf": {
          "title": "Tawaf",
          "subtitle": "Masjid Al-Haram",
          "description": "...",
          "steps": [{ "title": "Mulai di Hajar Aswad", "description": "..." }]
        }
      }
    ]
  }
]
```

Important parsing rule:

- every key inside each `panduanUmrah` object is flattened into its own ritual item
- this allows `mengenakanIhram`, `tawaf`, `minumZamzam`, `sai`, and `tahalul` to live together in one object and still render correctly

### Larangan Ihram

```json
{
  "title": "Menutup Kepala",
  "target": "Pria",
  "description": "...",
  "denda": "..."
}
```

### Barang Koper

```json
{
  "title": "Uang Saku",
  "description": "..."
}
```

---

## Routes

```ts
{ path: '/panduan', element: <PanduanPage /> }
{ path: '/panduan/umrah', element: <PanduanPage /> }
{ path: '/panduan/larangan', element: <PanduanPage /> }
{ path: '/panduan/koper-besar', element: <PanduanPage /> }
{ path: '/panduan/koper-kecil', element: <PanduanPage /> }
```

`PanduanPage.tsx` acts as the routing shell and chooses which view to render from the current pathname.

---

## Data Layer Notes

`usePanduanData.ts` is responsible for:

- flattening all ritual keys from `panduanUmrah`
- mapping ritual steps in order
- mapping larangan items with index
- mapping koper items with index
- returning typed normalized data only

### Main normalized types

```ts
interface PanduanRitual {
  id: string
  index: number
  title: string
  subtitle: string
  description: string
  steps: PanduanStep[]
  arabicTitle?: string
  tips?: string[]
  location?: string
}

interface LaranganItem {
  index: number
  title: string
  target: 'Semua' | 'Pria' | 'Wanita'
  description: string
  arabicTitle?: string
  denda?: string
}

interface BarangItem {
  index: number
  title: string
  description: string
}
```

---

## View Summary

### 1. Panduan Category View

- Route: `/#/panduan`
- Shows four category cards
- Counts come from parsed data, not hardcoded
- Cards navigate to the matching panduan section

### 2. Panduan Umrah View

- Route: `/#/panduan/umrah`
- Teal hero banner
- Local search by ritual title
- Single-open accordion behavior
- Expanded ritual can show:
  - description
  - arabic title if present
  - location if present
  - ordered steps
  - tips if present
- There is **no share button** in the current implementation

### 3. Larangan Ihram View

- Route: `/#/panduan/larangan`
- Red hero banner
- Search by title
- Filter pills for `Semua`, `Pria`, and `Wanita`
- Search and filter work together
- Single-open accordion behavior
- `DendaBlock` appears only when `denda` exists

### 4. Barang Koper View

- Routes:
  - `/#/panduan/koper-besar`
  - `/#/panduan/koper-kecil`
- Same reusable component for both routes
- Hero theme changes by route
- Multiple items may stay open at the same time

---

## Current UX Decisions

- `Panduan` is part of the main bottom navigation
- `Panduan Umrah` uses a readable mobile-first accordion layout
- `Bagikan` action was removed from the ritual detail area
- `Barang Koper` behaves like an expandable checklist reference, not a strict accordion

---

## Adding New Content

### Adding a new ritual

1. Add a new ritual key inside an object in `panduanUmrah`.
2. Use the shape `{ title, subtitle, description, steps }`.
3. Optional fields such as `arabicTitle`, `tips`, and `location` are supported.
4. The parser will flatten the ritual automatically into the rendered list.

### Adding a new larangan item

1. Add an object to `laranganIhram`.
2. Use `target` exactly as `Semua`, `Pria`, or `Wanita`.
3. Add `denda` only when needed.

### Adding a new packing item

1. Add an object to `barangKoperBesar` or `barangKoperKecil`.
2. Use `{ title, description }`.

---

## Definition Of Done

- `/#/panduan` shows the four panduan categories
- `/#/panduan/umrah` shows all rituals from `panduanUmrah`
- multiple ritual keys inside one JSON object are all parsed and rendered
- `/#/panduan/larangan` supports filter and search together
- `/#/panduan/koper-besar` and `/#/panduan/koper-kecil` use the same reusable view
- optional fields do not break rendering when absent
- no raw JSON parsing happens inside view components
- `npm run lint` passes
- `npm run build` passes

---

## Constraints

1. Never fetch `panduan.json` directly in components.
2. Keep all transformation logic inside `usePanduanData.ts`.
3. Treat `denda`, `arabicTitle`, `tips`, and `location` as optional.
4. Panduan Umrah and Larangan Ihram use single-open accordion behavior.
5. Barang Koper allows multiple open items at once.
6. Keep the feature compatible with the shared `AppShell`.
