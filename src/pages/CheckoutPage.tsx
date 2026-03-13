import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'

import { ErrorMessage } from '@/components/common/ErrorMessage'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { clearCart } from '@/store/slices/cartSlice'
import { createOrderThunk } from '@/store/slices/ordersSlice'

import styles from '@/pages/CheckoutPage.module.scss'

interface CheckoutFormState {
  city: string
  street: string
  building: string
  postalCode: string
  deliveryMethod: string
  promoCode: string
}

export const CheckoutPage = () => {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const createStatus = useAppSelector((state) => state.orders.createStatus)
  const error = useAppSelector((state) => state.orders.error)

  const [form, setForm] = useState<CheckoutFormState>({
    city: '',
    street: '',
    building: '',
    postalCode: '',
    deliveryMethod: 'courier',
    promoCode: '',
  })

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const result = await dispatch(
      createOrderThunk({
        address: {
          city: form.city,
          street: form.street,
          building: form.building,
          postalCode: form.postalCode,
        },
        deliveryMethod: form.deliveryMethod,
        promoCode: form.promoCode || undefined,
      }),
    )

    if (createOrderThunk.fulfilled.match(result)) {
      dispatch(clearCart())
      navigate('/account/orders')
    }
  }

  return (
    <div className={styles.page}>
      <h1>Оформление заказа</h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label>
          Город
          <input
            value={form.city}
            onChange={(event) => setForm((prev) => ({ ...prev, city: event.target.value }))}
            required
          />
        </label>
        <label>
          Улица
          <input
            value={form.street}
            onChange={(event) => setForm((prev) => ({ ...prev, street: event.target.value }))}
            required
          />
        </label>
        <label>
          Дом / корпус
          <input
            value={form.building}
            onChange={(event) => setForm((prev) => ({ ...prev, building: event.target.value }))}
            required
          />
        </label>
        <label>
          Индекс
          <input
            value={form.postalCode}
            onChange={(event) => setForm((prev) => ({ ...prev, postalCode: event.target.value }))}
            required
          />
        </label>
        <label>
          Способ доставки
          <select
            value={form.deliveryMethod}
            onChange={(event) => setForm((prev) => ({ ...prev, deliveryMethod: event.target.value }))}
          >
            <option value="courier">Курьер</option>
            <option value="pickup">Самовывоз</option>
            <option value="post">Почта</option>
          </select>
        </label>
        <label>
          Промокод
          <input
            value={form.promoCode}
            onChange={(event) => setForm((prev) => ({ ...prev, promoCode: event.target.value }))}
          />
        </label>

        {error ? <ErrorMessage message={error} /> : null}

        <button type="submit" disabled={createStatus === 'loading'}>
          {createStatus === 'loading' ? 'Подтверждение...' : 'Подтвердить заказ'}
        </button>
      </form>
    </div>
  )
}
