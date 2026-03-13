import { useEffect } from 'react'

import { AppLoader } from '@/components/common/AppLoader'
import { ErrorMessage } from '@/components/common/ErrorMessage'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { fetchOrdersThunk } from '@/store/slices/ordersSlice'
import { formatCurrency, formatDate } from '@/utils/format'

import styles from '@/pages/OrdersPage.module.scss'

export const OrdersPage = () => {
  const dispatch = useAppDispatch()
  const { items, status, error } = useAppSelector((state) => state.orders)

  useEffect(() => {
    dispatch(fetchOrdersThunk())
  }, [dispatch])

  return (
    <div className={styles.page}>
      <h1>Мои заказы</h1>
      {status === 'loading' ? <AppLoader label="Загружаем список заказов..." /> : null}
      {error ? <ErrorMessage message={error} /> : null}

      <div className={styles.list}>
        {items.map((order) => (
          <article className={styles.item} key={order.id}>
            <div className={styles.top}>
              <h3>Заказ #{order.id.slice(0, 8)}</h3>
              <span className={styles.status}>{order.status}</span>
            </div>
            <p>Дата: {formatDate(order.createdAt)}</p>
            <p>Сумма: {formatCurrency(order.total, order.currency)}</p>
            <p>Товаров: {order.items.length}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
