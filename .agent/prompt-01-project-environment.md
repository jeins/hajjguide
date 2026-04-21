# PROMPT 01 — Project Environment Setup

## Haji Guidance 2026 · Mobile-First SPA

---

## 🎯 OBJECTIVE

You are a **Senior Fullstack Developer**. Your task is to scaffold a production-ready **React + TypeScript** Single Page Application (SPA) called **"Haji Guidance 2026"** — a mobile-first PWA-ready web app that helps Hajj pilgrims with du'as, dhikr, ziyarah locations, and rituals guidance.

This prompt covers **ONLY the project environment setup**. Do not build any features yet. Focus on a rock-solid foundation that every subsequent feature will build upon.

---

## 📐 TECH STACK (REQUIRED — no substitutions)

| Layer         | Technology                             | Version                               |
| ------------- | -------------------------------------- | ------------------------------------- |
| UI Framework  | **React**                              | ^19                                   |
| Language      | **TypeScript**                         | ^5.x (strict mode)                    |
| Build Tool    | **Vite**                               | ^6.x                                  |
| Styling       | **Tailwind CSS v4**                    | ^4.x                                  |
| Routing       | **React Router v7**                    | ^7.x (Hash-based: `createHashRouter`) |
| State / Cache | **Zustand**                            | ^5.x                                  |
| Icons         | **Lucide React**                       | latest                                |
| Font (Arabic) | **Amiri** via Google Fonts             | —                                     |
| Font (UI)     | **Plus Jakarta Sans** via Google Fonts | —                                     |
| Linting       | ESLint + TypeScript ESLint             | latest                                |
| Formatting    | Prettier                               | latest                                |

> **Why Hash Router?** This is a static SPA deployed without a server; hash-based routing (`/#/`) works on any CDN/static host without 404 issues.

---

## 🗂️ PROJECT STRUCTURE (REQUIRED — create this exact structure)

```
haji-guidance-2026/
├── public/
│   ├── favicon.ico
│   └── data/                        ← All JSON data files live here
│       ├── doa.json                 ← Placeholder (empty array for now)
│       ├── dzikir.json              ← Placeholder (empty array for now)
│       ├── ziyarah.json             ← Placeholder (empty array for now)
│       ├── manasik.json             ← Placeholder (empty array for now)
│       └── jadwal-sholat.json       ← Used on Beranda (homepage prayer times widget)
├── src/
│   ├── main.tsx                     ← App entry point
│   ├── App.tsx                      ← Root component + router setup
│   ├── vite-env.d.ts
│   │
│   ├── assets/
│   │   └── (static images/svgs)
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppShell.tsx         ← Main layout wrapper (header + content + bottom nav)
│   │   │   ├── BottomNav.tsx        ← Mobile bottom navigation bar (4 tabs)
│   │   │   ├── TopBar.tsx           ← Page-level top bar (title + optional back button)
│   │   │   └── index.ts
│   │   └── ui/
│   │       ├── Badge.tsx
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       ├── EmptyState.tsx
│   │       ├── LoadingSpinner.tsx
│   │       ├── SkeletonCard.tsx
│   │       └── index.ts
│   │
│   ├── hooks/
│   │   ├── useJsonCache.ts          ← Core hook: fetch JSON + cache in Zustand
│   │   └── useScrollReset.ts        ← Reset scroll to top on route change
│   │
│   ├── pages/
│   │   ├── HomePage.tsx             ← Dashboard: prayer time, quick actions
│   │   ├── DoaPage.tsx              ← Placeholder
│   │   ├── DzikirPage.tsx           ← Placeholder
│   │   ├── ZiyarahPage.tsx          ← Placeholder
│   │   ├── ManasikPage.tsx          ← Placeholder
│   │   └── NotFoundPage.tsx         ← 404 fallback
│   │
│   ├── store/
│   │   ├── useCacheStore.ts         ← Zustand store: global JSON data cache
│   │   └── useAppStore.ts           ← Zustand store: UI state (active tab, theme, etc.)
│   │
│   ├── types/
│   │   ├── index.ts                 ← Re-export all types
│   │   ├── doa.types.ts
│   │   ├── dzikir.types.ts
│   │   ├── ziyarah.types.ts
│   │   └── manasik.types.ts
│   │
│   ├── utils/
│   │   ├── cn.ts                    ← className utility (clsx + tailwind-merge)
│   │   └── formatArabic.ts          ← Utility: Arabic text direction helper
│   │
│   └── styles/
│       ├── globals.css              ← Tailwind base + CSS custom properties
│       └── arabic.css               ← Arabic typography rules
│
├── .eslintrc.cjs
├── .prettierrc
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── tailwind.config.ts               ← (if needed for v4 compat)
├── index.html
├── package.json
└── DOCS.md                          ← 📄 Project documentation (auto-generated)
```

