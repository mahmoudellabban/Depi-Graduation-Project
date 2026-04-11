import { Route } from 'react-router-dom'
import { ProtectedRoute } from '@/core/guards/ProtectedRoute'
import { ClientLayout } from '@/modules/client/layouts/ClientLayout'
import { CartPage } from '@/modules/client/pages/CartPage'
import { HomePage } from '@/modules/client/pages/HomePage'
import { LoginPage } from '@/modules/client/pages/LoginPage'
import { ProductDetailPage } from '@/modules/client/pages/ProductDetailPage'
import { ProductsPage } from '@/modules/client/pages/ProductsPage'
import { ProfilePage } from '@/modules/client/pages/ProfilePage'
import { QuizPage } from '@/modules/client/pages/QuizPage'

export const clientRoutes = (
  <Route element={<ClientLayout />}>
    <Route path="/login" element={<LoginPage />} />
    <Route index element={<HomePage />} />
    <Route path="products" element={<ProductsPage />} />
    <Route path="products/:productId" element={<ProductDetailPage />} />
    <Route path="quiz" element={<QuizPage />} />

    <Route element={<ProtectedRoute />}>
      <Route path="cart" element={<CartPage />} />
      <Route path="profile" element={<ProfilePage />} />
    </Route>
  </Route>
)
