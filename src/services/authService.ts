import { apiClient } from '@/services/apiClient'
import { pickData } from '@/services/serviceUtils'
import type { AuthResponse } from '@/types/api'
import type { User } from '@/types/domain'
import { normalizeUser } from '@/utils/normalize'

interface Credentials {
  email: string
  password: string
}

interface RegisterPayload extends Credentials {
  name: string
}

const normalizeAuthResponse = (raw: unknown): AuthResponse<User> => {
  const source = (pickData<Record<string, unknown>>(raw) ?? {}) as Record<string, unknown>
  const token = (source.token ?? source.accessToken ?? '') as string
  const user = normalizeUser(source.user ?? source.profile ?? {})
  return { token, user }
}

export const authService = {
  async login(payload: Credentials): Promise<AuthResponse<User>> {
    const response = await apiClient.post('/api/v1/auth/login', payload)
    return normalizeAuthResponse(response.data)
  },

  async register(payload: RegisterPayload): Promise<AuthResponse<User>> {
    const response = await apiClient.post('/api/v1/auth/register', payload)
    return normalizeAuthResponse(response.data)
  },

  async logout(): Promise<void> {
    await apiClient.post('/api/v1/auth/logout')
  },
}
