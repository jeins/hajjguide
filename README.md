# Teman Haji

Teman Haji is a mobile-first React + TypeScript PWA built to support Hajj and Umrah pilgrims with practical guidance, worship content, schedules, learning resources, and lightweight content management.

Internally, this project started as **Haji Guidance 2026**. In the current app, the public-facing product name is **Teman Haji**.

## Overview

This app is designed as a static, JSON-driven SPA that works well on mobile and can be used offline for most content-based features. Core pilgrimage content is stored under [`public/data/`](./public/data), while a hidden admin panel allows editors to load, update, and save those JSON files without changing code.

Detailed implementation notes and feature briefs are available in [`./.agent`](./.agent).

## Main Features

### Public app

- **Prayer time widget**
  Live Makkah prayer times with `Asia/Riyadh` timezone logic, Hijri date support, active prayer highlighting, and countdown to the next prayer.

- **Doa & Dzikir**
  Category-based reading flow for supplications and dzikir, including structured sections, direct-entry categories, and detail reading views optimized for Arabic text.

- **Panduan**
  Practical guidance hub for Umrah rituals, ihram restrictions, and packing checklists.

- **Jadwal Haji**
  Interactive day-by-day Hajj schedule for 8-13 Dzulhijjah with a homepage entry banner, sticky day selector, and expandable activity timeline.

- **Ziarah**
  Curated Makkah and Madinah heritage locations with descriptions and direct Google Maps links.

- **Media**
  Learning resources in video and book format, powered by local JSON data and route-based navigation.

- **Amalan Yaumiyah**
  Daily deeds tracker with progress UI, local persistence, and automatic reset based on Makkah date.

- **AI Chat assistant**
  Online-only Hajj assistant connected to an n8n webhook and external LLM workflow for guided Q&A.

### Admin

- **Hidden admin login**
  Protected route at `/#/admin` with password from `VITE_ADMIN_PASSWORD`.

- **JSON content manager**
  Dynamically discovers JSON files in `public/data`, lets editors load them fresh from disk, edit nested values, and save updates.

## Offline-First Approach

- The app is configured as a **PWA** using `vite-plugin-pwa`.
- Public JSON content is cached for offline use.
- App data is prefetched so returning users can continue reading most content without a connection.
- The AI chat feature is intentionally **online-only**.

## Content Model

Most public content is driven from local JSON files in [`public/data/`](./public/data), including:

- `doa.json`
- `panduan.json`
- `ziarah.json`
- `media.json`
- `jadwalHaji.json`
- `jadwal-sholat.json`
- `hijriahDate.json`

This keeps the public app lightweight and makes editorial updates straightforward.

## Tech Stack

- **React 19**
- **TypeScript**
- **Vite**
- **Tailwind CSS v4**
- **React Router** with hash-based routing
- **Zustand** for app state, cache, and persisted daily tracker state
- **Lucide React** for icons
- **vite-plugin-pwa / Workbox** for installability and offline caching

## Project Structure

```text
.agent/                 Feature briefs and implementation notes
public/data/            Local JSON content source
src/components/         Shared UI and layout components
src/features/           Feature modules
src/hooks/              Shared hooks
src/pages/              Route-level page shells
src/store/              Shared Zustand stores
src/styles/             Global and Arabic-specific styles
```

## Environment Variables

Copy `.env.example` into `.env` and configure the values you need:

```bash
VITE_ADMIN_PASSWORD=your_secure_password_here
VITE_N8N_WEBHOOK_URL=https://<n8n-domain>/webhook/haji-chat
VITE_N8N_API_KEY=your-secure-api-key-here
```

Notes:

- `VITE_ADMIN_PASSWORD` is required for the hidden admin panel.
- The chatbot requires `VITE_N8N_WEBHOOK_URL` and `VITE_N8N_API_KEY`.
- Because Vite exposes `VITE_*` values to the client bundle, the current admin password flow is suitable for internal/editor use, not strong production security.

## Getting Started

```bash
npm install
npm run dev
```

Then open the local Vite URL in your browser.

## Available Scripts

```bash
npm run dev
npm run build
npm run lint
npm run format
```

## Admin Workflow

1. Visit `/#/admin/login`
2. Enter the admin password from `.env`
3. Select a file from `public/data`
4. Click `Load` to fetch the latest version
5. Edit JSON content in the built-in editor
6. Save the updated file

## Notes

- The app is mobile-first and optimized around a native-like PWA experience.
- Public routes use hash routing so the build can be deployed on static hosting without server-side route handling.
- For deeper feature-by-feature implementation context, check the prompt files under [`./.agent`](./.agent).
