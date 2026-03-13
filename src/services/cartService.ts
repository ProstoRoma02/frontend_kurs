import { apiClient } from '@/services/apiClient'
import { pickData } from '@/services/serviceUtils'
import type { Cart } from '@/types/domain'
import { normalizeCart } from '@/utils/normalize'

interface AddCartItemPayload {
  productId: string
  quantity: number
}

interface UpdateCartItemPayload {
  id: string
  quantity: number
}

export const cartService = {
  async getCart(): Promise<Cart> {
    const response = await apiClient.get('/api/v1/cart')
    return normalizeCart(pickData(response.data))
  },

  async addCartItem(payload: AddCartItemPayload): Promise<Cart> {
    const response = await apiClient.post('/api/v1/cart/items', payload)
    return normalizeCart(pickData(response.data))
  },

  async removeCartItem(id: string): Promise<Cart> {
    const response = await apiClient.delete(`/api/v1/cart/items/${id}`)
    return normalizeCart(pickData(response.data))
  },

  async updateCartItemQty(payload: UpdateCartItemPayload): Promise<Cart> {
    const response = await apiClient.patch(`/api/v1/cart/items/${payload.id}`, {
      quantity: payload.quantity,
    })
    return normalizeCart(pickData(response.data))
  },
}
