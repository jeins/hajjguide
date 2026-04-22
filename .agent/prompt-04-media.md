# PROMPT 04 - Media Feature

## Haji Guidance 2026 · Video & Buku Resource

---

## Objective

Implement the public **Media** feature as the app's resource hub for pilgrimage learning materials in two formats:

- Video
- Buku

Public-facing copy and routes now use **Media**, while some internal file and symbol names still use `manasik` for compatibility.

The feature reads from `public/data/media.json` through `useJsonCache`, and the normalization logic remains in `useManasikData.ts`.

---

## Current Naming Convention

### Public-facing names

- Feature label: `Media`
- Bottom nav route: `/#/media`
- Buku route: `/#/media/buku`
- Video route: `/#/media/video`

### Internal names retained for compatibility

- `src/features/manasik/`
- `ManasikPage.tsx`
- `useManasikData.ts`
- `manasik.types.ts`

This is intentional for now and should not be treated as a bug.

---

## Data Source

Primary file:

- `public/data/media.json`

Current parser behavior in `useManasikData.ts`:

- cache key: `media`
- source URL: `/data/media.json`
- normalizes video sub-categories
- converts YouTube URLs into embed and thumbnail URLs
- converts Google Drive share links into direct download links

---

## Supported JSON Shape

```json
[
  {
    "video": [
      {
        "rekamanManasik": [
          {
            "judul": "Rukun & Wajib Haji: Panduan Lengkap",
            "url": "https://www.youtube.com/watch?v=..."
          }
        ]
      }
    ],
    "buku": [
      {
        "judul": "Buku Tuntunan Manasik Haji Kemenhaj",
        "url": "https://drive.google.com/file/d/{ID}/view?usp=sharing"
      }
    ]
  }
]
```

### Parsing rules

- Top-level array contains one root object
- `video` is an array of sub-category objects
- each video sub-category object has one key and an array of `{ judul, url }`
- `buku` is a flat array of `{ judul, url }`
- Google Drive share URLs are converted automatically for downloads

---

## Routes

```ts
{ path: '/media', element: <ManasikPage /> }
{ path: '/media/buku', element: <ManasikPage /> }
{ path: '/media/video', element: <ManasikPage /> }
{ path: '/media/video/:subCategoryId', element: <ManasikPage /> }
```

### Compatibility routes

Legacy `/#/manasik/*` routes may remain as redirects to the new `/#/media/*` paths.

---

## View Behavior

### Media category view

- Routes: `/#/media` and `/#/media/video`
- Shows the `Video` tab by default
- Displays dynamically derived video sub-category cards
- Tapping a card navigates to `/#/media/video/:subCategoryId`

### Buku view

- Route: `/#/media/buku`
- Shows a flat list of downloadable book items
- Uses converted Google Drive download URLs

### Video detail view

- Route: `/#/media/video/:subCategoryId`
- First video is auto-selected on entry
- Player uses `youtube-nocookie.com`
- If offline, the player is replaced with a friendly offline state

---

## Current Implementation Notes

- Page titles and bottom-nav labels should say `Media`
- The homepage quick action should say `Media`
- The old `Manasik` wording should not appear in the public UI unless it is part of the actual content title
- Data-refresh and empty-state copy should also refer to `media`

---

## Adding New Content

### Adding a new video sub-category

1. Add a new object to the `video` array in `public/data/media.json`.
2. Use a camelCase sub-category key.
3. Set the value to an array of `{ judul, url }`.
4. Use a valid YouTube URL.

### Adding a new buku item

1. Add a new object to the `buku` array in `public/data/media.json`.
2. Use a Google Drive share URL in the `url` field.
3. No manual conversion is needed because the parser builds the direct download URL.

---

## Definition Of Done

- `/#/media` and `/#/media/video` render video sub-category cards
- `/#/media/buku` renders the buku list
- `/#/media/video/:subCategoryId` renders the video player and playlist
- Tab switching updates the URL between `/media/video` and `/media/buku`
- The first video is selected automatically
- Download buttons open converted Drive download URLs
- Offline video fallback is shown instead of a broken player
- Public copy consistently says `Media`
- `npm run lint` passes
- `npm run build` passes
- No `any` types are introduced

---

## Constraints

1. Do not fetch `media.json` directly inside components.
2. Keep parsing logic in `useManasikData.ts`.
3. Derive active tab state from the URL, not local component state.
4. Keep `selectedVideoIndex` local to the video view.
5. Always use `noopener,noreferrer` for external `window.open` calls.
6. Preserve compatibility redirects from old `manasik` URLs where helpful.
