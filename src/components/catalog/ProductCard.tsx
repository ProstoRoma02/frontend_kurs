import { useState } from 'react'
import { Link } from 'react-router-dom'

import type { Product } from '@/types/domain'
import { formatCurrency } from '@/utils/format'

import styles from '@/components/catalog/ProductCard.module.scss'

interface ProductCardProps {
  product: Product
}

const CATEGORY_ICONS: Record<string, string> = {
  electronics: '📱',
  phones: '📱',
  computers: '💻',
  laptops: '💻',
  tablets: '📲',
  accessories: '⌚',
  clothing: '👕',
  shoes: '👟',
  books: '📚',
  home: '🏠',
  furniture: '🛋️',
  sports: '⚽',
  toys: '🧸',
  beauty: '💄',
  food: '🍕',
  default: '📦',
}

const getCategoryIcon = (categoryName: string): string => {
  const key = categoryName?.toLowerCase() || 'default'
  return CATEGORY_ICONS[key] || CATEGORY_ICONS.default
}

const StarRating = ({ rating }: { rating: number }) => {
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating % 1 >= 0.5
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0)

  return (
    <div className={styles.stars}>
      {[...Array(fullStars)].map((_, i) => (
        <span key={`full-${i}`} className={styles.starFilled}>★</span>
      ))}
      {hasHalfStar && <span className={styles.starHalf}>★</span>}
      {[...Array(emptyStars)].map((_, i) => (
        <span key={`empty-${i}`} className={styles.starEmpty}>★</span>
      ))}
      <span className={styles.ratingValue}>{rating.toFixed(1)}</span>
    </div>
  )
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const image = product.images[0] ?? 'https://placehold.co/320x240?text=No+Image'
  const [imageLoaded, setImageLoaded] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const discount = (product as Product & { discount?: number }).discount
  const hasDiscount = discount && discount > 0
  const discountedPrice = hasDiscount ? product.price * (1 - discount / 100) : null
  const categoryIcon = getCategoryIcon(product.categoryName || '')

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    console.log('Add to cart:', product.id)
  }

  return (
    <article 
      className={styles.card}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/products/${product.id}`} className={styles.imageWrap}>
        <div className={`${styles.skeleton} ${imageLoaded ? styles.hidden : ''}`} />
        <img 
          src={image} 
          alt={product.title} 
          loading="lazy"
          className={imageLoaded ? styles.loaded : ''}
          onLoad={() => setImageLoaded(true)}
        />
        
        {hasDiscount && (
          <span className={styles.discountBadge}>
            -{discount}%
          </span>
        )}

        <div className={`${styles.overlay} ${isHovered ? styles.visible : ''}`}>
          <button className={styles.addToCartBtn} onClick={handleAddToCart}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1"/>
              <circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            В корзину
          </button>
        </div>
      </Link>

      <div className={styles.body}>
        <div className={styles.categoryRow}>
          <span className={styles.categoryIcon}>{categoryIcon}</span>
          <span className={styles.category}>{product.categoryName || 'Категория не указана'}</span>
        </div>

        <h3>
          <Link to={`/products/${product.id}`}>{product.title}</Link>
        </h3>

        <StarRating rating={product.rating} />

        <div className={styles.priceRow}>
          {hasDiscount ? (
            <>
              <span className={styles.priceCurrent}>{formatCurrency(discountedPrice!)}</span>
              <span className={styles.priceOld}>{formatCurrency(product.price)}</span>
            </>
          ) : (
            <span className={styles.price}>{formatCurrency(product.price)}</span>
          )}
        </div>
      </div>
    </article>
  )
}
