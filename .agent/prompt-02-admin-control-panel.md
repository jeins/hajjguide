# PROMPT 02 — Admin Control Panel

## Haji Guidance 2026 · JSON Content Manager

---

## 🎯 OBJECTIVE

Integrate a **password-protected Admin Control Panel** into the existing Haji Guidance 2026 SPA. The admin panel allows content editors to **browse, select, edit, and save** any JSON file found inside the `public/data/` folder — dynamically, without hardcoding file names.

The existing MVP component `json_editor_webapp.jsx` must be **refactored and integrated** as the core editor engine. Do not rewrite from scratch — adapt and TypeScript-ify it.

---

## 📋 PREREQUISITES

- Prompt 01 (Project Environment) is complete and `npm run dev` works
- The following files exist:
  - `src/App.tsx` (router setup)
  - `src/components/ui/` (Button, Card, Badge, etc.)
  - `src/styles/globals.css` (design tokens)
  - `public/data/*.json` (all JSON data files)
- The MVP file `json_editor_webapp.jsx` is available as reference

---

## 🗂️ NEW FILES TO CREATE

```
src/
├── pages/
│   ├── AdminLoginPage.tsx             ← Password gate page
│   └── AdminPage.tsx                  ← Main admin shell
│
├── features/
│   └── admin/
│       ├── components/
│       │   ├── AdminShell.tsx         ← Admin layout (sidebar + content)
│       │   ├── AdminSidebar.tsx       ← Dynamic file list sidebar
│       │   ├── JsonEditor/
│       │   │   ├── index.tsx          ← Re-export
│       │   │   ├── JsonEditor.tsx     ← Root editor (adapted from MVP)
│       │   │   ├── NodeRenderer.tsx   ← Recursive node tree renderer
│       │   │   ├── PrimitiveEditor.tsx ← Leaf value editor
│       │   │   ├── TypeBadge.tsx      ← Type indicator badge
│       │   │   └── editorUtils.ts     ← Pure utility functions (from MVP)
│       │   └── UnsavedWarningDialog.tsx ← Warn before switching file
│       │
│       ├── hooks/
│       │   ├── useAdminAuth.ts        ← Auth state + login/logout logic
│       │   ├── useDataFiles.ts        ← Discover & load JSON files dynamically
│       │   └── useJsonEditor.ts       ← Editor state management
│       │
│       ├── store/
│       │   └── useAdminStore.ts       ← Zustand: auth + active file key
│       │
│       └── types/
│           └── admin.types.ts         ← All admin TypeScript types
│
├── .env                               ← VITE_ADMIN_PASSWORD=your_password_here
└── .env.example                       ← VITE_ADMIN_PASSWORD=your_secure_password_here
```

---

## 🔐 AUTHENTICATION

### Strategy: Static Password via `.env`

```bash
# .env  ← DO NOT commit to git
VITE_ADMIN_PASSWORD=hajiguidance2026

# .env.example  ← commit this
VITE_ADMIN_PASSWORD=your_secure_password_here
```

> Add `.env` to `.gitignore` immediately.

### `useAdminAuth.ts`:

```typescript
interface AdminAuthState {
  isAuthenticated: boolean
  loginError: string | null
  login: (password: string) => boolean
  logout: () => void
}
```

**Rules:**

1. Compare against `import.meta.env.VITE_ADMIN_PASSWORD`
2. Success → `isAuthenticated: true` in Zustand
3. Failure → `loginError: 'Password salah. Coba lagi.'`
4. Auth is **in-memory only** — page refresh = logout (intentional)
5. **5-second lockout** after 3 consecutive failed attempts

### `AdminLoginPage.tsx` — UI:

```
┌──────────────────────────────────┐
│      🕌  (Kaaba SVG icon)        │
│   Haji Guidance 2026             │
│   Admin Control Panel            │
│                                  │
│  ┌────────────────────────────┐  │
│  │  🔒  Password          👁  │  │
│  └────────────────────────────┘  │
│                                  │
│  [        Masuk         ]        │
│                                  │
│  ⚠️  error message (if any)      │
└──────────────────────────────────┘
```

