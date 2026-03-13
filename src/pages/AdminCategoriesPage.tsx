import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'

import { AppLoader } from '@/components/common/AppLoader'
import { ErrorMessage } from '@/components/common/ErrorMessage'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  createCategoryThunk,
  deleteCategoryThunk,
  fetchCategoriesThunk,
  updateCategoryThunk,
} from '@/store/slices/categoriesSlice'

import styles from '@/pages/AdminCategoriesPage.module.scss'

export const AdminCategoriesPage = () => {
  const dispatch = useAppDispatch()
  const { items, status, mutationStatus, error } = useAppSelector((state) => state.categories)

  const [name, setName] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)

  useEffect(() => {
    dispatch(fetchCategoriesThunk())
  }, [dispatch])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!name.trim()) {
      return
    }

    if (editingId) {
      await dispatch(updateCategoryThunk({ id: editingId, data: { name } }))
    } else {
      await dispatch(createCategoryThunk({ name }))
    }

    setName('')
    setEditingId(null)
  }

  return (
    <div className={styles.page}>
      <h1>Категории товаров</h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Название категории"
          required
        />
        <button type="submit" disabled={mutationStatus === 'loading'}>
          {editingId ? 'Сохранить' : 'Добавить'}
        </button>
      </form>

      {status === 'loading' ? <AppLoader label="Загружаем категории..." /> : null}
      {error ? <ErrorMessage message={error} /> : null}

      <div className={styles.list}>
        {items.map((category) => (
          <article key={category.id} className={styles.item}>
            <span>{category.name}</span>
            <div>
              <button
                type="button"
                onClick={() => {
                  setEditingId(category.id)
                  setName(category.name)
                }}
              >
                Редактировать
              </button>
              <button
                type="button"
                className={styles.danger}
                onClick={() => dispatch(deleteCategoryThunk(category.id))}
              >
                Удалить
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
