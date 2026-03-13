import { Link } from 'react-router-dom'
import { useEffect } from 'react'

import { AppLoader } from '@/components/common/AppLoader'
import { ErrorMessage } from '@/components/common/ErrorMessage'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { fetchAdminStatsThunk } from '@/store/slices/adminSlice'

import styles from '@/pages/AdminDashboardPage.module.scss'

export const AdminDashboardPage = () => {
  const dispatch = useAppDispatch()
  const { stats, status, error } = useAppSelector((state) => state.admin)

  useEffect(() => {
    dispatch(fetchAdminStatsThunk())
  }, [dispatch])

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1>Админ-панель</h1>
          <p>Упрощенный интерфейс управления площадкой.</p>
        </div>
        <Link className={styles.moderationButton} to="/admin/moderation">
          Модерация
        </Link>
      </header>

      {status === 'loading' ? <AppLoader label="Загружаем статистику..." /> : null}
      {error ? <ErrorMessage message={error} /> : null}

      <section className={styles.stats}>
        <StatCard title="Заказы" value={stats?.totalOrders ?? 0} />
        <StatCard title="Пользователи" value={stats?.totalUsers ?? 0} />
        <StatCard title="Товары" value={stats?.totalProducts ?? 0} />
        <StatCard title="Активные продавцы" value={stats?.activeSellers ?? 0} />
      </section>

      <section className={styles.actions}>
        <Link to="/admin/users">Управление пользователями</Link>
        <Link to="/admin/categories">Управление категориями</Link>
        <Link to="/admin/moderation" className={styles.danger}>
          Модерация товаров
        </Link>
      </section>
    </div>
  )
}

interface StatCardProps {
  title: string
  value: number
}

const StatCard = ({ title, value }: StatCardProps) => (
  <article className={styles.card}>
    <p>{title}</p>
    <strong>{value}</strong>
  </article>
)
