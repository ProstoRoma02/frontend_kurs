import { useMemo, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'

import { RoleBadge } from '@/components/common/RoleBadge'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { logoutThunk } from '@/store/slices/authSlice'
import type { UserRole } from '@/types/domain'

import styles from '@/components/layout/Header.module.scss'

interface NavItem {
  to: string
  label: string
}

const baseItems: NavItem[] = [
  { to: '/', label: 'Каталог' },
  { to: '/cart', label: 'Корзина' },
]

const roleItems: Record<Exclude<UserRole, 'guest'>, NavItem[]> = {
  customer: [{ to: '/account', label: 'Кабинет' }],
  seller: [
    { to: '/seller/products', label: 'Мои товары' },
    { to: '/seller/orders', label: 'Заказы' },
  ],
  admin: [
    { to: '/admin', label: 'Админ-панель' },
    { to: '/admin/moderation', label: 'Модерация' },
  ],
}

export const Header = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const auth = useAppSelector((state) => state.auth)
  const cartCount = useAppSelector((state) =>
    state.cart.cart.items.reduce((acc, item) => acc + item.quantity, 0),
  )

  const currentRole: UserRole = auth.user?.role ?? 'guest'

  const navItems = useMemo(() => {
    const items = [...baseItems]
    if (currentRole !== 'guest') {
      items.push({ to: '/account/orders', label: 'Мои заказы' })
      items.push(...roleItems[currentRole])
    }
    return items
  }, [currentRole])

  const handleLogout = async () => {
    await dispatch(logoutThunk())
    navigate('/login')
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>
          Clicon Market
        </Link>

        <button
          type="button"
          className={styles.mobileToggle}
          aria-label="Открыть меню"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? 'Закрыть' : 'Меню'}
        </button>

        <nav
          className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}
          aria-label="Основное меню"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.to === '/cart' ? (
                <span className={styles.cartWrapper}>
                  {item.label}
                  {cartCount > 0 && <span className={styles.cartCount}>{cartCount}</span>}
                </span>
              ) : (
                item.label
              )}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <RoleBadge role={currentRole} />
          {auth.isAuthenticated ? (
            <button type="button" className={styles.authButton} onClick={handleLogout}>
              Выйти
            </button>
          ) : (
            <>
              <Link to="/login" className={styles.authButton}>
                Вход
              </Link>
              <Link to="/register" className={styles.authButtonSecondary}>
                Регистрация
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
