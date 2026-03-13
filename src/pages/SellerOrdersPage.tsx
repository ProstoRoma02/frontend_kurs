import { useEffect } from 'react'

import { AppLoader } from '@/components/common/AppLoader'
import { ErrorMessage } from '@/components/common/ErrorMessage'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { fetchOrdersThunk, updateOrderStatusThunk } from '@/store/slices/ordersSlice'
import type { OrderStatus } from '@/types/domain'
import { formatCurrency, formatDate } from '@/utils/format'

import styles from '@/pages/SellerOrdersPage.module.scss'

const statuses: OrderStatus[] = ['pending', 'processing', 'paid', 'shipped', 'delivered', 'cancelled']

export const SellerOrdersPage = () => {
  const dispatch = useAppDispatch()
  const { items, status, updateStatus, error } = useAppSelector((state) => state.orders)

  useEffect(() => {
    dispatch(fetchOrdersThunk())
  }, [dispatch])

  const handleStatusChange = (id: string, nextStatus: OrderStatus) => {
    dispatch(updateOrderStatusThunk({ id, status: nextStatus }))
  }

  return (
    <div className={styles.page}>
      <h1>Заказы продавца</h1>
      {status === 'loading' ? <AppLoader label="Загружаем заказы..." /> : null}
      {error ? <ErrorMessage message={error} /> : null}

      <div className={styles.list}>
        {items.map((order) => (
          <article key={order.id} className={styles.item}>
            <div className={styles.header}>
              <h3>Заказ #{order.id.slice(0, 8)}</h3>
              <p>{formatCurrency(order.total, order.currency)}</p>
            </div>
            <p>Дата: {formatDate(order.createdAt)}</p>
            <label>
              Статус
              <select
                defaultValue={order.status}
                onChange={(event) => handleStatusChange(order.id, event.target.value as OrderStatus)}
                disabled={updateStatus === 'loading'}
              >
                {statuses.map((statusItem) => (
                  <option key={statusItem} value={statusItem}>
                    {statusItem}
                  </option>
                ))}
              </select>
            </label>
          </article>
        ))}
      </div>
    </div>
  )
}
