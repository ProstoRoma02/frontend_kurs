import { useEffect } from 'react'

import { AppLoader } from '@/components/common/AppLoader'
import { ErrorMessage } from '@/components/common/ErrorMessage'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { fetchModerationQueueThunk, moderateProductThunk } from '@/store/slices/adminSlice'
import { formatCurrency } from '@/utils/format'

import styles from '@/pages/AdminModerationPage.module.scss'

export const AdminModerationPage = () => {
  const dispatch = useAppDispatch()
  const { moderationQueue, status, mutationStatus, error } = useAppSelector((state) => state.admin)

  useEffect(() => {
    dispatch(fetchModerationQueueThunk())
  }, [dispatch])

  return (
    <div className={styles.page}>
      <h1>Модерация товаров</h1>
      <p className={styles.note}>Кнопки модерации выделены красным для быстрого контроля.</p>
      {status === 'loading' ? <AppLoader label="Загружаем очередь модерации..." /> : null}
      {error ? <ErrorMessage message={error} /> : null}

      <div className={styles.list}>
        {moderationQueue.map((product) => (
          <article key={product.id} className={styles.item}>
            <div>
              <h3>{product.title}</h3>
              <p>{formatCurrency(product.price)}</p>
            </div>
            <div className={styles.controls}>
              <button
                type="button"
                className={styles.approve}
                onClick={() => dispatch(moderateProductThunk({ productId: product.id, isPublished: true }))}
                disabled={mutationStatus === 'loading'}
              >
                Опубликовать
              </button>
              <button
                type="button"
                className={styles.reject}
                onClick={() => dispatch(moderateProductThunk({ productId: product.id, isPublished: false }))}
                disabled={mutationStatus === 'loading'}
              >
                Скрыть
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
