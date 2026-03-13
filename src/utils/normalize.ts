import type {
  AdminStats,
  Cart,
  CartItem,
  Category,
  Order,
  Product,
  Review,
  User,
  UserRole,
} from '@/types/domain'

const asRecord = (value: unknown): Record<string, unknown> => (value as Record<string, unknown>) ?? {}

const pickString = (value: unknown, fallback = '') => (typeof value === 'string' ? value : fallback)

const pickNumber = (value: unknown, fallback = 0) =>
  typeof value === 'number' && Number.isFinite(value) ? value : fallback

const ensureRole = (value: unknown): UserRole => {
  if (value === 'customer' || value === 'seller' || value === 'admin') {
    return value
  }
  return 'guest'
}

const createId = () => {
  if (typeof globalThis.crypto !== 'undefined' && typeof globalThis.crypto.randomUUID === 'function') {
    return globalThis.crypto.randomUUID()
  }

  return Math.random().toString(36).slice(2, 10)
}

export const normalizeUser = (input: unknown): User => {
  const source = asRecord(input)
  return {
    id: pickString(source.id, pickString(source._id, createId())),
    name: pickString(source.name, pickString(source.fullName, 'Пользователь')),
    email: pickString(source.email),
    role: ensureRole(source.role),
    isBlocked: Boolean(source.isBlocked),
    phone: pickString(source.phone),
    avatarUrl: pickString(source.avatarUrl, pickString(source.avatar)),
  }
}

export const normalizeCategory = (input: unknown): Category => {
  const source = asRecord(input)
  return {
    id: pickString(source.id, pickString(source._id, createId())),
    name: pickString(source.name, 'Без категории'),
    slug: pickString(source.slug),
  }
}

export const normalizeProduct = (input: unknown): Product => {
  const source = asRecord(input)
  const rawImages = Array.isArray(source.images) ? source.images : [source.image]
  const images = rawImages.filter((image): image is string => typeof image === 'string' && image.length > 0)
  return {
    id: pickString(source.id, pickString(source._id, createId())),
    title: pickString(source.title, pickString(source.name, 'Товар')),
    description: pickString(source.description),
    price: pickNumber(source.price),
    rating: pickNumber(source.rating),
    images,
    categoryId: pickString(source.categoryId, pickString(source.category, '')),
    categoryName: pickString(source.categoryName),
    sellerId: pickString(source.sellerId),
    stock: pickNumber(source.stock, 0),
    isPublished: source.isPublished === undefined ? true : Boolean(source.isPublished),
  }
}

export const normalizeReview = (input: unknown): Review => {
  const source = asRecord(input)
  return {
    id: pickString(source.id, pickString(source._id, createId())),
    productId: pickString(source.productId),
    userId: pickString(source.userId),
    userName: pickString(source.userName, pickString(source.authorName, 'Покупатель')),
    rating: pickNumber(source.rating),
    comment: pickString(source.comment, pickString(source.text)),
    createdAt: pickString(source.createdAt, new Date().toISOString()),
  }
}

export const normalizeCartItem = (input: unknown): CartItem => {
  const source = asRecord(input)
  return {
    id: pickString(source.id, pickString(source._id, createId())),
    productId: pickString(source.productId),
    title: pickString(source.title, pickString(source.productTitle, 'Товар')),
    imageUrl: pickString(source.imageUrl, pickString(source.image)),
    price: pickNumber(source.price),
    quantity: pickNumber(source.quantity, 1),
  }
}

export const normalizeCart = (input: unknown): Cart => {
  const source = asRecord(input)
  const rawItems = Array.isArray(source.items) ? source.items : []
  const items = rawItems.map(normalizeCartItem)
  const total =
    pickNumber(source.total, NaN) ||
    items.reduce((acc, item) => acc + item.price * item.quantity, 0)
  return {
    items,
    total,
    currency: pickString(source.currency, 'RUB'),
  }
}

export const normalizeOrder = (input: unknown): Order => {
  const source = asRecord(input)
  const rawItems = Array.isArray(source.items) ? source.items : []
  const address = asRecord(source.address)
  return {
    id: pickString(source.id, pickString(source._id, createId())),
    items: rawItems.map(normalizeCartItem),
    total: pickNumber(source.total),
    currency: pickString(source.currency, 'RUB'),
    status: pickString(source.status, 'pending') as Order['status'],
    createdAt: pickString(source.createdAt, new Date().toISOString()),
    address: {
      city: pickString(address.city),
      street: pickString(address.street),
      building: pickString(address.building),
      postalCode: pickString(address.postalCode),
    },
    deliveryMethod: pickString(source.deliveryMethod, 'standard'),
    promoCode: pickString(source.promoCode),
  }
}

export const normalizeAdminStats = (input: unknown): AdminStats => {
  const source = asRecord(input)
  return {
    totalOrders: pickNumber(source.totalOrders),
    totalUsers: pickNumber(source.totalUsers),
    totalProducts: pickNumber(source.totalProducts),
    activeSellers: pickNumber(source.activeSellers),
  }
}
