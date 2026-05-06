import { lazy, Suspense, useEffect } from 'react'
import {
  createHashRouter,
  Navigate,
  RouterProvider,
  useLocation,
  useParams,
} from 'react-router-dom'

import { AppShell } from '@/components/layout'
import { LoadingSpinner } from '@/components/ui'
import { ProtectedAdminRoute } from '@/features/admin/components/ProtectedAdminRoute'
import {
  AmalanPage,
  AdminLoginPage,
  AdminPage,
  DoaPage,
  HomePage,
  JadwalHajiPage,
  ManasikPage,
  NotFoundPage,
  PanduanPage,
  ZiyarahPage,
} from '@/pages'
import { useAppStore } from '@/store/useAppStore'

const ChatPage = lazy(() =>
  import('@/pages/ChatPage').then((module) => ({
    default: module.ChatPage,
  }))
)

function LegacyManasikVideoRedirect() {
  const { subCategoryId } = useParams()
  const target = subCategoryId ? `/media/video/${subCategoryId}` : '/media/video'

  return <Navigate to={target} replace />
}

function LegacyZiyarahRedirect() {
  const location = useLocation()

  return <Navigate to={location.pathname.replace(/^\/ziyarah/, '/ziarah')} replace />
}

function RouteFallback() {
  return (
    <div className="flex min-h-[220px] items-center justify-center">
      <LoadingSpinner size="lg" />
    </div>
  )
}

const router = createHashRouter([
  {
    path: '/admin/login',
    element: <AdminLoginPage />,
  },
  {
    path: '/admin',
    element: <ProtectedAdminRoute />,
    children: [
      {
        index: true,
        element: <AdminPage />,
      },
    ],
  },
  {
    path: '/',
    element: <AppShell />,
    children: [
      {
        index: true,
        element: <HomePage />,
        handle: {
          title: 'Beranda',
        },
      },
      {
        path: 'chat',
        element: (
          <Suspense fallback={<RouteFallback />}>
            <ChatPage />
          </Suspense>
        ),
        handle: {
          title: 'Teman Haji',
          showBack: true,
        },
      },
      {
        path: 'doa',
        element: <DoaPage />,
        handle: {
          title: 'Doa & Dzikir',
        },
      },
      {
        path: 'doa/:categoryId',
        element: <DoaPage />,
        handle: {
          title: 'Doa & Dzikir',
          showBack: true,
        },
      },
      {
        path: 'doa/:categoryId/:doaIndex',
        element: <DoaPage />,
        handle: {
          title: 'Doa & Dzikir',
          showBack: true,
        },
      },
      {
        path: 'dzikir',
        element: <Navigate to="/doa" replace />,
        handle: {
          title: 'Doa & Dzikir',
        },
      },
      {
        path: 'ziarah',
        element: <ZiyarahPage />,
        handle: {
          title: 'Ziarah',
          showBack: false,
        },
      },
      {
        path: 'ziarah/:city',
        element: <ZiyarahPage />,
        handle: {
          title: 'Ziarah',
          showBack: false,
        },
      },
      {
        path: 'ziarah/:city/:placeId',
        element: <ZiyarahPage />,
        handle: {
          title: 'Ziarah',
          showBack: true,
        },
      },
      {
        path: 'ziyarah',
        element: <LegacyZiyarahRedirect />,
      },
      {
        path: 'ziyarah/:city',
        element: <LegacyZiyarahRedirect />,
      },
      {
        path: 'ziyarah/:city/:placeId',
        element: <LegacyZiyarahRedirect />,
      },
      {
        path: 'amalan',
        element: <AmalanPage />,
        handle: {
          title: 'Amalan Yaumiyah',
          showBack: false,
        },
      },
      {
        path: 'jadwal-haji',
        element: <JadwalHajiPage />,
        handle: {
          title: 'Jadwal Haji 2026',
          showBack: true,
        },
      },
      {
        path: 'panduan',
        element: <PanduanPage />,
        handle: {
          title: 'Panduan Haji',
        },
      },
      {
        path: 'panduan/umrah',
        element: <PanduanPage />,
        handle: {
          title: 'Panduan Umrah',
          showBack: true,
        },
      },
      {
        path: 'panduan/larangan',
        element: <PanduanPage />,
        handle: {
          title: 'Larangan Ihram',
          showBack: true,
        },
      },
      {
        path: 'panduan/koper-besar',
        element: <PanduanPage />,
        handle: {
          title: 'Koper Besar',
          showBack: true,
        },
      },
      {
        path: 'panduan/koper-kecil',
        element: <PanduanPage />,
        handle: {
          title: 'Koper Kecil / Kabin',
          showBack: true,
        },
      },
      {
        path: 'media',
        element: <ManasikPage />,
        handle: {
          title: 'Media',
        },
      },
      {
        path: 'media/buku',
        element: <ManasikPage />,
        handle: {
          title: 'Media',
          showBack: true,
        },
      },
      {
        path: 'media/video',
        element: <ManasikPage />,
        handle: {
          title: 'Media',
        },
      },
      {
        path: 'media/video/:subCategoryId',
        element: <ManasikPage />,
        handle: {
          title: 'Media',
          showBack: true,
        },
      },
      {
        path: 'manasik',
        element: <Navigate to="/media" replace />,
      },
      {
        path: 'manasik/buku',
        element: <Navigate to="/media/buku" replace />,
      },
      {
        path: 'manasik/video',
        element: <Navigate to="/media/video" replace />,
      },
      {
        path: 'manasik/video/:subCategoryId',
        element: <LegacyManasikVideoRedirect />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
        handle: {
          title: 'Halaman Tidak Ditemukan',
          showBack: true,
        },
      },
    ],
  },
])

function App() {
  const theme = useAppStore((state) => state.theme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return <RouterProvider router={router} />
}

export default App