- Centered card, max-width 380px
- Password show/hide toggle (Eye / EyeOff icon)
- Submit on Enter key
- Error: shake animation + red text
- Lockout: `"Terlalu banyak percobaan. Coba lagi dalam Xs..."`
- On success → navigate to `/#/admin`

---

## 🗺️ ROUTING

### Update `src/App.tsx`:

```typescript
{
  path: '/admin/login',
  element: <AdminLoginPage />
},
{
  path: '/admin',
  element: <ProtectedAdminRoute />,
  children: [
    { index: true, element: <AdminPage /> }
  ]
}
```

### `ProtectedAdminRoute.tsx`:

- Not authenticated → redirect to `/#/admin/login`
- Authenticated → render `<Outlet />`
- **Does NOT render** `BottomNav` or `TopBar` from the main app

### ⚠️ Admin Must NOT Be Visible From Main App UI:

- **No link, button, or menu item** in the main app points to `/admin`
- Admin is accessed **only by directly visiting** `/#/admin` in the browser
- Do not add any admin entry point to `BottomNav`, `TopBar`, `HomePage`, or any other main app component
- This is intentional — admin is a hidden management interface

---

## 📂 DYNAMIC FILE DISCOVERY — `useDataFiles.ts` ⭐ CORE FEATURE

The admin sidebar must **dynamically discover** all `.json` files in `public/data/` at runtime — never hardcoded.

### Strategy: Vite `import.meta.glob` + Runtime Fetch

```typescript
// Step 1: Use glob to get a manifest of all available JSON file paths
const JSON_FILE_MANIFEST = import.meta.glob('/public/data/*.json', {
  eager: false,
  query: '?url',
  import: 'default',
})

// Step 2: Extract metadata from paths
// "/public/data/doa.json" → { key: "doa", filename: "doa.json", path: "/data/doa.json" }
```

### `useDataFiles.ts` — Hook Spec:

```typescript
interface DataFile {
  key: string // "doa"
  filename: string // "doa.json"
  path: string // "/data/doa.json" (public URL)
  itemCount: number | null // null until loaded
}

interface UseDataFilesReturn {
  files: DataFile[]
  activeFile: DataFile | null
  activeData: unknown // current parsed JSON in editor
  isLoading: boolean
  error: string | null
  isDirty: boolean // true when editor has unsaved changes
  selectFile: (key: string) => Promise<void>
  loadFile: (key: string) => Promise<void> // explicit Load button action
  saveFile: (key: string, data: unknown) => Promise<void> // explicit Save button action
  updateActiveData: (newData: unknown) => void
}
```

### File Load Flow (triggered by Load button — NOT automatic):

```
User clicks [Load] button
  │
  ├── Always fetch fresh from disk: fetch('/data/doa.json', { cache: 'no-store' })
  ├── Parse JSON
  ├── Set activeData (editor state)
  ├── Set isDirty = false
  └── Update itemCount in file list
```

> **No caching for admin.** Every Load always fetches fresh from disk with `cache: 'no-store'`.
> Admin reads must never use `useCacheStore` — keep admin completely independent of the main app cache.

---

## 🖥️ ADMIN PANEL LAYOUT

