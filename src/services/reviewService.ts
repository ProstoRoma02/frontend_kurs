import { apiClient } from '@/services/apiClient'
import { pickData } from '@/services/serviceUtils'
import type { Review } from '@/types/domain'
import { normalizeReview } from '@/utils/normalize'

interface CreateReviewPayload {
  productId: string
  rating: number
  comment: string
}

const parseReviewList = (raw: unknown): Review[] => {
  const source = pickData<unknown>(raw)
  const items = Array.isArray(source)
    ? source
    : (source as Record<string, unknown>).items ?? (source as Record<string, unknown>).results ?? []

  return Array.isArray(items) ? items.map(normalizeReview) : []
}

export const reviewService = {
  async createReview(payload: CreateReviewPayload): Promise<Review> {
    const response = await apiClient.post('/api/v1/reviews', payload)
    return normalizeReview(pickData(response.data))
  },

  async getProductReviews(productId: string): Promise<Review[]> {
    const response = await apiClient.get(`/api/v1/products/${productId}/reviews`)
    return parseReviewList(response.data)
  },
}
