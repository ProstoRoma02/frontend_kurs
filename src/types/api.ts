export interface ApiError {
  message: string
  statusCode?: number
  details?: unknown
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export interface AuthResponse<TUser> {
  token: string
  user: TUser
}

export interface ProductFilters {
  query?: string
  category?: string
  minPrice?: number
  maxPrice?: number
  rating?: number
  page?: number
  pageSize?: number
}
