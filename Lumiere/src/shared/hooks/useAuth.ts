import { useMemo } from 'react'
import { useAppSelector } from '@/core/store/hooks'
import { USER_ROLES, type UserRole } from '@/shared/types/auth.types'

export function useAuth() {
  const token = useAppSelector((s) => s.auth.token)
  const user = useAppSelector((s) => s.auth.user)

  return useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token && user),
      role: user?.role ?? null,
      isAdmin: user?.role === USER_ROLES.admin,
      isProductManager: user?.role === USER_ROLES.productManager,
      isStaff: user?.role === USER_ROLES.admin || user?.role === USER_ROLES.productManager,
    }),
    [token, user],
  )
}

export function roleMatches(userRole: UserRole | null, allowed: UserRole[]) {
  if (!userRole) return false
  return allowed.includes(userRole)
}
