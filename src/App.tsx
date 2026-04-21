import { useEffect } from 'react'
import { createHashRouter, RouterProvider } from 'react-router-dom'

import { AppShell } from '@/components/layout'
import { ProtectedAdminRoute } from '@/features/admin/components/ProtectedAdminRoute'
import {
  AdminLoginPage,
  AdminPage,
  DoaPage,
  DzikirPage,
  HomePage,
  ManasikPage,
  NotFoundPage,
  ZiyarahPage,
} from '@/pages'
import { useAppStore } from '@/store/useAppStore'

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
        element: <DzikirPage />,
        handle: {
          title: 'Dzikir',
          showBack: true,
        },
      },
      {
        path: 'ziyarah',
        element: <ZiyarahPage />,
        handle: {
          title: 'Ziyarah',
        },
      },
      {
        path: 'manasik',
        element: <ManasikPage />,
        handle: {
          title: 'Manasik',
        },
      },
      {
        path: 'manasik/buku',
        element: <ManasikPage />,
        handle: {
          title: 'Manasik',
          showBack: true,
        },
      },
      {
        path: 'manasik/video',
        element: <ManasikPage />,
        handle: {
          title: 'Manasik',
        },
      },
      {
        path: 'manasik/video/:subCategoryId',
        element: <ManasikPage />,
        handle: {
          title: 'Manasik',
          showBack: true,
        },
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
