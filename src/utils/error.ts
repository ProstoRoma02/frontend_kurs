import type { AxiosError } from 'axios'

import type { ApiError } from '@/types/api'

export const getErrorMessage = (error: unknown, fallback = 'Произошла ошибка') => {
  if (typeof error === 'string') {
    return error
  }

  const axiosError = error as AxiosError<{ message?: string; error?: string }>
  const apiMessage = axiosError.response?.data?.message ?? axiosError.response?.data?.error
  if (apiMessage) {
    return apiMessage
  }

  if (error instanceof Error && error.message) {
    return error.message
  }

  return fallback
}

export const toApiError = (error: unknown): ApiError => {
  const axiosError = error as AxiosError<{ message?: string }>
  return {
    message: getErrorMessage(error),
    statusCode: axiosError.response?.status,
    details: axiosError.response?.data ?? null,
  }
}
