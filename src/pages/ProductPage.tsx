import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import { AppLoader } from '@/components/common/AppLoader'
import { ErrorMessage } from '@/components/common/ErrorMessage'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { addCartItemThunk } from '@/store/slices/cartSlice'
import { fetchProductByIdThunk } from '@/store/slices/productsSlice'
import { createReviewThunk, fetchReviewsThunk } from '@/store/slices/reviewsSlice'
import { formatCurrency, formatDate } from '@/utils/format'

import styles from '@/pages/ProductPage.module.scss'

const CartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
)

const StarIcon = ({ filled = true }: { filled?: boolean }) => (
  <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
)

const ChevronRightIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
)

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

const MinusIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
)

const PlusIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
)

export const ProductPage = () => {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()

  const auth = useAppSelector((state) => state.auth)
  const product = useAppSelector((state) => state.products.selectedProduct)
  const detailStatus = useAppSelector((state) => state.products.detailStatus)
  const productError = useAppSelector((state) => state.products.error)
  const reviews = useAppSelector((state) => (id ? state.reviews.byProduct[id] ?? [] : []))
  const reviewLoading = useAppSelector((state) => state.reviews.statusByProduct[id] === 'loading')
  const reviewError = useAppSelector((state) => state.reviews.error)

  const [selectedImage, setSelectedImage] = useState<string>('')
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    if (!id) {
      return
    }
    dispatch(fetchProductByIdThunk(id))
    dispatch(fetchReviewsThunk(id))
  }, [dispatch, id])

  const canReview = auth.isAuthenticated && auth.user?.role === 'customer'
  const canAddToCart = auth.isAuthenticated && auth.user?.role !== 'guest'

  const gallery = product?.images.length
    ? product.images
    : ['https://placehold.co/500x400?text=No+Image']
  const activeImage =
    selectedImage && gallery.includes(selectedImage) ? selectedImage : gallery[0]

  const averageRating = product?.rating ?? 0
  const reviewCount = reviews.length

  const handleAddToCart = async () => {
    if (!product) {
      return
    }

    if (!canAddToCart) {
      navigate('/login')
      return
    }

    await dispatch(addCartItemThunk({ productId: product.id, quantity }))
  }

  const handleReviewSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!id || !comment.trim()) {
      return
    }
    const result = await dispatch(createReviewThunk({ productId: id, rating, comment }))
    if (createReviewThunk.fulfilled.match(result)) {
      setComment('')
      setRating(5)
    }
  }

  if (detailStatus === 'loading') {
    return <AppLoader label="Загружаем карточку товара..." />
  }

  if (productError) {
    return <ErrorMessage message={productError} />
  }

  if (!product) {
    return <ErrorMessage message="Товар не найден" />
  }

  return (
    <div className={styles.page}>
      <nav className={styles.breadcrumb}>
        <a href="/">Главная</a>
        <ChevronRightIcon />
        <a href="/catalog">Каталог</a>
        <ChevronRightIcon />
        <span>{product.title}</span>
      </nav>

      <section className={styles.product}>
        <div className={styles.gallery}>
          <div className={styles.mainImageWrapper}>
            <img src={activeImage} alt={product.title} className={styles.mainImage} />
          </div>
          <div className={styles.thumbs}>
            {gallery.map((image, index) => (
              <button
                type="button"
                key={`${image}-${index}`}
                className={image === activeImage ? styles.thumbActive : styles.thumb}
                onClick={() => setSelectedImage(image)}
              >
                <img src={image} alt={`${product.title} превью ${index + 1}`} />
              </button>
            ))}
          </div>
        </div>

        <div className={styles.info}>
          <h1 className={styles.title}>{product.title}</h1>

          <div className={styles.meta}>
            <div className={styles.rating}>
              <StarIcon />
              <span>{averageRating.toFixed(1)}</span>
              <span className={styles.ratingCount}>({reviewCount} отзывов)</span>
            </div>
          </div>

          <div className={styles.priceBlock}>
            <p className={styles.price}>{formatCurrency(product.price)}</p>
          </div>

          <p className={styles.description}>{product.description}</p>

          <div className={`${styles.stock} ${true ? styles.inStock : styles.outOfStock}`}>
            <CheckIcon />
            <span>В наличии</span>
          </div>

          <div className={styles.quantity}>
            <span className={styles.quantityLabel}>Количество:</span>
            <div className={styles.quantityControls}>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
              >
                <MinusIcon />
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
              >
                <PlusIcon />
              </button>
            </div>
          </div>

          <button
            type="button"
            className={`${styles.cartButton} ${!canAddToCart ? styles.cartButtonDisabled : ''}`}
            onClick={handleAddToCart}
            disabled={!canAddToCart}
          >
            <CartIcon />
            {canAddToCart ? 'В корзину' : 'Войти для покупки'}
          </button>

          <div className={styles.features}>
            <div className={styles.feature}>
              <CheckIcon />
              <span>Бесплатная доставка от 3000 ₽</span>
            </div>
            <div className={styles.feature}>
              <CheckIcon />
              <span>Гарантия качества 12 месяцев</span>
            </div>
            <div className={styles.feature}>
              <CheckIcon />
              <span>Возврат в течение 14 дней</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.reviews}>
        <div className={styles.reviewsHeader}>
          <h2>Отзывы покупателей</h2>
          <div className={styles.reviewsStats}>
            <span>{reviewCount} отзывов</span>
          </div>
        </div>

        {reviewLoading ? <AppLoader label="Загружаем отзывы..." /> : null}
        {reviewError ? <ErrorMessage message={reviewError} /> : null}

        {canReview ? (
          <form className={styles.reviewForm} onSubmit={handleReviewSubmit}>
            <h3 className={styles.reviewFormTitle}>Оставить отзыв</h3>
            <div className={styles.formGrid}>
              <div className={styles.ratingSelect}>
                <label>Оценка</label>
                <select value={rating} onChange={(event) => setRating(Number(event.target.value))}>
                  <option value={5}>5 ★</option>
                  <option value={4}>4 ★</option>
                  <option value={3}>3 ★</option>
                  <option value={2}>2 ★</option>
                  <option value={1}>1 ★</option>
                </select>
              </div>
              <div className={styles.commentField}>
                <label>Комментарий</label>
                <textarea
                  value={comment}
                  onChange={(event) => setComment(event.target.value)}
                  placeholder="Поделитесь впечатлениями о товаре"
                  rows={3}
                />
              </div>
              <button type="submit">Отправить отзыв</button>
            </div>
          </form>
        ) : (
          <p className={styles.restriction}>
            Оставлять отзывы могут только авторизованные покупатели. Пожалуйста, войдите в аккаунт или зарегистрируйтесь.
          </p>
        )}

        <div className={styles.reviewList}>
          {reviews.length > 0 ? (
            reviews.map((review) => (
              <article key={review.id} className={styles.reviewItem}>
                <div className={styles.reviewHeader}>
                  <div className={styles.reviewAuthor}>
                    <strong>{review.userName}</strong>
                    <div className={styles.reviewRating}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <StarIcon key={star} filled={star <= review.rating} />
                      ))}
                    </div>
                  </div>
                </div>
                <p className={styles.reviewComment}>{review.comment}</p>
                <time className={styles.reviewDate}>{formatDate(review.createdAt)}</time>
              </article>
            ))
          ) : (
            <div className={styles.noReviews}>
              Отзывов пока нет. Будьте первым, кто оставит отзыв о товаре!
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
