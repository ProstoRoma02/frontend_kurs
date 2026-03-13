import { apiClient } from '@/services/apiClient'
import { pickData, toPaginated } from '@/services/serviceUtils'
import type { PaginatedResponse, ProductFilters } from '@/types/api'
import type { Product } from '@/types/domain'
import { normalizeProduct } from '@/utils/normalize'

interface ProductPayload {
  title: string
  description: string
  price: number
  categoryId: string
  stock?: number
  images?: string[]
}

const toProductList = (raw: unknown): PaginatedResponse<Product> => {
  const paginated = toPaginated<unknown>(raw)
  return {
    ...paginated,
    items: paginated.items.map(normalizeProduct),
  }
}

export const productService = {
  async getProducts(filters: ProductFilters = {}): Promise<PaginatedResponse<Product>> {
    const response = await apiClient.get('/api/v1/products', { params: filters })
    return toProductList(response.data)
  },

  async searchProducts(query: string): Promise<PaginatedResponse<Product>> {
    const response = await apiClient.get('/api/v1/search', { params: { query } })
    return toProductList(response.data)
  },

  async getProductById(id: string): Promise<Product> {
    const response = await apiClient.get(`/api/v1/products/${id}`)
    return normalizeProduct(pickData(response.data))
  },

  async createProduct(payload: ProductPayload): Promise<Product> {
    const response = await apiClient.post('/api/v1/products', payload)
    return normalizeProduct(pickData(response.data))
  },

  async updateProduct(id: string, payload: Partial<ProductPayload>): Promise<Product> {
    const response = await apiClient.patch(`/api/v1/products/${id}`, payload)
    return normalizeProduct(pickData(response.data))
  },

  async deleteProduct(id: string): Promise<void> {
    await apiClient.delete(`/api/v1/products/${id}`)
  },
}
