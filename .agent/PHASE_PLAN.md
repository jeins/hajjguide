# Haji Guidance 2026 — Phase Plan

## 1. Project Overview

Haji Guidance 2026 is a mobile-first React + TypeScript SPA for Hajj pilgrims. The app includes a public Nusuk-inspired guidance experience and a hidden admin interface for managing local JSON content in `public/data/`.

## 2. Tech Stack & Versions

| Layer         | Technology      | Version Range |
| ------------- | --------------- | ------------- |
| UI Framework  | React           | `^19.0.0`     |
| Language      | TypeScript      | `^5.8.3`      |
| Build Tool    | Vite            | `^6.3.5`      |
| Styling       | Tailwind CSS v4 | `^4.1.5`      |
| Routing       | React Router    | `^7.6.0`      |
| State / Cache | Zustand         | `^5.0.3`      |
| Icons         | Lucide React    | `^0.511.0`    |

## 3. Folder Structure

```text
.agent/
├── PHASE_PLAN.md
├── prompt-01-project-environment.md
└── prompt-02-admin-control-panel.md

src/
├── features/admin/        # Auth, data discovery, admin shell, JSON editor
├── pages/                 # Public and admin route pages
├── components/            # Shared UI and public-app layout
├── hooks/                 # Public app hooks
├── store/                 # Public app Zustand stores
└── styles/                # Global and Arabic styles
```

## 4. Data Caching Architecture

- Public pages use `useJsonCache` and `useCacheStore` to keep local JSON in memory.
- Admin never uses the public cache.
- Admin file loads always call `fetch(..., { cache: 'no-store' })`.

## 5. Design System

- Primary: `#01696f`
- Accent gold: `#d19900`
- Background: `#f2f2f7`
- UI font: `Plus Jakarta Sans`
- Arabic font: `Amiri`
- JSON/editor font: `JetBrains Mono`

## 6. Routing Map

| Route            | Purpose                       |
| ---------------- | ----------------------------- |
| `/#/`            | Public home                   |
| `/#/doa`         | Public doa                    |
| `/#/dzikir`      | Public dzikir                 |
| `/#/ziyarah`     | Public ziyarah                |
| `/#/manasik`     | Public manasik                |
| `/#/admin/login` | Hidden admin login            |
| `/#/admin`       | Protected admin control panel |

## 7. How to Add a New Feature

1. Update the relevant prompt or PRD under `.agent/`.
2. Add types first.
3. Add or update local JSON under `public/data/` if the feature is content-driven.
4. Keep public-app and admin concerns isolated unless the prompt explicitly joins them.
5. Validate with `npm run lint` and `npm run build`.

## 8. Development Commands

- `npm run dev`
- `npm run build`
- `npm run lint`
- `npm run format`

## 9. Known Limitations & Future Improvements

- The admin save flow relies on the File System Access API for direct writes and falls back to download where unsupported.
- The admin file manifest uses Vite glob discovery, so newly added files are reflected after a rebuild or dev refresh cycle.
- Authentication is intentionally lightweight and in-memory only.

## 10. Admin Panel Security

- Accessed via `/#/admin` and not linked from the main app UI.
- Password stored in `.env` as `VITE_ADMIN_PASSWORD`; Vite inlines it at build time.
- Password is visible in the compiled JS bundle, so this is for internal or team use only.
- Auth state is in-memory only; page refresh logs the user out.
- Lockout: 3 failed attempts triggers a 5-second cooldown.
- `.env` must never be committed and is ignored via `.gitignore`.
- Admin never uses `useCacheStore`; reads always fetch fresh from disk.
- For production, replace this with a proper backend authentication system.
