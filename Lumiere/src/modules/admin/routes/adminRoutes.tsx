import { Route } from 'react-router-dom'
import { ProtectedRoute } from '@/core/guards/ProtectedRoute'
import { RoleGuard } from '@/core/guards/RoleGuard'
import { AdminLayout } from '@/modules/admin/layouts/AdminLayout'
import { AdminDashboardPage } from '@/modules/admin/pages/AdminDashboardPage'
import { AdminOrdersPage } from '@/modules/admin/pages/AdminOrdersPage'
import { AdminProductsPage } from '@/modules/admin/pages/AdminProductsPage'
import { USER_ROLES } from '@/shared/types/auth.types'

export const adminRoutes = (
  <Route element={<ProtectedRoute />}>
    <Route
      element={<RoleGuard allowedRoles={[USER_ROLES.admin, USER_ROLES.productManager]} />}
    >
      <Route element={<AdminLayout />}>
        <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
        <Route path="/admin/products" element={<AdminProductsPage />} />
        <Route path="/admin/orders" element={<AdminOrdersPage />} />
      </Route>
    </Route>
  </Route>
)
