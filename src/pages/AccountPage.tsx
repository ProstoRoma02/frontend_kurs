import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'

import { AppLoader } from '@/components/common/AppLoader'
import { ErrorMessage } from '@/components/common/ErrorMessage'
import { RoleBadge } from '@/components/common/RoleBadge'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { fetchProfileThunk, updateProfileThunk } from '@/store/slices/userSlice'

import styles from '@/pages/AccountPage.module.scss'

export const AccountPage = () => {
  const dispatch = useAppDispatch()
  const authUser = useAppSelector((state) => state.auth.user)
  const { profile, status, updateStatus, error } = useAppSelector((state) => state.user)

  const [draft, setDraft] = useState<{ name?: string; phone?: string }>({})

  useEffect(() => {
    dispatch(fetchProfileThunk())
  }, [dispatch])

  const role = profile?.role ?? authUser?.role ?? 'guest'
  const name = draft.name ?? profile?.name ?? authUser?.name ?? ''
  const phone = draft.phone ?? profile?.phone ?? ''

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    await dispatch(updateProfileThunk({ name, phone }))
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1>Личный кабинет</h1>
          <p>Редактируйте профиль и переходите в разделы по роли.</p>
        </div>
        <RoleBadge role={role} />
      </header>

      {status === 'loading' ? <AppLoader label="Загружаем профиль..." /> : null}
      {error ? <ErrorMessage message={error} /> : null}

      <section className={styles.card}>
        <form className={styles.form} onSubmit={handleSubmit}>
          <label>
            Имя
            <input
              value={name}
              onChange={(event) => setDraft((prev) => ({ ...prev, name: event.target.value }))}
            />
          </label>
          <label>
            Телефон
            <input
              value={phone}
              onChange={(event) => setDraft((prev) => ({ ...prev, phone: event.target.value }))}
            />
          </label>
          <button type="submit" disabled={updateStatus === 'loading'}>
            {updateStatus === 'loading' ? 'Сохранение...' : 'Сохранить'}
          </button>
        </form>

        <nav className={styles.quickLinks}>
          <Link to="/account/orders">Мои заказы</Link>
          {role === 'seller' || role === 'admin' ? <Link to="/seller/products">Мои товары</Link> : null}
          {role === 'seller' || role === 'admin' ? <Link to="/seller/orders">Заказы продавца</Link> : null}
          {role === 'admin' ? <Link to="/admin">Админ-панель</Link> : null}
        </nav>
      </section>
    </div>
  )
}