```
┌──────────────────────────────────────────────────────────────┐
│ HEADER: 🕌 Haji Guidance · Admin         [← Kembali ke App] │
│                                              [Logout]        │
├────────────────────┬─────────────────────────────────────────┤
│                    │                                         │
│  SIDEBAR (260px)   │  EDITOR AREA (flex-1, scrollable)       │
│                    │                                         │
│  📂 Data Files     │  📄 doa.json · 24 items                │
│  ──────────────    │  ─────────────────────────────────────  │
│  ● doa.json        │                                         │
│    24 items        │  [Load]                      [💾 Save]  │
│  ○ dzikir.json     │                                         │
│  ○ ziyarah.json    │  ┌─ JSON Tree Editor ────────────────┐  │
│  ○ manasik.json    │  │                                   │  │
│  ○ custom.json     │  │  ▼ [0]  {object}                  │  │
│  ○ ...             │  │    key: value                     │  │
│                    │  │    arabic: "اللهم..."  (RTL)      │  │
│                    │  └───────────────────────────────────┘  │
└────────────────────┴─────────────────────────────────────────┘
```

### Mobile fallback (≤768px):

- Sidebar → horizontal scrollable tab strip at top
- Editor takes full width below

---

## 🔘 ACTION BUTTONS — Simplified

The admin panel has **only two primary actions**. No upload, no download, no copy-to-clipboard.

### `[Load]` Button:

- Located in the editor header area
- Fetches the selected file fresh from disk (`cache: 'no-store'`)
- **If `isDirty = true`** → show `UnsavedWarningDialog` before loading (see below)
- After load: `isDirty = false`, editor renders fresh data
- Shows loading spinner while fetching
- On error: inline error message `"Gagal memuat file. Coba lagi."`

### `[💾 Save]` Button:

- Located in the editor header area, right-aligned
- Saves the current editor state **back to the file on disk**
- Uses the **File System Access API** (`window.showSaveFilePicker`) with fallback:

```typescript
async function saveFile(filename: string, data: unknown): Promise<void> {
  const jsonString = JSON.stringify(data, null, 2)
  const blob = new Blob([jsonString], { type: 'application/json' })

  // Try File System Access API first (Chrome/Edge)
  if ('showSaveFilePicker' in window) {
    try {
      const fileHandle = await window.showSaveFilePicker({
        suggestedName: filename,
        types: [{ description: 'JSON File', accept: { 'application/json': ['.json'] } }],
      })
      const writable = await fileHandle.createWritable()
      await writable.write(blob)
      await writable.close()
      // Show success toast: "✓ doa.json berhasil disimpan"
      return
    } catch (err) {
      if ((err as Error).name === 'AbortError') return // user cancelled
      // Fall through to download fallback
    }
  }

  // Fallback: trigger download to public/data/ with instructions
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)

  // Show fallback notice toast:
  // "File diunduh. Letakkan ke public/data/ lalu klik Load untuk memperbarui."
}
```

> **Why File System Access API?** On supported browsers (Chrome/Edge), this allows true in-place file saving — user picks where to save, and if they point to `public/data/`, the file is updated directly. On unsupported browsers (Firefox/Safari), it gracefully falls back to a download.

- Button label: `"Menyimpan..."` with spinner while saving
- On success toast: `"✓ {filename} berhasil disimpan"`
- `isDirty` resets to `false` after successful save
- Button is **disabled** when `isDirty = false` (nothing to save)
- Button is **disabled** when no file is loaded

---

## ⚠️ UNSAVED CHANGES WARNING — `UnsavedWarningDialog.tsx`

Triggered when:

1. User clicks `[Load]` while `isDirty = true`
2. User clicks a different file in the sidebar while `isDirty = true`
3. User clicks `[Logout]` while `isDirty = true`
4. User clicks `[Kembali ke App]` while `isDirty = true`

### Dialog UI:

```
┌──────────────────────────────────────────┐
│  ⚠️  Perubahan Belum Disimpan            │
│                                          │
│  File "doa.json" memiliki perubahan      │
│  yang belum disimpan. Lanjutkan tanpa    │
│  menyimpan?                              │
│                                          │
│  [Batal]              [Lanjut Tanpa Save]│
└──────────────────────────────────────────┘
```

- `[Batal]` → dismiss dialog, stay on current file
- `[Lanjut Tanpa Save]` → discard changes, proceed with action
- Triggered by ALL four scenarios listed above
- Must be a proper modal overlay (not browser `confirm()`)