---

## 🎨 DESIGN SYSTEM — NUSUK-INSPIRED

The visual design MUST replicate the aesthetic of the **Nusuk** app:

- **Primary color:** Deep teal/green `#01696f` (Islamic green, matching Nusuk's palette)
- **Background:** Soft off-white `#f7f6f2` (light mode), dark `#171614` (dark mode)
- **Accent:** Gold `#d19900` for highlights, badges, counters
- **Cards:** White `#ffffff` with `box-shadow: 0 2px 8px rgba(0,0,0,0.06)`, border-radius `16px`
- **Bottom Nav:** White background, active tab in teal, inactive in muted gray
- **Arabic text:** `font-family: 'Amiri', serif`, `direction: rtl`, `line-height: 2.2`
- **UI text:** `font-family: 'Plus Jakarta Sans', sans-serif`

### CSS Custom Properties (add to `globals.css`):

```css
@import 'tailwindcss';

:root {
  /* Brand */
  --color-primary: #01696f;
  --color-primary-hover: #0c4e54;
  --color-primary-light: #e8f4f5;
  --color-gold: #d19900;
  --color-gold-light: #fdf6dc;

  /* Surfaces */
  --color-bg: #f2f2f7;
  --color-surface: #ffffff;
  --color-surface-2: #f7f6f2;
  --color-border: rgba(0, 0, 0, 0.08);
  --color-divider: rgba(0, 0, 0, 0.06);

  /* Text */
  --color-text: #1c1c1e;
  --color-text-muted: #6c6c70;
  --color-text-faint: #aeaeb2;
  --color-text-inverse: #ffffff;

  /* Semantic */
  --color-success: #34c759;
  --color-error: #ff3b30;
  --color-warning: #ff9500;

  /* Spacing */
  --bottom-nav-height: 72px;
  --top-bar-height: 56px;
  --safe-area-bottom: env(safe-area-inset-bottom, 0px);

  /* Radius */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --radius-full: 9999px;

  /* Shadows */
  --shadow-card: 0 2px 8px rgba(0, 0, 0, 0.06), 0 0 1px rgba(0, 0, 0, 0.04);
  --shadow-nav: 0 -1px 0 rgba(0, 0, 0, 0.08), 0 -4px 16px rgba(0, 0, 0, 0.04);
  --shadow-modal: 0 8px 40px rgba(0, 0, 0, 0.16);
}

[data-theme='dark'] {
  --color-bg: #1c1c1e;
  --color-surface: #2c2c2e;
  --color-surface-2: #3a3a3c;
  --color-border: rgba(255, 255, 255, 0.1);
  --color-divider: rgba(255, 255, 255, 0.06);
  --color-text: #f2f2f7;
  --color-text-muted: #aeaeb2;
  --color-text-faint: #636366;
  --color-primary: #4fa8ad;
  --color-primary-light: #1a3538;
}
```

---

## 📦 DATA CACHING ARCHITECTURE (CRITICAL)

This is the **core architectural requirement**. All JSON data must be loaded once and cached in Zustand — never re-fetched unless the user explicitly refreshes.

### `useJsonCache.ts` — Required Implementation Pattern:

```typescript
// The hook signature MUST follow this pattern:
function useJsonCache<T>(
  key: string, // cache key (e.g., "doa", "dzikir")
  url: string, // path to JSON file (e.g., "/data/doa.json")
  options?: {
    forceRefresh?: boolean
  }
): {
  data: T | null
  isLoading: boolean
  error: string | null
  refresh: () => void
}
```

### `useCacheStore.ts` — Required Zustand Store Structure:

```typescript
interface CacheEntry<T = unknown> {
  data: T
  fetchedAt: number // Date.now() timestamp
  isStale: boolean // true if user manually invalidated
}

interface CacheStore {
  cache: Record<string, CacheEntry>
  setCache: (key: string, data: unknown) => void
  invalidate: (key: string) => void
  invalidateAll: () => void
  isCached: (key: string) => boolean
}
```

**Rules:**

1. On first load → fetch JSON → store in Zustand cache → render
2. On subsequent visits to same page → read from Zustand (no fetch)
3. On manual refresh button click → call `invalidate(key)` → re-fetch
4. Cache persists **in memory only** (no localStorage — to avoid stale Islamic content)

---

## 📱 LAYOUT ARCHITECTURE

### `AppShell.tsx` — Required Structure:

```
┌─────────────────────────────┐  ← 100dvh
│         TopBar              │  ← fixed, 56px
│  (title + optional actions) │
├─────────────────────────────┤
│                             │
│      Page Content           │  ← flex-1, overflow-y-auto
│  (scrollable area)          │  ← padding-bottom: 72px (nav height)
│                             │
├─────────────────────────────┤
│        BottomNav            │  ← fixed bottom, 72px + safe area
│  (4 tabs, icon + label)     │
└─────────────────────────────┘
```

### `BottomNav.tsx` — 4 Tabs (REQUIRED):

| Tab | Icon (Lucide) | Label        | Route        |
| --- | ------------- | ------------ | ------------ |
| 1   | `Home`        | Beranda      | `/#/`        |
| 2   | `BookOpen`    | Doa & Dzikir | `/#/doa`     |
| 3   | `MapPin`      | Ziyarah      | `/#/ziyarah` |
| 4   | `List`        | Manasik      | `/#/manasik` |

Active tab: teal icon + teal label + subtle teal dot indicator below icon. Inactive: gray icon + gray label. Smooth 200ms transition.

---

## 🔧 CONFIGURATION FILES

### `vite.config.ts`:

- Base: `./`
- Alias: `@` → `./src`
- Enable: `react()` plugin

### `tsconfig.json`:

- `strict: true`
- `baseUrl: "."`
- `paths: { "@/*": ["src/*"] }`
- `target: "ES2020"`

### `.prettierrc`:

```json
{
  "semi": false,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100,
  "plugins": ["prettier-plugin-tailwindcss"]
}
```

---

## 🖥️ HOMEPAGE (MINIMAL PLACEHOLDER — just enough to validate the shell)

`HomePage.tsx` must render:

1. **Greeting card** — "Selamat Datang, Jamaah 🕌" with soft teal gradient background
2. **Prayer time chip** — Static placeholder: "Asr · 15:30" with a clock icon
3. **Quick action grid** — 2×2 grid of 4 cards: Doa, Dzikir, Ziyarah, Manasik — each navigates to its route on tap
4. **Data status banner** — Small banner showing cache status: "Data belum dimuat — tap Refresh" with a `RefreshCw` icon button that calls `invalidateAll()` then re-fetches

---

## 🧪 UI COMPONENT SPECS

### `Button.tsx`:

```typescript
type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}
```

### `Card.tsx`:

```typescript
interface CardProps {
  className?: string
  onClick?: () => void
  pressable?: boolean // adds tap highlight / scale effect
  children: React.ReactNode
}
```

### `SkeletonCard.tsx`:

- Shimmer animation using CSS `@keyframes`
- Available sizes: `sm`, `md`, `lg`
- Use `--color-surface-2` and `--color-border` for shimmer colors

### `EmptyState.tsx`:

```typescript
interface EmptyStateProps {
  icon?: React.ReactNode
  title: string
  description?: string
  action?: {
    label: string
    onClick: () => void
  }
}
```

---

## 📄 REQUIRED DOCUMENTATION — `DOCS.md`

After completing the scaffold, **automatically generate `DOCS.md`** at the project root with the following sections:

```markdown
# Haji Guidance 2026 — Project Documentation

## 1. Project Overview

## 2. Tech Stack & Versions

## 3. Folder Structure (annotated tree)

## 4. Data Caching Architecture

- How useJsonCache works
- How useCacheStore works
- Cache lifecycle diagram (ASCII)

## 5. Design System

- Color tokens (table)
- Typography rules
- Component inventory

## 6. Routing Map (table: route → page → component)

## 7. How to Add a New Feature

- Step-by-step checklist

### Adding a new Doa category

1. Add a new category object to `public/data/doa.json`
2. Follow the existing structure: `{ "categoryId": [{ "doaId": { doaName, latin, ar } }] }`
3. Add the category icon to `CATEGORY_ICONS` in `src/features/doa/hooks/useDoaData.ts`
4. No additional view code is needed — the category will appear automatically on `/#/doa`

### Adding a new Manasik video sub-category

1. Add a new object to the `video` array in `public/data/manasik.json`
2. Use a camelCase key for the sub-category ID and an array of `{ judul, url }` items as the value
3. Each `url` should be a valid YouTube watch URL
4. No additional code changes are needed — the sub-category card will appear automatically

### Adding a new Manasik buku

1. Add a new object to the `buku` array in `public/data/manasik.json`
2. `url` should be a Google Drive share URL in the `/file/d/{ID}/view` format
3. The app converts that share URL into a direct download URL automatically

## 8. Development Commands

- npm run dev
- npm run build
- npm run lint
- npm run format

## 9. Known Limitations & Future Improvements
```

---

## ✅ DEFINITION OF DONE (for this prompt)

Before considering this prompt complete, verify ALL of the following:

- [ ] `npm run dev` starts without errors
- [ ] `npm run build` produces a valid dist folder
- [ ] `npm run lint` returns zero errors
- [ ] App renders correctly at **375px width** (mobile-first)
- [ ] Bottom navigation works and all 5 routes render their placeholder pages
- [ ] `AppShell` scroll behavior is correct: only the content area scrolls, TopBar and BottomNav are always visible
- [ ] `useJsonCache` hook is implemented with the required signature
- [ ] `useCacheStore` Zustand store is implemented with the required interface
- [ ] All 5 JSON placeholder files exist in `public/data/`
- [ ] Dark mode CSS variables are defined (toggle not required yet — just variables)
- [ ] `DOCS.md` is generated and complete
- [ ] TypeScript strict mode — zero `any` types (use `unknown` if needed)
- [ ] All components have proper TypeScript interfaces — no implicit props
- [ ] Arabic CSS rules are in place in `arabic.css`

---

## ⚠️ IMPORTANT CONSTRAINTS

1. **NO feature logic in this prompt** — placeholder pages only (a `<h1>` title is fine)
2. **NO external API calls** — all data comes from local JSON files only
3. **NO localStorage / sessionStorage** — cache is in-memory Zustand only
4. **DO NOT use `any` type** — TypeScript strict mode must be respected throughout
5. **Mobile-first** — design at 375px, every spacing and font decision starts mobile
6. **Nusuk aesthetic** — refer to the design tokens above; the app must feel like a native iOS/Android app rendered in a browser

---

## 10. PWA Architecture

- **Tool:** `vite-plugin-pwa` with Workbox `generateSW`
- **registerType:** `prompt` — prevents surprise service worker cache eviction
- **App shell:** JS, CSS, HTML, fonts, and icons are cached for installable offline use
- **JSON data:** `/data/*.json` uses runtime `CacheFirst` for strict offline-first behavior
- **Install flow:** `beforeinstallprompt` is handled through `usePwaInstall`
- **Standalone mode:** manifest uses `display: standalone` for native-like launch without browser chrome

### Why CacheFirst (not StaleWhileRevalidate)?

Content changes only when editors explicitly publish new JSON through the admin workflow.
`CacheFirst` protects offline reliability by always serving the stored copy first.
Fresh data is only requested when the user taps refresh, which clears the relevant service worker
cache entry and then performs a real network fetch.

## 11. Offline Data Strategy

| Cache | Contents | Strategy |
| --- | --- | --- |
| app-shell cache | JS, CSS, HTML, manifest assets | Precache |
| json-data-cache | `/data/*.json` | CacheFirst |
| font-cache | Google Fonts CSS and font files | CacheFirst |
| image-cache | Images, icons, static graphics | CacheFirst |

### Manual refresh flow

1. `bustSwCache(url)` deletes the entry from `json-data-cache`
2. `fetch(url, { cache: 'no-store' })` forces a real network request
3. If online, Workbox stores the fresh response and the UI updates
4. If offline, the app shows a friendly notice instead of a raw fetch error

### Edge cases

- **Refresh while offline:** the old service worker entry is removed, so the app shows `Tidak ada koneksi. Coba lagi saat online.`
- **Never cached + offline:** the app shows `Buka koneksi internet untuk memuat data ini pertama kali.`
- **Admin reads:** admin JSON loading bypasses the offline service worker route so editors see the latest file contents while working online

## 12. Testing PWA

- **Install:** Chrome or Edge → DevTools → Application → Manifest
- **Offline:** DevTools → Network → Offline → reload the app
- **Cache inspection:** DevTools → Application → Cache Storage → `json-data-cache`
- **Service worker status:** DevTools → Application → Service Workers
- **Development tip:** enable `Bypass for network` in DevTools when debugging cache behavior
- **Asset note:** placeholder icons in `public/icons/` and `public/apple-touch-icon.png` must be replaced with final production artwork before release
