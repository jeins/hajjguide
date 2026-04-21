# PROMPT 04 — Manasik Feature

## Haji Guidance 2026 · Video & Buku Resource

---

## 🎯 OBJECTIVE

Build the complete **Manasik** feature — a dual-resource content hub that presents Islamic pilgrimage learning materials in two formats: **Video** (YouTube embed with playlist) and **Buku** (PDF download via Google Drive).

The feature reads from `public/data/manasik.json` using `useJsonCache`. All navigation, tab switching, and video selection is handled client-side.

---

## 📋 PREREQUISITES

- Prompts 01, 02, 03 are complete
- `useJsonCache` hook works correctly
- `BottomNav` tab "Manasik" routes to `/#/manasik`
- `src/components/ui/` components (Button, Card, Badge, EmptyState, SkeletonCard) exist
- `public/data/manasik.json` exists

---

## 📦 JSON DATA STRUCTURE

```json
[
  {
    "video": [
      {
        "rekamanManasik": [
          {
            "judul": "Rukun & Wajib Haji: Panduan Lengkap",
            "url": "https://www.youtube.com/watch?v=..."
          },
          { "judul": "Memahami Makna & Hikmah Haji", "url": "https://www.youtube.com/watch?v=..." }
        ]
      },
      {
        "videoDoaHaji": [{ "judul": "Doa Niat Haji", "url": "https://www.youtube.com/watch?v=..." }]
      }
    ],
    "buku": [
      {
        "judul": "Buku Tuntunan Manasik Haji Kemenhaj",
        "url": "https://drive.google.com/file/d/{ID}/view?usp=sharing"
      },
      {
        "judul": "Buku Doa & Dzikir Kemenhaj",
        "url": "https://drive.google.com/file/d/{ID}/view?usp=sharing"
      }
    ]
  }
]
```

### Key observations:

- Top-level array with a single object containing two keys: `"video"` and `"buku"`
- `video` value = array of sub-category objects
- Each sub-category object has one key (sub-category ID) whose value = array of `{ judul, url }` items
- `buku` value = flat array of `{ judul, url }` — no sub-categories
- More sub-categories under `video` may be added later — structure must handle them dynamically
- `url` in `buku` is always a Google Drive share URL — must be auto-converted to direct download

---

## 🗂️ NEW FILES TO CREATE

```
src/
├── pages/
│   └── ManasikPage.tsx                    ← UPDATE: was placeholder, now routing shell
│
├── features/
│   └── manasik/
│       ├── index.ts                       ← Re-export
│       │
│       ├── types/
│       │   └── manasik.types.ts           ← TypeScript interfaces
│       │
│       ├── hooks/
│       │   └── useManasikData.ts          ← Parse + transform raw JSON
│       │
│       ├── views/
│       │   ├── ManasikCategoryView.tsx    ← VIEW 1: tab switcher + sub-category cards
│       │   ├── ManasikVideoView.tsx       ← VIEW 2: YouTube player + video list
│       │   └── ManasikBukuView.tsx        ← VIEW 3: book list with download buttons
│       │
│       └── components/
│           ├── ResourceTabBar.tsx         ← Pill tab switcher: Buku | Video
│           ├── VideoSubCategoryCard.tsx   ← Sub-category card (e.g. "Rekaman Manasik · 4 video")
│           ├── BookItem.tsx               ← Book row with Unduh button
│           ├── YouTubePlayer.tsx          ← iframe YouTube embed wrapper
│           └── VideoListItem.tsx          ← Playlist row (thumbnail + title + play/active indicator)
```

---

## 🗺️ ROUTING

### Update `src/App.tsx`:

```typescript
{ path: '/manasik',                      element: <ManasikPage /> },  // ManasikCategoryView
{ path: '/manasik/buku',                 element: <ManasikPage /> },  // ManasikBukuView
{ path: '/manasik/video',                element: <ManasikPage /> },  // ManasikCategoryView, Video tab active
{ path: '/manasik/video/:subCategoryId', element: <ManasikPage /> },  // ManasikVideoView
```

