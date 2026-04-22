# PROMPT 03 - Doa & Dzikir Feature

## Haji Guidance 2026 · Content Feature

---

## Objective

Implement the public **Doa & Dzikir** experience as the main prayer-reading flow in the app.

The current implementation supports:

- category browsing on `/#/doa`
- structured categories with nested sub-categories
- direct-entry categories such as `dzikirPagi` and `dzikirPetang`
- detail reading with fixed bottom navigation
- index sheet navigation for quick jumps between items

All data is loaded from `public/data/doa.json` through `useJsonCache` and normalized in `useDoaData.ts`.

---

## Current Scope

- Public route: `/#/doa`
- Homepage shortcut: `Doa & Dzikir`
- `Dzikir` content is now grouped into the main Doa flow on the homepage
- Legacy `/#/dzikir` route may still exist for compatibility, but it is no longer the primary entry point

---

## Supported JSON Shapes

`public/data/doa.json` supports two category patterns.

### 1. Structured category with sub-categories

```json
[
  {
    "umrah&Haji": [
      {
        "niat&Talbiyah": [
          {
            "bacaanNiatHaji": {
              "doaName": "Bacaan Niat Haji",
              "latin": "Labbaik Allahumma Hajjan",
              "ar": "لَبَّيْكَ اللَّهُمَّ حَجًّا",
              "terjemahan": "Aku penuhi panggilan-Mu untuk berhaji."
            }
          }
        ]
      },
      {
        "kedatangan": [
          {
            "doaMasukMasjidilHaram": {
              "doaName": "Doa Masuk Masjidil Haram",
              "latin": "...",
              "ar": "...",
              "arti": "..."
            }
          }
        ]
      }
    ]
  }
]
```

### 2. Direct-entry category without sub-category

```json
[
  {
    "dzikirPagi": [
      {
        "doaName": "Al-Fatihah",
        "latin": "Bismillahir-Rahmanir-Rahim...",
        "ar": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ...",
        "terjemahan": "Dengan menyebut nama Allah..."
      }
    ]
  }
]
```

### Parsing rules

- Top-level array contains one object per category
- A category can contain sub-category sections, direct doa items, or both
- `arti` and `terjemahan` should be treated as the same meaning field in the UI
- `referensi` remains optional
- Components must never parse raw JSON directly

---

## Routes

```ts
{ path: '/doa', element: <DoaPage /> }
{ path: '/doa/:categoryId', element: <DoaPage /> }
{ path: '/doa/:categoryId/:doaIndex', element: <DoaPage /> }
```

### Routing behavior

- No params -> `DoaCategoryView`
- `categoryId` only -> `DoaListView` for structured categories
- `categoryId + doaIndex` -> `DoaDetailView`

### Direct-entry behavior

- Categories marked as `opensDirectly` should open the first doa detail immediately from the category screen
- Back from a direct-entry detail page should return to `/#/doa`
- Back from a structured category detail page should return to `/#/doa/:categoryId`

---

## Data Layer Notes

`useDoaData.ts` is responsible for:

- formatting category labels
- recognizing structured sub-category entries
- recognizing direct doa items
- flattening items into a category-wide list
- mapping `terjemahan` into the `arti` field
- exposing selectors such as `getCategoryById`, `getDoaByIndex`, and `searchDoa`

### Important normalized fields

```ts
interface DoaItem {
  id: string
  index: number
  categoryId: string
  categoryLabel: string
  subCategoryId: string | null
  subCategoryLabel: string | null
  doaName: string
  latin: string
  ar: string
  arti?: string
  referensi?: string
}

interface DoaSubCategory {
  id: string
  label: string
  items: DoaItem[]
  totalCount: number
  isDefault?: boolean
}

interface DoaCategory {
  id: string
  label: string
  icon: string
  items: DoaItem[]
  subCategories: DoaSubCategory[]
  totalCount: number
  hasStructuredSections: boolean
  opensDirectly: boolean
}
```

---

## UI Notes

### Category view

- Main route: `/#/doa`
- Shows category cards and search
- Search runs entirely in memory
- Search result can deep-link directly to `/#/doa/:categoryId/:doaIndex`

### List view

- Used for structured categories
- Shows grouped or sectioned content in a more guided browsing flow
- Main bottom navigation should remain visible here

### Detail view

- Arabic text must use the Amiri font
- Arabic block must remain readable on mobile and use centered alignment
- Latin text remains below the Arabic block
- Meaning block renders from `arti` or `terjemahan`
- Fixed footer navigation is used here instead of the main bottom nav

---

## Current UX Decisions

- Arabic preview text in the admin flow was removed because the edit view is already readable enough
- Arabic reading size should prioritize comfort on mobile screens
- The Doa detail reader keeps the footer navigation fixed at the bottom
- The homepage no longer shows a separate `Dzikir` shortcut

---

## Adding New Content

### Adding a structured category

1. Add a new category object to `public/data/doa.json`.
2. Use one or more sub-category objects inside the category array.
3. Inside each sub-category, add doa entries keyed by doa ID.
4. Add an icon mapping in `CATEGORY_ICONS` if needed.

### Adding a direct-entry category

1. Add a category object such as `dzikirPagi` or `dzikirPetang`.
2. Put direct doa items in the array using the shape `{ doaName, latin, ar, terjemahan? }`.
3. The parser will mark the category as `opensDirectly`.
4. No view-level routing changes are needed if the data matches the parser contract.

---

## Definition Of Done

- `/#/doa` shows categories from `doa.json`
- Search can find doa by `doaName` and `latin`
- Structured categories can show nested sections cleanly
- Direct-entry categories go straight to detail view
- Detail view Arabic text is centered and readable
- Meaning block renders from `arti` or `terjemahan`
- Detail footer navigation stays fixed at the bottom
- Back navigation is correct for both structured and direct-entry categories
- `npm run lint` passes
- `npm run build` passes
- No `any` types are introduced

---

## Constraints

1. Read-only content from JSON only.
2. Do not fetch `doa.json` directly inside components.
3. Keep parsing logic in `useDoaData.ts`.
4. Treat `arti`, `terjemahan`, and `referensi` as optional fields.
5. Do not hardcode category IDs in view logic.
6. Keep font-size state in `useAppStore`, not in localStorage.
7. Preserve URL-driven navigation for shareability and back/forward behavior.
