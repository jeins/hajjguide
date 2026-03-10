# Haji Guide 2026

Panduan lengkap ibadah haji 2026 - Mobile-first Next.js application with Admin CMS.

## Features

- 📱 **Mobile-First Design** - Optimized for smartphone use during Hajj
- 🤲 **Kumpulan Doa** - Collection of prayers for Hajj and Umrah
- ✅ **Checklist Barang** - Packing list with local storage persistence
- 📍 **Lokasi Penting** - Hotels, historic places, and Indonesian restaurants
- 🔐 **Admin CMS** - Content management for doa and locations

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Database**: MongoDB with Mongoose
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React
- **Logging**: Pino

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Edit .env.local with your values
# - MONGODB_URI: Your MongoDB connection string
# - ADMIN_PASSWORD: Password for admin access

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

### Docker Deployment

```bash
# Build and run with Docker Compose
docker-compose up -d

# Or build manually
docker build -t hajiguide .
docker run -p 3000:3000 hajiguide
```

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (public)/          # Public mobile routes
│   ├── (admin)/           # Admin CMS routes
│   └── api/               # API endpoints
├── components/
│   ├── ui/                # UI primitives
│   ├── layout/            # Layout components
│   └── features/          # Feature components
├── lib/                   # Utilities
├── store/                 # Zustand stores
├── types/                 # TypeScript definitions
└── constants/             # App constants
```

## Environment Variables

| Variable         | Description                           | Required |
| ---------------- | ------------------------------------- | -------- |
| `MONGODB_URI`    | MongoDB connection string             | Yes      |
| `ADMIN_PASSWORD` | Admin login password                  | Yes      |
| `LOG_LEVEL`      | Logging level (debug/info/warn/error) | No       |

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## License

Private - Haji Guide 2026
