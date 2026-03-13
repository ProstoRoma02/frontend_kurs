import type { PaginatedResponse } from '@/types/api'

const asRecord = (value: unknown): Record<string, unknown> => (value as Record<string, unknown>) ?? {}

export const pickData = <T>(raw: unknown): T => {
  const source = asRecord(raw)
  const directData = source.data as T | undefined
  if (directData !== undefined) {
    return directData
  }
  return raw as T
}

export const toPaginated = <T>(raw: unknown): PaginatedResponse<T> => {
  const source = asRecord(raw)
  const nestedData = asRecord(source.data)
  const itemsSource = (Array.isArray(source.items)
    ? source.items
    : Array.isArray(nestedData.items)
      ? nestedData.items
      : Array.isArray(source.results)
        ? source.results
        : Array.isArray(nestedData.results)
          ? nestedData.results
          : []) as T[]

  const total = Number(source.total ?? nestedData.total ?? itemsSource.length) || itemsSource.length
  const page = Number(source.page ?? nestedData.page ?? 1) || 1
  const pageSize = Number(source.pageSize ?? nestedData.pageSize ?? itemsSource.length) || itemsSource.length
  const totalPages =
    Number(source.totalPages ?? nestedData.totalPages ?? Math.ceil(total / Math.max(pageSize, 1))) || 1

  return {
    items: itemsSource,
    total,
    page,
    pageSize,
    totalPages,
  }
}
