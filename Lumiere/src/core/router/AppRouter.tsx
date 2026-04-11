import { Navigate, Route, Routes } from 'react-router-dom'
import { adminRoutes } from '@/modules/admin/routes/adminRoutes'
import { clientRoutes } from '@/modules/client/routes/clientRoutes'
import { NotFoundPage } from '@/modules/shared/pages/NotFoundPage'
import { ROUTES } from '@/shared/constants/routes'

export function AppRouter() {
  return (
    <Routes>
      {clientRoutes}
      <Route path="/admin" element={<Navigate to={ROUTES.admin.dashboard} replace />} />
      {adminRoutes}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