### `ManasikPage.tsx` routing shell logic:

```typescript
// No subCategoryId param + tab = video  → ManasikCategoryView (Video tab)
// No subCategoryId param + tab = buku   → ManasikBukuView
// subCategoryId present                 → ManasikVideoView
// Default route (/#/manasik)            → ManasikCategoryView, Video tab active
```

---

## 📐 TYPESCRIPT TYPES — `manasik.types.ts`

```typescript
export interface RawVideoItem {
  judul: string
  url: string // YouTube watch URL
}

export interface RawVideoSubCategory {
  [subCategoryId: string]: RawVideoItem[]
}

export interface RawBukuItem {
  judul: string
  url: string // Google Drive share URL
}

// Normalized types (used in components)
export interface VideoItem {
  index: number
  judul: string
  youtubeUrl: string // original watch URL
  embedUrl: string // converted embed URL
  videoId: string // extracted YouTube video ID
  thumbnailUrl: string // https://img.youtube.com/vi/{id}/mqdefault.jpg
}

export interface VideoSubCategory {
  id: string // sub-category key (e.g. "rekamanManasik")
  label: string // formatted label (e.g. "Rekaman Manasik")
  videoCount: number
  items: VideoItem[]
}

export interface BukuItem {
  index: number
  judul: string
  driveShareUrl: string // original Google Drive share URL
  downloadUrl: string // converted direct download URL
}

export interface ManasikData {
  videoSubCategories: VideoSubCategory[]
  bukuItems: BukuItem[]
}
```

---

## 🔧 `useManasikData.ts` — Data Hook

```typescript
interface UseManasikDataReturn {
  data: ManasikData | null
  isLoading: boolean
  error: string | null
  isOffline: boolean
  refresh: () => Promise<void>
}
```

### YouTube URL transformations:

```typescript
// Extract video ID from any YouTube URL format:
function extractYouTubeId(url: string): string {
  // Handles:
  // https://www.youtube.com/watch?v=Zt9n2s8Xo5c
  // https://youtu.be/Zt9n2s8Xo5c
  // https://www.youtube.com/embed/Zt9n2s8Xo5c
  const regex = /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/
  const match = url.match(regex)
  return match?.[1] ?? ''
}

// Convert to embed URL (privacy-enhanced domain):
function toEmbedUrl(videoId: string): string {
  return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`
}

// Generate thumbnail:
function toThumbnailUrl(videoId: string): string {
  return `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`
}
```

### Google Drive URL conversion:

```typescript
// Extract file ID and build direct download URL:
function toDriveDownloadUrl(shareUrl: string): string {
  // Input:  https://drive.google.com/file/d/{FILE_ID}/view?usp=sharing
  // Output: https://drive.google.com/uc?export=download&id={FILE_ID}
  const match = shareUrl.match(/\/file\/d\/([^/]+)/)
  const fileId = match?.[1] ?? ''
  return `https://drive.google.com/uc?export=download&id=${fileId}`
}
```

### Sub-category label formatter:

```typescript
function formatSubCategoryLabel(id: string): string {
  // "rekamanManasik" → "Rekaman Manasik"
  // "videoDoaHaji"   → "Video Doa Haji"
  // "tataCaraIhram"  → "Tata Cara Ihram"
  // Split camelCase, capitalize each word
}
```

---

## 🖼️ VIEW 1 — `ManasikCategoryView.tsx`

**Route:** `/#/manasik` and `/#/manasik/video`
**Reference:** `manasik_view.jpg`

### Layout:

```
┌──────────────────────────────────────────────┐
│  TopBar: "Manasik Haji"                      │
├──────────────────────────────────────────────┤
│                                              │
│  ┌──────────────────────────────────────┐   │
│  │   [  Buku  ]   [● Video  ]           │   │
│  └──────────────────────────────────────┘   │
│  (pill tab switcher)                         │
│                                              │
│  ┌─── Rekaman Manasik ──────────────────┐   │
│  │  🎬  icon          2 Video        →  │   │
│  └───────────────────────────────────────┘  │
│                                              │
│  ┌─── Video Doa Haji ───────────────────┐   │
│  │  🎬  icon          1 Video        →  │   │
│  └───────────────────────────────────────┘  │
│                                              │
└──────────────────────────────────────────────┘
```