### `isDirty` Indicators:

- Orange dot `●` next to filename in sidebar
- Editor header subtitle: `"● Perubahan belum disimpan"` in orange
- Save button highlighted (primary teal style) when dirty

---

## ⚙️ JSON EDITOR INTEGRATION

### Migrate from `json_editor_webapp.jsx` → `editorUtils.ts`:

```typescript
export function deepClone<T>(value: T): T
export function isObject(value: unknown): value is Record<string, unknown>
export function getType(
  value: unknown
): 'object' | 'array' | 'string' | 'number' | 'boolean' | 'null'
export function createDefaultValue(type: string): unknown
export function pathToString(path: (string | number)[]): string
export function getValueAtPath(root: unknown, path: (string | number)[]): unknown
export function setValueAtPath(root: unknown, path: (string | number)[], newValue: unknown): unknown
export function deleteAtPath(root: unknown, path: (string | number)[]): unknown
export function renameKeyAtPath(root: unknown, path: (string | number)[], newKey: string): unknown
export function reorderInParent(
  root: unknown,
  parentPath: (string | number)[],
  fromIndex: number,
  toIndex: number
): unknown
export function collectCollapsiblePaths(value: unknown): Record<string, boolean>
export function isArabicText(text: unknown): boolean
export function isArabicField(label: unknown, path?: (string | number)[]): boolean
```

### `NodeRenderer.tsx` — Supports:

- Collapse/expand toggle for objects and arrays
- Type badge per node
- Arabic auto-detect → `dir="rtl"` + Amiri font
- Add child button for objects/arrays
- Delete button with inline confirmation: `"Hapus?" [Ya] [Tidak]`
- Key rename via double-click → inline `<input>`
- Array reorder via ↑ ↓ arrow buttons

### `PrimitiveEditor.tsx`:

| Type                  | Input                                      |
| --------------------- | ------------------------------------------ |
| `string` (< 80 chars) | `<input type="text">`                      |
| `string` (≥ 80 chars) | `<textarea rows={3}>`                      |
| `string` (Arabic)     | `<textarea dir="rtl" font-family="Amiri">` |
| `number`              | `<input type="number">`                    |
| `boolean`             | Toggle switch                              |
| `null`                | Read-only badge: `"null"`                  |

---

## 🎨 ADMIN DESIGN SYSTEM

```css
/* globals.css — admin-specific additions */
.admin-sidebar {
  background: var(--color-surface-2);
  border-right: 1px solid var(--color-border);
  width: 260px;
  min-height: calc(100dvh - 56px);
}

.admin-header {
  height: 56px;
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  padding: 0 var(--space-4);
  gap: var(--space-3);
  position: sticky;
  top: 0;
  z-index: 50;
}

.json-key {
  color: var(--color-primary);
  font-family: 'JetBrains Mono', monospace;
  font-size: 13px;
  font-weight: 500;
}
.json-str {
  color: #16a34a;
}
.json-num {
  color: #2563eb;
}
.json-bool {
  color: #9333ea;
}
.json-null {
  color: var(--color-text-faint);
}
```

> Add `JetBrains Mono` from Google Fonts.

---

## 🛡️ `useAdminStore.ts`

```typescript
interface AdminStore {
  isAuthenticated: boolean
  failedAttempts: number
  lockedUntil: number | null
  activeFileKey: string | null

  setAuthenticated: (val: boolean) => void
  incrementFailedAttempts: () => void
  resetFailedAttempts: () => void
  lockAdmin: () => void // lockedUntil = Date.now() + 5000
  setActiveFileKey: (key: string | null) => void
  logout: () => void
}
```

---

## 🔒 SECURITY NOTES — Update `DOCS.md` Section 10

