import { configureStore } from '@reduxjs/toolkit'
import { render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'

import { ProtectedRoute } from '@/routes/ProtectedRoute'
import adminReducer from '@/store/slices/adminSlice'
import authReducer from '@/store/slices/authSlice'
import cartReducer from '@/store/slices/cartSlice'
import categoriesReducer from '@/store/slices/categoriesSlice'
import ordersReducer from '@/store/slices/ordersSlice'
import productsReducer from '@/store/slices/productsSlice'
import reviewsReducer from '@/store/slices/reviewsSlice'
import userReducer from '@/store/slices/userSlice'
import type { UserRole } from '@/types/domain'

const createTestStore = (role: UserRole | null) =>
  {
    const authState: ReturnType<typeof authReducer> = {
      token: role ? 'token' : null,
      user: role
        ? {
            id: '1',
            name: 'User',
            email: 'user@test.local',
            role,
          }
        : null,
      isAuthenticated: Boolean(role),
      status: 'idle',
      error: null,
    }

    return configureStore({
      reducer: {
        auth: authReducer,
        user: userReducer,
        products: productsReducer,
        categories: categoriesReducer,
        cart: cartReducer,
        orders: ordersReducer,
        reviews: reviewsReducer,
        admin: adminReducer,
      },
      preloadedState: {
        auth: authState,
      },
    })
  }

const renderRoute = (role: UserRole | null, allowedRoles: UserRole[]) => {
  const store = createTestStore(role)
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/secure']}>
        <Routes>
          <Route element={<ProtectedRoute allowedRoles={allowedRoles} />}>
            <Route path="/secure" element={<div>Secure page</div>} />
          </Route>
          <Route path="/login" element={<div>Login page</div>} />
          <Route path="/" element={<div>Home page</div>} />
        </Routes>
      </MemoryRouter>
    </Provider>,
  )
}

describe('ProtectedRoute', () => {
  it('redirects guest to login page', () => {
    renderRoute(null, ['customer'])
    expect(screen.getByText('Login page')).toBeInTheDocument()
  })

  it('redirects authenticated user with wrong role to home page', () => {
    renderRoute('customer', ['admin'])
    expect(screen.getByText('Home page')).toBeInTheDocument()
  })

  it('allows access for permitted roles', () => {
    renderRoute('admin', ['admin'])
    expect(screen.getByText('Secure page')).toBeInTheDocument()
  })
})
