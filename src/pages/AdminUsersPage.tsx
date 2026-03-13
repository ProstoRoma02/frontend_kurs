import { useEffect } from 'react'

import { AppLoader } from '@/components/common/AppLoader'
import { ErrorMessage } from '@/components/common/ErrorMessage'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { blockUserThunk, changeUserRoleThunk, fetchUsersThunk } from '@/store/slices/adminSlice'
import type { UserRole } from '@/types/domain'

import styles from '@/pages/AdminUsersPage.module.scss'

const roles: UserRole[] = ['customer', 'seller', 'admin']

export const AdminUsersPage = () => {
  const dispatch = useAppDispatch()
  const { users, status, mutationStatus, error } = useAppSelector((state) => state.admin)

  useEffect(() => {
    dispatch(fetchUsersThunk())
  }, [dispatch])

  const handleRoleChange = (userId: string, role: UserRole) => {
    dispatch(changeUserRoleThunk({ userId, role }))
  }

  const handleBlockToggle = (userId: string, isBlocked: boolean) => {
    dispatch(blockUserThunk({ userId, isBlocked: !isBlocked }))
  }

  return (
    <div className={styles.page}>
      <h1>Пользователи</h1>
      {status === 'loading' ? <AppLoader label="Загружаем пользователей..." /> : null}
      {error ? <ErrorMessage message={error} /> : null}

      <div className={styles.list}>
        {users.map((user) => (
          <article key={user.id} className={styles.item}>
            <div>
              <h3>{user.name}</h3>
              <p>{user.email}</p>
            </div>
            <div className={styles.controls}>
              <select
                value={user.role}
                onChange={(event) => handleRoleChange(user.id, event.target.value as UserRole)}
                disabled={mutationStatus === 'loading'}
              >
                {roles.map((role) => (
                  <option value={role} key={role}>
                    {role}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => handleBlockToggle(user.id, Boolean(user.isBlocked))}
                className={user.isBlocked ? styles.secondary : styles.danger}
                disabled={mutationStatus === 'loading'}
              >
                {user.isBlocked ? 'Разблокировать' : 'Заблокировать'}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
