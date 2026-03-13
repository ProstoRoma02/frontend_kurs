import { apiClient } from '@/services/apiClient'
import { pickData } from '@/services/serviceUtils'
import type { AdminStats, Product, User, UserRole } from '@/types/domain'
import { normalizeAdminStats, normalizeProduct, normalizeUser } from '@/utils/normalize'

interface ChangeRolePayload {
  userId: string
  role: UserRole
}

interface BlockUserPayload {
  userId: string
  isBlocked: boolean
}

interface ModerateProductPayload {
  productId: string
  isPublished: boolean
}

const parseUsers = (raw: unknown): User[] => {
  const source = pickData<unknown>(raw)
  const items = Array.isArray(source)
    ? source
    : (source as Record<string, unknown>).items ?? (source as Record<string, unknown>).results ?? []

  return Array.isArray(items) ? items.map(normalizeUser) : []
}

const parseProducts = (raw: unknown): Product[] => {
  const source = pickData<unknown>(raw)
  const items = Array.isArray(source)
    ? source
    : (source as Record<string, unknown>).items ?? (source as Record<string, unknown>).results ?? []

  return Array.isArray(items) ? items.map(normalizeProduct) : []
}

export const adminService = {
  async getUsers(): Promise<User[]> {
    const response = await apiClient.get('/api/v1/admin/users')
    return parseUsers(response.data)
  },

  async changeUserRole(payload: ChangeRolePayload): Promise<User> {
    const response = await apiClient.patch(`/api/v1/admin/users/${payload.userId}/role`, {
      role: payload.role,
    })
    return normalizeUser(pickData(response.data))
  },

  async blockUser(payload: BlockUserPayload): Promise<User> {
    const response = await apiClient.patch(`/api/v1/admin/users/${payload.userId}/block`, {
      isBlocked: payload.isBlocked,
    })
    return normalizeUser(pickData(response.data))
  },

  async moderateProduct(payload: ModerateProductPayload): Promise<Product> {
    const response = await apiClient.patch(`/api/v1/products/${payload.productId}`, {
      isPublished: payload.isPublished,
    })
    return normalizeProduct(pickData(response.data))
  },

  async getModerationQueue(): Promise<Product[]> {
    const response = await apiClient.get('/api/v1/products', {
      params: { moderationStatus: 'pending' },
    })
    return parseProducts(response.data)
  },

  async getStats(): Promise<AdminStats> {
    const response = await apiClient.get('/api/v1/admin/stats')
    return normalizeAdminStats(pickData(response.data))
  },
}
