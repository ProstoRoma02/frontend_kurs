import { describe, expect, it } from 'vitest'

import { filtersToSearchParams, searchParamsToFilters } from '@/utils/query'

describe('query utils', () => {
  it('converts search params to filters with number fields', () => {
    const params = new URLSearchParams('query=laptop&minPrice=100&rating=4&page=2')
    const filters = searchParamsToFilters(params)

    expect(filters).toEqual({
      query: 'laptop',
      minPrice: 100,
      rating: 4,
      page: 2,
    })
  })

  it('converts filters back to URL params', () => {
    const params = filtersToSearchParams({
      query: 'phone',
      maxPrice: 1000,
      page: 1,
    })

    expect(params.get('query')).toBe('phone')
    expect(params.get('maxPrice')).toBe('1000')
    expect(params.get('page')).toBe('1')
  })
})
