import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

import type { FilterValues } from '@/components/catalog/FilterPanel'
import { FilterPanel } from '@/components/catalog/FilterPanel'
import { ProductGrid } from '@/components/catalog/ProductGrid'
import { SearchBar } from '@/components/catalog/SearchBar'
import { ErrorMessage } from '@/components/common/ErrorMessage'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { fetchCategoriesThunk } from '@/store/slices/categoriesSlice'
import { fetchProductsThunk } from '@/store/slices/productsSlice'
import { filtersToSearchParams, searchParamsToFilters } from '@/utils/query'

import styles from '@/pages/HomePage.module.scss'

const CATEGORY_ICONS: Record<string, string> = {
  electronics: '📱',
  clothing: '👕',
  books: '📚',
  home: '🏠',
  sports: '⚽',
  toys: '🧸',
  beauty: '💄',
  automotive: '🚗',
  grocery: '🛒',
  jewelry: '💎',
}

const getCategoryIcon = (slug?: string): string => {
  if (!slug) return '📦'
  return CATEGORY_ICONS[slug] || '📦'
}

export const HomePage = () => {
  const dispatch = useAppDispatch()
  const [searchParams, setSearchParams] = useSearchParams()
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const categories = useAppSelector((state) => state.categories.items)
  const productsState = useAppSelector((state) => state.products)

  const filters = useMemo(() => searchParamsToFilters(searchParams), [searchParams])

  useEffect(() => {
    dispatch(fetchCategoriesThunk())
  }, [dispatch])

  useEffect(() => {
    dispatch(fetchProductsThunk({ pageSize: 12, ...filters }))
  }, [dispatch, filters])

  const applyFilters = (values: FilterValues) => {
    const nextParams = filtersToSearchParams({
      ...filters,
      ...values,
      page: 1,
    })
    setSearchParams(nextParams)
  }

  const handleSearch = (query: string) => {
    const nextParams = filtersToSearchParams({
      ...filters,
      query: query || undefined,
      page: 1,
    })
    setSearchParams(nextParams)
  }

  const handleCategoryClick = (categorySlug?: string) => {
    const nextParams = filtersToSearchParams({
      ...filters,
      category: categorySlug,
      page: 1,
    })
    setSearchParams(nextParams)
  }

  const handleReset = () => {
    setSearchParams(new URLSearchParams())
  }

  const currentPage = filters.page ?? 1
  const nextPage = Math.min(productsState.totalPages, currentPage + 1)
  const prevPage = Math.max(1, currentPage - 1)

  const renderPaginationButtons = () => {
    const buttons = []
    const totalPages = productsState.totalPages
    const maxVisible = 5
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2))
    let end = Math.min(totalPages, start + maxVisible - 1)

    if (end - start < maxVisible - 1) {
      start = Math.max(1, end - maxVisible + 1)
    }

    for (let i = start; i <= end; i++) {
      buttons.push(
        <button
          key={i}
          type="button"
          className={`${styles.paginationBtn} ${i === currentPage ? styles.paginationBtnActive : ''}`}
          onClick={() => setSearchParams(filtersToSearchParams({ ...filters, page: i }))}
        >
          {i}
        </button>
      )
    }
    return buttons
  }

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>
            <svg className={styles.eyebrowIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            </svg>
            Маркетплейс
          </span>
          <h1 className={styles.heroTitle}>Найдите всё, что нужно</h1>
          <p className={styles.heroSub}>
            Откройте для себя тысячи товаров по отличным ценам. Быстрая доставка и гарантия качества.
          </p>
          <div className={styles.searchWrapper}>
            <svg className={styles.searchIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              className={styles.searchInput}
              type="search"
              placeholder="Поиск товаров, брендов, категорий..."
              value={filters.query ?? ''}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>
        </div>
      </section>

      {categories.length > 0 && (
        <section className={styles.categoriesSection}>
          <h2 className={styles.sectionTitle}>Категории</h2>
          <div className={styles.categoriesGrid}>
            <div
              className={`${styles.categoryCard} ${!filters.category ? styles.categoryCardActive : ''}`}
              onClick={() => handleCategoryClick(undefined)}
            >
              <span className={styles.categoryIcon}>🏷️</span>
              <span className={styles.categoryName}>Все товары</span>
            </div>
            {categories.map((category) => (
              <div
                key={category.id}
                className={`${styles.categoryCard} ${filters.category === category.slug ? styles.categoryCardActive : ''}`}
                onClick={() => handleCategoryClick(category.slug)}
              >
                <span className={styles.categoryIcon}>
                  {getCategoryIcon(category.slug)}
                </span>
                <span className={styles.categoryName}>{category.name}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>Каталог</p>
          <h1>eCommerce Marketplace</h1>
          <p className={styles.sub}>Фильтруйте товары по цене, рейтингу и категории.</p>
        </div>
        <button
          type="button"
          className={styles.mobileFilterButton}
          onClick={() => setMobileFiltersOpen(true)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
          </svg>
          Фильтры
        </button>
      </div>

      <div className={styles.searchRow}>
        <SearchBar initialValue={filters.query ?? ''} onSearch={handleSearch} />
      </div>

      <div className={styles.layout}>
        <aside>
          <FilterPanel
            categories={categories}
            values={filters}
            onChange={applyFilters}
            onReset={handleReset}
            mobileOpen={mobileFiltersOpen}
            onCloseMobile={() => setMobileFiltersOpen(false)}
          />
        </aside>

        <section className={styles.catalog}>
          {productsState.status === 'loading' ? (
            <div className={styles.loading}>
              <div className={styles.loader} />
            </div>
          ) : null}
          {productsState.error ? <ErrorMessage message={productsState.error} /> : null}
          <ProductGrid products={productsState.items} />

          {productsState.totalPages > 1 && (
            <div className={styles.pagination}>
              <button
                type="button"
                className={styles.paginationBtn}
                disabled={currentPage <= 1}
                onClick={() =>
                  setSearchParams(filtersToSearchParams({ ...filters, page: prevPage }))
                }
              >
                ← Назад
              </button>
              {renderPaginationButtons()}
              <span className={styles.paginationInfo}>
                {currentPage} / {productsState.totalPages}
              </span>
              <button
                type="button"
                className={styles.paginationBtn}
                disabled={currentPage >= productsState.totalPages}
                onClick={() =>
                  setSearchParams(filtersToSearchParams({ ...filters, page: nextPage }))
                }
              >
                Вперёд →
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
