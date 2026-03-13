import { useEffect } from 'react'
import { Link } from 'react-router-dom'

import { CartItemRow } from '@/components/cart/CartItemRow'
import { AppLoader } from '@/components/common/AppLoader'
import { ErrorMessage } from '@/components/common/ErrorMessage'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { fetchCartThunk, removeCartItemThunk, updateCartItemQtyThunk } from '@/store/slices/cartSlice'
import { formatCurrency } from '@/utils/format'

import styles from '@/pages/CartPage.module.scss'

export const CartPage = () => {
  const dispatch = useAppDispatch()
  const { cart, status, error } = useAppSelector((state) => state.cart)

  useEffect(() => {
    dispatch(fetchCartThunk())
  }, [dispatch])

  const handleQtyChange = (id: string, quantity: number) => {
    if (quantity < 1) {
      return
    }
    dispatch(updateCartItemQtyThunk({ id, quantity }))
  }

  const handleDelete = (id: string) => {
    dispatch(removeCartItemThunk(id))
  }

  return (
    <div className={styles.page}>
      <h1>Корзина</h1>
      {status === 'loading' ? <AppLoader label="Обновляем корзину..." /> : null}
      {error ? <ErrorMessage message={error} /> : null}

      {cart.items.length === 0 ? (
        <p>
          Корзина пустая. <Link to="/">Перейти в каталог</Link>
        </p>
      ) : (
        <div className={styles.content}>
          <section className={styles.list}>
            {cart.items.map((item) => (
              <CartItemRow key={item.id} item={item} onChangeQty={handleQtyChange} onDelete={handleDelete} />
            ))}
          </section>
          <aside className={styles.summary}>
            <h2>Итог</h2>
            <p>{formatCurrency(cart.total, cart.currency)}</p>
            <Link to="/checkout" className={styles.checkout}>
              Перейти к оформлению
            </Link>
          </aside>
        </div>
      )}
    </div>
  )
}
