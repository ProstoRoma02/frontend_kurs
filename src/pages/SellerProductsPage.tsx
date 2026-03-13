import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'

import { AppLoader } from '@/components/common/AppLoader'
import { ErrorMessage } from '@/components/common/ErrorMessage'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { fetchCategoriesThunk } from '@/store/slices/categoriesSlice'
import {
  createProductThunk,
  deleteProductThunk,
  fetchProductsThunk,
  updateProductThunk,
} from '@/store/slices/productsSlice'
import { formatCurrency } from '@/utils/format'

import styles from '@/pages/SellerProductsPage.module.scss'

interface ProductFormState {
  title: string
  description: string
  price: string
  categoryId: string
  image: string
}

const initialForm: ProductFormState = {
  title: '',
  description: '',
  price: '',
  categoryId: '',
  image: '',
}

export const SellerProductsPage = () => {
  const dispatch = useAppDispatch()
  const { items, status, mutationStatus, error } = useAppSelector((state) => state.products)
  const categories = useAppSelector((state) => state.categories.items)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<ProductFormState>(initialForm)

  useEffect(() => {
    dispatch(fetchCategoriesThunk())
    dispatch(fetchProductsThunk({ pageSize: 50 }))
  }, [dispatch])

  const title = useMemo(
    () => (editingId ? 'Редактирование товара продавца' : 'Добавление нового товара'),
    [editingId],
  )

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!form.categoryId) {
      return
    }

    const payload = {
      title: form.title,
      description: form.description,
      price: Number(form.price),
      categoryId: form.categoryId,
      images: form.image ? [form.image] : [],
    }

    if (editingId) {
      await dispatch(updateProductThunk({ id: editingId, data: payload }))
    } else {
      await dispatch(createProductThunk(payload))
    }

    setEditingId(null)
    setForm(initialForm)
  }

  const startEdit = (id: string) => {
    const product = items.find((candidate) => candidate.id === id)
    if (!product) {
      return
    }

    setEditingId(id)
    setForm({
      title: product.title,
      description: product.description,
      price: String(product.price),
      categoryId: product.categoryId,
      image: product.images[0] ?? '',
    })
  }

  const handleDelete = (id: string) => {
    dispatch(deleteProductThunk(id))
  }

  return (
    <div className={styles.page}>
      <h1>Мои товары</h1>

      <section className={styles.formCard}>
        <h2>{title}</h2>
        <form className={styles.form} onSubmit={handleSubmit}>
          <input
            value={form.title}
            onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
            placeholder="Название товара"
            required
          />
          <textarea
            value={form.description}
            onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
            placeholder="Описание"
            rows={3}
            required
          />
          <input
            type="number"
            min={0}
            value={form.price}
            onChange={(event) => setForm((prev) => ({ ...prev, price: event.target.value }))}
            placeholder="Цена"
            required
          />
          <select
            value={form.categoryId}
            onChange={(event) => setForm((prev) => ({ ...prev, categoryId: event.target.value }))}
            required
          >
            <option value="">Выберите категорию</option>
            {categories.map((category) => (
              <option value={category.id} key={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          <input
            value={form.image}
            onChange={(event) => setForm((prev) => ({ ...prev, image: event.target.value }))}
            placeholder="URL изображения"
          />
          <div className={styles.formActions}>
            <button type="submit" disabled={mutationStatus === 'loading'}>
              {editingId ? 'Сохранить изменения' : 'Добавить товар'}
            </button>
            {editingId ? (
              <button
                type="button"
                className={styles.secondary}
                onClick={() => {
                  setEditingId(null)
                  setForm(initialForm)
                }}
              >
                Отменить
              </button>
            ) : null}
          </div>
        </form>
      </section>

      {status === 'loading' ? <AppLoader label="Загружаем товары..." /> : null}
      {error ? <ErrorMessage message={error} /> : null}

      <section className={styles.list}>
        {items.map((product) => (
          <article key={product.id} className={styles.item}>
            <div>
              <h3>{product.title}</h3>
              <p>{formatCurrency(product.price)}</p>
            </div>
            <div className={styles.itemActions}>
              <button type="button" onClick={() => startEdit(product.id)}>
                Редактировать
              </button>
              <button type="button" className={styles.danger} onClick={() => handleDelete(product.id)}>
                Удалить
              </button>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
