import { useState } from 'react'
import type { Category } from '@/types/domain'

import styles from '@/components/catalog/FilterPanel.module.scss'

export interface FilterValues {
  category?: string
  minPrice?: number
  maxPrice?: number
  rating?: number
}

interface FilterPanelProps {
  categories: Category[]
  values: FilterValues
  onChange: (values: FilterValues) => void
  onReset: () => void
  mobileOpen?: boolean
  onCloseMobile?: () => void
}

export const FilterPanel = ({
  categories,
  values,
  onChange,
  onReset,
  mobileOpen = false,
  onCloseMobile,
}: FilterPanelProps) => {
  const handleChange = (next: Partial<FilterValues>) => onChange({ ...values, ...next })

  return (
    <>
      <div className={styles.desktop}>
        <Content
          categories={categories}
          values={values}
          onChange={handleChange}
          onReset={onReset}
          onCloseMobile={onCloseMobile}
        />
      </div>

      {mobileOpen ? (
        <div className={styles.mobileOverlay}>
          <div className={styles.mobile}>
            <Content
              categories={categories}
              values={values}
              onChange={handleChange}
              onReset={onReset}
              onCloseMobile={onCloseMobile}
            />
          </div>
        </div>
      ) : null}
    </>
  )
}

interface ContentProps {
  categories: Category[]
  values: FilterValues
  onChange: (next: Partial<FilterValues>) => void
  onReset: () => void
  onCloseMobile?: () => void
}

const Content = ({ categories, values, onChange, onReset, onCloseMobile }: ContentProps) => {
  const [categoryOpen, setCategoryOpen] = useState(true)
  const [priceOpen, setPriceOpen] = useState(true)
  const [ratingOpen, setRatingOpen] = useState(true)

  const hasActiveFilters = values.category || values.minPrice || values.maxPrice || values.rating

  const handleCategoryClick = (categoryId: string) => {
    if (values.category === categoryId) {
      onChange({ category: undefined })
    } else {
      onChange({ category: categoryId })
    }
  }

  const ratings = [
    { value: 4, label: '4.0+' },
    { value: 3, label: '3.0+' },
    { value: 2, label: '2.0+' },
  ]

  return (
    <section className={styles.panel} aria-label="Фильтры каталога">
      <div className={styles.header}>
        <h2>Фильтры</h2>
        {onCloseMobile ? (
          <button className={styles.close} type="button" onClick={onCloseMobile}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
            Закрыть
          </button>
        ) : null}
      </div>

      <div className={styles.accordion}>
        <div className={styles.accordionItem}>
          <button
            type="button"
            className={styles.accordionHeader}
            onClick={() => setCategoryOpen(!categoryOpen)}
            aria-expanded={categoryOpen}
          >
            <span>Категории</span>
            <svg className={`${styles.accordionIcon} ${categoryOpen ? styles.accordionIconOpen : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          <div className={`${styles.accordionContent} ${categoryOpen ? styles.accordionContentOpen : ''}`}>
            <div className={styles.categoryList}>
              <button
                type="button"
                className={`${styles.categoryItem} ${!values.category ? styles.categoryItemActive : ''}`}
                onClick={() => onChange({ category: undefined })}
              >
                Все категории
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  className={`${styles.categoryItem} ${values.category === category.id ? styles.categoryItemActive : ''}`}
                  onClick={() => handleCategoryClick(category.id)}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.accordion}>
        <div className={styles.accordionItem}>
          <button
            type="button"
            className={styles.accordionHeader}
            onClick={() => setPriceOpen(!priceOpen)}
            aria-expanded={priceOpen}
          >
            <span>Цена</span>
            <svg className={`${styles.accordionIcon} ${priceOpen ? styles.accordionIconOpen : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          <div className={`${styles.accordionContent} ${priceOpen ? styles.accordionContentOpen : ''}`}>
            <div className={styles.row}>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>От</span>
                <input
                  type="number"
                  min={0}
                  placeholder="0"
                  value={values.minPrice ?? ''}
                  onChange={(event) => onChange({ minPrice: event.target.value ? Number(event.target.value) : undefined })}
                  className={styles.priceInput}
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>До</span>
                <input
                  type="number"
                  min={0}
                  placeholder="∞"
                  value={values.maxPrice ?? ''}
                  onChange={(event) => onChange({ maxPrice: event.target.value ? Number(event.target.value) : undefined })}
                  className={styles.priceInput}
                />
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.accordion}>
        <div className={styles.accordionItem}>
          <button
            type="button"
            className={styles.accordionHeader}
            onClick={() => setRatingOpen(!ratingOpen)}
            aria-expanded={ratingOpen}
          >
            <span>Рейтинг</span>
            <svg className={`${styles.accordionIcon} ${ratingOpen ? styles.accordionIconOpen : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          <div className={`${styles.accordionContent} ${ratingOpen ? styles.accordionContentOpen : ''}`}>
            <div className={styles.radioGroup}>
              <label className={`${styles.radioLabel} ${!values.rating ? styles.radioLabelActive : ''}`}>
                <input
                  type="radio"
                  name="rating"
                  className={styles.radioInput}
                  checked={!values.rating}
                  onChange={() => onChange({ rating: undefined })}
                />
                <span className={styles.radioCustom}>
                  <span className={styles.radioDot} />
                </span>
                <span>Любой рейтинг</span>
              </label>
              {ratings.map((rating) => (
                <label
                  key={rating.value}
                  className={`${styles.radioLabel} ${values.rating === rating.value ? styles.radioLabelActive : ''}`}
                >
                  <input
                    type="radio"
                    name="rating"
                    className={styles.radioInput}
                    checked={values.rating === rating.value}
                    onChange={() => onChange({ rating: rating.value })}
                  />
                  <span className={styles.radioCustom}>
                    <span className={styles.radioDot} />
                  </span>
                  <span>{rating.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      {hasActiveFilters && (
        <button type="button" className={styles.reset} onClick={onReset}>
          <svg className={styles.resetIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          Сбросить фильтры
        </button>
      )}
    </section>
  )
}
