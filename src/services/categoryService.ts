import { apiClient } from '@/services/apiClient'
import { pickData } from '@/services/serviceUtils'
import type { Category } from '@/types/domain'
import { normalizeCategory } from '@/utils/normalize'

interface CategoryPayload {
  name: string
  slug?: string
}

const parseCategoryList = (raw: unknown): Category[] => {
  const source = pickData<unknown>(raw)
  const items = Array.isArray(source)
    ? source
    : (source as Record<string, unknown>).items ?? (source as Record<string, unknown>).results ?? []

  return Array.isArray(items) ? items.map(normalizeCategory) : []
}

export const categoryService = {
  async getCategories(): Promise<Category[]> {
    const response = await apiClient.get('/api/v1/categories')
    return parseCategoryList(response.data)
  },

  async createCategory(payload: CategoryPayload): Promise<Category> {
    const response = await apiClient.post('/api/v1/categories', payload)
    return normalizeCategory(pickData(response.data))
  },

  async updateCategory(id: string, payload: Partial<CategoryPayload>): Promise<Category> {
    const response = await apiClient.patch(`/api/v1/categories/${id}`, payload)
    return normalizeCategory(pickData(response.data))
  },

  async deleteCategory(id: string): Promise<void> {
    await apiClient.delete(`/api/v1/categories/${id}`)
  },
}