When **Buku tab** is active, redirect/render `ManasikBukuView` inline.

### `ResourceTabBar.tsx` — Pill Tab Switcher:

```
┌─────────────────────────────────────────────────┐
│  ┌─────────────┐  ┌─────────────────────────┐  │
│  │ 📖  Buku    │  │ 🎬  Video  ← active     │  │
│  └─────────────┘  └─────────────────────────┘  │
└─────────────────────────────────────────────────┘
```

- Outer container: white background, `border-radius: var(--radius-full)`, light border
- Active tab: teal filled pill (`var(--color-primary)`), white text, smooth 200ms transition
- Inactive tab: transparent background, muted gray text
- Full width, each tab takes 50%
- Icons: `BookOpen` (Lucide) for Buku, `Video` (Lucide) for Video
- Tab switch updates URL: Buku → `/#/manasik/buku`, Video → `/#/manasik/video`

### `VideoSubCategoryCard.tsx`:

- Full-width card, white bg, `var(--shadow-card)`
- Left: teal play icon circle (same pattern as `CategoryCard` in Doa feature)
- Middle: sub-category label (bold 16px) + "{n} Video" count (muted)
- Right: `ChevronRight`
- Tap → navigate to `/#/manasik/video/:subCategoryId`

---

## 🖼️ VIEW 2 — `ManasikVideoView.tsx`

**Route:** `/#/manasik/video/:subCategoryId`
**Reference:** `manasik_video.jpg`

### Layout:

```
┌──────────────────────────────────────────────┐
│  TopBar: ←  "Rekaman Manasik"                │
├──────────────────────────────────────────────┤
│                                              │
│  ┌──────────────────────────────────────┐   │
│  │   [  Buku  ]   [● Video  ]           │   │
│  └──────────────────────────────────────┘   │
│                                              │
│  ┌──────────────────────────────────────┐   │
│  │                                      │   │
│  │   YouTube Player (16:9 ratio)        │   │
│  │   [▶ play button overlay]            │   │
│  │                                      │   │
│  └──────────────────────────────────────┘   │
│                                              │
│  ┌─ [thumbnail] Rukun & Wajib Haji  [✓] ─┐  │
│  └─────────────────────────────────────────┘  │
│  ┌─ [thumbnail] Memahami Makna Haji  [▶] ─┐  │
│  └─────────────────────────────────────────┘  │
│                                              │
└──────────────────────────────────────────────┘
```

### `YouTubePlayer.tsx`:

```typescript
interface YouTubePlayerProps {
  embedUrl: string
  title: string
}
```

- Container: `width: 100%`, `aspect-ratio: 16/9`, no horizontal margins (edge-to-edge)
- `<iframe>` with `allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"`, `allowFullScreen`
- `loading="lazy"` on the iframe
- Background: `#000` (black letterbox while loading)
- Offline state: if `isOffline`, show a placeholder card instead of iframe:
  ```
  ┌──────────────────────────────────────┐
  │  📶  Video tidak tersedia offline    │
  │  Hubungkan ke internet untuk         │
  │  menonton video ini.                 │
  └──────────────────────────────────────┘
  ```
- Use `youtube-nocookie.com` domain for privacy: `https://www.youtube-nocookie.com/embed/{id}?rel=0&modestbranding=1`

### Video auto-select on entry:

- When navigating to `/#/manasik/video/:subCategoryId`, **automatically select the first video** (index 0)
- Selected video ID stored in local state `selectedVideoIndex`
- The player shows the selected video's `embedUrl`

### `VideoListItem.tsx` — Playlist row:

- Left: thumbnail image `(80×56px)`, rounded corners, `object-fit: cover`
- Middle: `judul` text (14px, semi-bold), max 2 lines with ellipsis
- Right: active indicator OR play icon
  - **Active:** teal filled checkbox/checkmark (`CheckCircle` Lucide icon, teal)
  - **Inactive:** gray play triangle (`Play` Lucide icon, muted gray)
- Active row: white card with teal left border `(3px solid var(--color-primary))`
- Inactive row: white card, no left border
- Tap → update `selectedVideoIndex` state + scroll player into view

### Tab bar on this view:

- Same `ResourceTabBar` shown below TopBar
- Video tab is active
- Tapping Buku tab → navigate to `/#/manasik/buku`

---

## 🖼️ VIEW 3 — `ManasikBukuView.tsx`

**Route:** `/#/manasik/buku`
**Reference:** `manasik_buku.jpg`

### Layout:

```
┌──────────────────────────────────────────────┐
│  TopBar: "Manasik Haji"                      │
├──────────────────────────────────────────────┤
│                                              │
│  ┌──────────────────────────────────────┐   │
│  │  [● Buku  ]    [  Video  ]           │   │
│  └──────────────────────────────────────┘   │
│                                              │
│  ┌─ [📄 icon]  Buku Tuntunan Manasik  [Unduh ↓] ─┐
│  └────────────────────────────────────────────────┘
│  ┌─ [📄 icon]  Buku Doa & Dzikir      [Unduh ↓] ─┐
│  └────────────────────────────────────────────────┘
│                                              │
└──────────────────────────────────────────────┘
```

### `BookItem.tsx`:

```typescript
interface BookItemProps {
  item: BukuItem
}
```

- Full-width card, white bg, `var(--shadow-card)`
- Left: document icon (teal, `FileText` from Lucide) in teal-light circle (same pattern as other feature icons)
- Middle: `judul` text (16px, semi-bold)
- Right: `Unduh ↓` button — outlined pill style, teal border + teal text
- **Download behavior:**
  ```typescript
  function handleDownload(item: BukuItem) {
    window.open(item.downloadUrl, '_blank', 'noopener,noreferrer')
  }
  ```

  - Opens in **new tab/page** (`_blank`)
  - `noopener,noreferrer` for security
  - No in-app PDF viewer — let the browser/OS handle it
  - `downloadUrl` is the pre-converted `https://drive.google.com/uc?export=download&id={FILE_ID}`

### Unduh button loading state:

- On tap, button briefly shows spinner (300ms) before opening new tab
- Prevents double-tap

---

## 🔄 STATE MANAGEMENT

### Local state only (no new Zustand store):

```typescript
// ManasikVideoView.tsx:
const [selectedVideoIndex, setSelectedVideoIndex] = useState(0)

// ManasikCategoryView.tsx:
// No local state needed — tab is derived from URL
```

### URL-driven tab state:

Active tab is always derived from the current URL — never from component state:

```typescript
// Derive active tab from pathname:
const activeTab: 'video' | 'buku' = location.pathname.includes('/buku') ? 'buku' : 'video'
```

---

## 🎨 DESIGN SPECS (specific to this feature)

### YouTube player container:

```css
.youtube-player-container {
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #000;
  overflow: hidden;
  /* No border-radius — edge-to-edge like reference */
}

.youtube-player-container iframe {
  width: 100%;
  height: 100%;
  border: none;
  display: block;
}
```

### Video list item:

```css
.video-list-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  background: var(--color-surface);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-card);
  cursor: pointer;
  transition: transform 0.15s ease;
}

.video-list-item--active {
  border-left: 3px solid var(--color-primary);
}

.video-thumbnail {
  width: 80px;
  height: 56px;
  border-radius: var(--radius-sm);
  object-fit: cover;
  flex-shrink: 0;
  background: var(--color-border); /* placeholder while loading */
}
```

### Unduh button:

```css
.btn-unduh {
  padding: 6px 14px;
  border: 1.5px solid var(--color-primary);
  border-radius: var(--radius-full);
  color: var(--color-primary);
  font-size: 13px;
  font-weight: 600;
  background: transparent;
  white-space: nowrap;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 4px;
}

.btn-unduh:active {
  background: var(--color-primary-light);
}
```

