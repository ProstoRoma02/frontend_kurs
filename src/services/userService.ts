import { apiClient } from '@/services/apiClient'
import { pickData } from '@/services/serviceUtils'
import type { User } from '@/types/domain'
import { normalizeUser } from '@/utils/normalize'

interface UpdateProfilePayload {
  name?: string
  phone?: string
  avatarUrl?: string
}

export const userService = {
  async getMe(): Promise<User> {
    const response = await apiClient.get('/api/v1/users/me')
    return normalizeUser(pickData(response.data))
  },

  async updateMe(payload: UpdateProfilePayload): Promise<User> {
    const response = await apiClient.patch('/api/v1/users/me', payload)
    return normalizeUser(pickData(response.data))
  },
}