```markdown
## 10. Admin Panel Security

- Accessed via /#/admin — not linked from main app UI (hidden interface)
- Password stored in `.env` as `VITE_ADMIN_PASSWORD` — Vite inlines at build time
- ⚠️ Password IS visible in compiled JS bundle — for internal/team use only
- Auth state is in-memory only — page refresh = logout
- Lockout: 3 failed attempts → 5-second cooldown
- `.env` must never be committed — enforced via `.gitignore`
- Admin never uses main app cache (useCacheStore) — reads always fresh from disk
- For production: replace with a proper backend authentication system
```

---

## ✅ DEFINITION OF DONE

- [ ] `/#/admin/login` renders correctly
- [ ] Wrong password → shake animation + error message
- [ ] 3 failed attempts → 5s lockout with countdown
- [ ] Correct password → navigates to `/#/admin`
- [ ] **No link to admin exists anywhere in the main app UI**
- [ ] Admin does NOT render main app `BottomNav` or `TopBar`
- [ ] Sidebar dynamically lists ALL `.json` files in `public/data/`
- [ ] New file added to `public/data/` → appears in sidebar after page refresh
- [ ] **File is NOT auto-loaded** — user must click `[Load]` to load it
- [ ] `[Load]` fetches with `cache: 'no-store'` (always fresh from disk)
- [ ] **Admin never uses `useCacheStore`** — fully independent of main app cache
- [ ] After load: item count badge updates in sidebar
- [ ] All value types editable inline (string, number, boolean, null)
- [ ] Arabic text auto-detects → RTL + Amiri font
- [ ] Objects/arrays collapsible
- [ ] Keys renameable (double-click)
- [ ] Items deletable with inline `"Hapus?" [Ya] [Tidak]` confirm
- [ ] Array items reorderable (↑ ↓)
- [ ] New items addable to objects/arrays
- [ ] `isDirty = true` when any edit is made
- [ ] Orange dot + `"● Perubahan belum disimpan"` shown when dirty
- [ ] `[💾 Save]` disabled when `isDirty = false` or no file loaded
- [ ] **`UnsavedWarningDialog` appears** when switching file with dirty state
- [ ] **`UnsavedWarningDialog` appears** when clicking `[Load]` with dirty state
- [ ] **`UnsavedWarningDialog` appears** when clicking Logout with dirty state
- [ ] **`UnsavedWarningDialog` appears** when clicking "Kembali ke App" with dirty state
- [ ] `[💾 Save]` uses File System Access API on supported browsers
- [ ] `[💾 Save]` falls back to download on unsupported browsers
- [ ] Save success → `"✓ {filename} berhasil disimpan"` toast + `isDirty = false`
- [ ] Logout → clears auth → redirects to `/#/admin/login`
- [ ] "Kembali ke App" → navigates to `/#/`
- [ ] Mobile ≤768px: sidebar collapses to horizontal tab strip
- [ ] Empty `public/data/` → empty state UI in sidebar
- [ ] `npm run lint` zero errors
- [ ] `npm run build` succeeds
- [ ] `.env` in `.gitignore`, `.env.example` committed
- [ ] `DOCS.md` Section 10 updated
- [ ] Zero `any` TypeScript types

---

## ⚠️ IMPORTANT CONSTRAINTS

1. **Hidden from main app** — zero UI entry points to admin in the main app
2. **No caching** — admin always fetches fresh with `cache: 'no-store'`, never touches `useCacheStore`
3. **Only Load + Save** — no upload, no download button, no copy-to-clipboard
4. **Unsaved warning** — all four navigation scenarios must trigger the dialog
5. **Reuse MVP logic** — migrate `json_editor_webapp.jsx` to TypeScript, do not rewrite
6. **No localStorage** — all state in Zustand memory only
7. **Reuse UI components** — `Button`, `Card`, `Badge` from `src/components/ui/`
8. **Admin is isolated** — completely separate layout from main app shell
9. **`.env` never committed** — enforce via `.gitignore`
