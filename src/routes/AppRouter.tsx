import { Navigate, Route, Routes } from 'react-router-dom'

import { ProtectedRoute } from '@/routes/ProtectedRoute'
import { AccountPage } from '@/pages/AccountPage'
import { AdminCategoriesPage } from '@/pages/AdminCategoriesPage'
import { AdminDashboardPage } from '@/pages/AdminDashboardPage'
import { AdminModerationPage } from '@/pages/AdminModerationPage'
import { AdminUsersPage } from '@/pages/AdminUsersPage'
import { CartPage } from '@/pages/CartPage'
import { CheckoutPage } from '@/pages/CheckoutPage'
import { HomePage } from '@/pages/HomePage'
import { LoginPage } from '@/pages/LoginPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { OrdersPage } from '@/pages/OrdersPage'
import { ProductPage } from '@/pages/ProductPage'
import { RegisterPage } from '@/pages/RegisterPage'
import { SellerOrdersPage } from '@/pages/SellerOrdersPage'
import { SellerProductsPage } from '@/pages/SellerProductsPage'

export const AppRouter = () => (
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/products/:id" element={<ProductPage />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />

    <Route element={<ProtectedRoute />}>
      <Route path="/cart" element={<CartPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/account" element={<AccountPage />} />
      <Route path="/account/orders" element={<OrdersPage />} />
    </Route>

    <Route element={<ProtectedRoute allowedRoles={['seller', 'admin']} />}>
      <Route path="/seller/products" element={<SellerProductsPage />} />
      <Route path="/seller/orders" element={<SellerOrdersPage />} />
    </Route>

    <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
      <Route path="/admin" element={<AdminDashboardPage />} />
      <Route path="/admin/users" element={<AdminUsersPage />} />
      <Route path="/admin/categories" element={<AdminCategoriesPage />} />
      <Route path="/admin/moderation" element={<AdminModerationPage />} />
    </Route>

    <Route path="/logout" element={<Navigate to="/login" replace />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
)
