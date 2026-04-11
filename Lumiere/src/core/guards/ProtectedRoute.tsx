import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { ROUTES } from '@/shared/constants/routes'
import { useAuth } from '@/shared/hooks/useAuth'

export function ProtectedRoute() {
  const location = useLocation()
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.login} replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}
