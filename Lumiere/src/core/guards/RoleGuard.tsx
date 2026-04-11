import { Navigate, Outlet } from 'react-router-dom'
import { ROUTES } from '@/shared/constants/routes'
import { useAuth, roleMatches } from '@/shared/hooks/useAuth'
import type { UserRole } from '@/shared/types/auth.types'

type RoleGuardProps = {
  allowedRoles: UserRole[]
}

export function RoleGuard({ allowedRoles }: RoleGuardProps) {
  const { role } = useAuth()

  if (!roleMatches(role, allowedRoles)) {
    return <Navigate to={ROUTES.home} replace />
  }

  return <Outlet />
}
