# Haji 2026 Mobile-First Guide - Phase Plan

## Overview

A production-ready, mobile-first Next.js 14 application serving as a comprehensive guide for Indonesian Hajj pilgrims in 2026.

---

## Phase 1 — Project Setup & Foundation ✅

**Status:** Completed

### Objectives

- Initialize production-ready Next.js 14 project
- Establish folder structure and conventions
- Configure development tooling

### Deliverables

- [x] `package.json` with all dependencies (Next.js 14, React 18, TypeScript 5)
- [x] Tailwind CSS with custom soft color palette
- [x] TypeScript configuration with `@/` path alias
- [x] Docker support with multi-stage build
- [x] Structured logging with Pino
- [x] MongoDB connection utility (`lib/db.ts`)
- [x] Basic middleware for admin route protection
- [x] Git ignore configuration

### Tech Stack

- **Core:** Next.js 14, React 18, TypeScript 5
- **Styling:** Tailwind CSS, lucide-react icons
- **State:** Zustand (todo list), React Query
- **Database:** MongoDB with Mongoose
- **Logging:** Pino

---

## Phase 2 — Mobile UI & Public Pages 🔄

**Status:** In Progress

### Objectives

- Build mobile-first responsive UI
- Implement core public pages
- Create reusable components

### Deliverables

- [x] Mobile layout with bottom navigation
- [x] Home page with quick links
- [x] Doa (Prayers) collection page
- [x] Todo checklist with Zustand persistence
- [x] Lokasi (Locations) page
- [ ] Dark mode toggle
- [ ] Pull-to-refresh functionality
- [ ] Offline indicator

### Pages

| Route     | Description                           | Status |
| --------- | ------------------------------------- | ------ |
| `/`       | Home - Daily activities & quick links | ✅     |
| `/doa`    | Kumpulan Doa (Prayer collection)      | ✅     |
| `/todo`   | Checklist Barang (Packing list)       | ✅     |
| `/lokasi` | Important locations                   | ✅     |

---

## Phase 3 — Admin CMS & Authentication

**Status:** Not Started

### Objectives

- Build admin dashboard for content management
- Implement static password authentication
- CRUD operations for MongoDB data

### Deliverables

- [ ] Admin login page with session management
- [ ] Dashboard with content overview
- [ ] Doa management (add/edit/delete)
- [ ] Location management
- [ ] Activity management
- [ ] Image upload support

### API Routes

| Endpoint            | Method     | Description            |
| ------------------- | ---------- | ---------------------- |
| `/api/admin/auth`   | POST       | Login validation       |
| `/api/content`      | GET/POST   | Content CRUD           |
| `/api/content/[id]` | PUT/DELETE | Single item operations |

---

## Phase 4 — Data & Content Population

**Status:** Not Started

### Objectives

- Define MongoDB schemas
- Seed initial content data
- Implement data fetching with React Query

### Deliverables

- [ ] Mongoose schemas (Doa, Location, Activity)
- [ ] Seed script for initial data
- [ ] React Query hooks for data fetching
- [ ] Loading states and error handling
- [ ] Data validation with Zod

### Schemas

```typescript
// Doa Schema
{
  title: string
  arabic: string
  latin: string
  meaning: string
  category: string
  order: number
}

// Location Schema
{
  name: string
  category: 'hotel' | 'historic' | 'restaurant'
  address: string
  coordinates: { lat: number, lng: number }
  distance: string
  image?: string
}

// Activity Schema
{
  title: string
  description: string
  date: Date
  type: 'preparation' | 'ritual' | 'travel'
}
```

---

## Phase 5 — Enhanced Features

**Status:** Not Started

### Objectives

- Add advanced mobile features
- Improve user experience
- Performance optimization

### Deliverables

- [ ] PWA support (service worker, manifest)
- [ ] Offline data caching
- [ ] Push notifications
- [ ] Search functionality
- [ ] Favorites/bookmarks
- [ ] Share functionality
- [ ] Multi-language support (ID/AR/EN)

---

## Phase 6 — Testing & Deployment

**Status:** Not Started

### Objectives

- Comprehensive testing
- Production deployment
- Monitoring setup

### Deliverables

- [ ] Unit tests with Jest
- [ ] E2E tests with Playwright
- [ ] CI/CD pipeline
- [ ] Docker deployment
- [ ] Performance monitoring
- [ ] Error tracking (Sentry)
- [ ] Analytics integration

---

## Environment Variables

```env
# Database
MONGODB_URI=mongodb://localhost:27017/hajiguide

# Authentication
ADMIN_PASSWORD=your_secure_password

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

---

## Folder Structure

```
src/
├── app/
│   ├── (public)/          # Mobile-first public routes
│   ├── (admin)/           # Admin CMS routes
│   └── api/               # API routes
├── components/
│   ├── ui/                # Base UI components
│   ├── layout/            # Layout components
│   └── features/          # Domain-specific components
├── lib/                   # Utilities & helpers
├── models/                # Mongoose schemas
├── store/                 # Zustand stores
├── types/                 # TypeScript definitions
└── constants/             # Static configuration
```

---

## Design System

### Colors (Soft Palette)

- **Primary:** Soft Teal `#14b8a6`
- **Gold:** Soft Peach `#f9b878`
- **Rose:** Soft Rose `#fda4af`
- **Sage:** Soft Sage `#b5bea4`
- **Background:** Warm Cream `hsl(40, 33%, 98%)`

### Typography

- Font: System UI stack
- Arabic: Native Arabic font support

### Spacing

- Base: 4px grid
- Border Radius: 0.75rem (default), up to 1.5rem for cards

---

## Timeline Estimate

| Phase   | Duration  | Dependencies |
| ------- | --------- | ------------ |
| Phase 1 | 1 week    | -            |
| Phase 2 | 1-2 weeks | Phase 1      |
| Phase 3 | 1 week    | Phase 2      |
| Phase 4 | 1 week    | Phase 3      |
| Phase 5 | 2 weeks   | Phase 4      |
| Phase 6 | 1 week    | Phase 5      |

**Total Estimated Duration:** 7-9 weeks

---

## Recent Updates & Refactor

- Multi-language mechanism refactored to use locale in URL (e.g., `/id/doa`, `/en/doa`).
- All public pages now reside under `[locale]` folder, supporting SEO-friendly routing.
- Admin routes are excluded from locale-based routing and remain in `(admin)`.
- LocalStorage language logic removed; language switching updates URL directly.
- Navigation and menu links now include locale prefix.
- Old `(public)` folders and pages removed; only `[locale]` is used for public content.
- Type errors fixed in i18n utility and page components.
- Tailwind/PostCSS config validated; ensure Tailwind CLI is running for CSS compilation.

## Next Steps

- Ensure Tailwind CLI is running to resolve CSS build errors.
- Complete dark mode toggle, pull-to-refresh, and offline indicator for mobile UI.
- Begin Phase 3: Admin CMS & Authentication.
- Populate MongoDB with initial content and implement React Query hooks.
- Add advanced features: PWA, offline caching, push notifications, search, favorites, share.
- Expand testing and CI/CD pipeline for deployment.
