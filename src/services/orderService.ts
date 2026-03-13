import { apiClient } from '@/services/apiClient'
import { pickData } from '@/services/serviceUtils'
import type { Order, OrderAddress, OrderStatus } from '@/types/domain'
import { normalizeOrder } from '@/utils/normalize'

interface CreateOrderPayload {
  address: OrderAddress
  deliveryMethod: string
  promoCode?: string
}

interface UpdateStatusPayload {
  id: string
  status: OrderStatus
}

const parseOrderList = (raw: unknown): Order[] => {
  const source = pickData<unknown>(raw)
  const items = Array.isArray(source)
    ? source
    : (source as Record<string, unknown>).items ?? (source as Record<string, unknown>).results ?? []

  return Array.isArray(items) ? items.map(normalizeOrder) : []
}

export const orderService = {
  async createOrder(payload: CreateOrderPayload): Promise<Order> {
    const response = await apiClient.post('/api/v1/orders', payload)
    return normalizeOrder(pickData(response.data))
  },

  async getOrders(): Promise<Order[]> {
    const response = await apiClient.get('/api/v1/orders')
    return parseOrderList(response.data)
  },

  async getOrderById(id: string): Promise<Order> {
    const response = await apiClient.get(`/api/v1/orders/${id}`)
    return normalizeOrder(pickData(response.data))
  },

  async updateOrderStatus(payload: UpdateStatusPayload): Promise<Order> {
    const response = await apiClient.patch(`/api/v1/orders/${payload.id}`, {
      status: payload.status,
    })
    return normalizeOrder(pickData(response.data))
  },
}
