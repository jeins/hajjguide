import { Navigate, Outlet } from 'react-router-dom'

import { useAdminStore } from '@/features/admin/store/useAdminStore'

export function ProtectedAdminRoute() {
  const isAuthenticated = useAdminStore((state) => state.isAuthenticated)

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />
  }

  return <Outlet />
}