---

## 📄 DOCS.md — Update

Add to Section 7 (How to Add a New Feature):

```markdown
### Adding a new Manasik video sub-category:

1. Add a new object to the `video` array in `public/data/manasik.json`
2. Key = camelCase sub-category ID, value = array of `{ judul, url }` items
3. URL must be a valid YouTube watch URL
4. No code changes needed — the sub-category card appears automatically

### Adding a new Manasik buku:

1. Add a new object to the `buku` array in `public/data/manasik.json`
2. `url` must be a Google Drive share URL (format: /file/d/{ID}/view?usp=sharing)
3. The app auto-converts to direct download URL — no manual conversion needed
```

---

## ✅ DEFINITION OF DONE

### View 1 — Category View:

- [ ] `/#/manasik` and `/#/manasik/video` renders video sub-category cards
- [ ] Each card shows sub-category label + video count
- [ ] Tapping card navigates to `/#/manasik/video/:subCategoryId`
- [ ] Tab bar shown, Video tab active by default
- [ ] Tapping Buku tab switches to `/#/manasik/buku`
- [ ] Sub-categories derived dynamically from JSON (no hardcoding)

### View 2 — Video View:

- [ ] `/#/manasik/video/:subCategoryId` renders YouTube player + video list
- [ ] First video auto-selected and loaded in player on entry
- [ ] Player uses `youtube-nocookie.com` embed URL
- [ ] Player is 16:9 aspect ratio, edge-to-edge width
- [ ] Video list shows thumbnail, title, active/inactive indicator
- [ ] Tapping list item updates player to that video
- [ ] Active video has teal left border + checkmark icon
- [ ] Inactive videos have gray play icon
- [ ] Thumbnails loaded from `img.youtube.com/vi/{id}/mqdefault.jpg`
- [ ] Offline: player replaced with friendly offline notice
- [ ] Tab bar shown, Video tab active, Buku tap → `/#/manasik/buku`
- [ ] Back button → `/#/manasik/video`

### View 3 — Buku View:

- [ ] `/#/manasik/buku` renders flat book list
- [ ] Each item shows document icon, judul, Unduh button
- [ ] Unduh opens Google Drive download URL in new tab
- [ ] Drive share URL auto-converted to download URL (no change to JSON needed)
- [ ] Button shows brief spinner before opening new tab
- [ ] `noopener,noreferrer` applied to all external opens
- [ ] Tab bar shown, Buku tab active, Video tap → `/#/manasik/video`
- [ ] Back button → `/#/manasik`

### General:

- [ ] `useManasikData` handles all JSON parsing — no raw parsing in components
- [ ] `extractYouTubeId` handles all YouTube URL formats
- [ ] `toDriveDownloadUrl` correctly extracts Drive file ID
- [ ] Loading skeleton shown while JSON is fetched
- [ ] Offline empty state (non-video views) shown if not cached
- [ ] `npm run lint` zero errors
- [ ] `npm run build` succeeds
- [ ] Zero `any` TypeScript types

---

## ⚠️ IMPORTANT CONSTRAINTS

1. **Use `useJsonCache`** — never fetch `manasik.json` directly in components
2. **Parse in hook** — `useManasikData` handles all transformation; components receive typed data only
3. **Tab state from URL** — active tab always derived from URL path, never from component state
4. **No in-app PDF viewer** — Unduh always opens in new tab via `window.open`
5. **Auto-convert URLs** — Drive share URLs converted in `useManasikData`, not in components
6. **Video selection is local state** — `selectedVideoIndex` lives in `ManasikVideoView`, not Zustand
7. **Edge-to-edge player** — YouTube player has no horizontal margin/padding (full bleed)
8. **Offline video graceful fallback** — never show a broken iframe; always show offline notice
9. **Sub-categories are dynamic** — never hardcode sub-category IDs; always derive from parsed data
10. **`noopener,noreferrer`** — mandatory on all `window.open` calls (security)
