export type UserRole = 'guest' | 'customer' | 'seller' | 'admin'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  isBlocked?: boolean
  phone?: string
  avatarUrl?: string
}

export interface Category {
  id: string
  name: string
  slug?: string
}

export interface Product {
  id: string
  title: string
  description: string
  price: number
  rating: number
  images: string[]
  categoryId: string
  categoryName?: string
  sellerId?: string
  stock?: number
  isPublished?: boolean
}

export interface Review {
  id: string
  productId: string
  userId: string
  userName: string
  rating: number
  comment: string
  createdAt: string
}

export interface CartItem {
  id: string
  productId: string
  title: string
  imageUrl?: string
  price: number
  quantity: number
}

export interface Cart {
  items: CartItem[]
  total: number
  currency: string
}

export type OrderStatus = 'pending' | 'processing' | 'paid' | 'shipped' | 'delivered' | 'cancelled'

export interface OrderAddress {
  city: string
  street: string
  building: string
  postalCode: string
}

export interface Order {
  id: string
  items: CartItem[]
  total: number
  currency: string
  status: OrderStatus
  createdAt: string
  address: OrderAddress
  deliveryMethod: string
  promoCode?: string
}

export interface AdminStats {
  totalOrders: number
  totalUsers: number
  totalProducts: number
  activeSellers: number
}
