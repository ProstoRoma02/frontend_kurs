import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

import { reviewService } from '@/services/reviewService'
import type { Review } from '@/types/domain'
import { getErrorMessage } from '@/utils/error'

interface ReviewsState {
  byProduct: Record<string, Review[]>
  statusByProduct: Record<string, 'idle' | 'loading' | 'succeeded' | 'failed'>
  createStatus: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialState: ReviewsState = {
  byProduct: {},
  statusByProduct: {},
  createStatus: 'idle',
  error: null,
}

export const fetchReviewsThunk = createAsyncThunk(
  'reviews/fetch',
  async (productId: string, { rejectWithValue }) => {
    try {
      const data = await reviewService.getProductReviews(productId)
      return { productId, data }
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Не удалось загрузить отзывы'))
    }
  },
)

export const createReviewThunk = createAsyncThunk(
  'reviews/create',
  async (payload: { productId: string; rating: number; comment: string }, { rejectWithValue }) => {
    try {
      return await reviewService.createReview(payload)
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Не удалось отправить отзыв'))
    }
  },
)

const reviewsSlice = createSlice({
  name: 'reviews',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchReviewsThunk.pending, (state, action) => {
        state.statusByProduct[action.meta.arg] = 'loading'
      })
      .addCase(fetchReviewsThunk.fulfilled, (state, action) => {
        state.statusByProduct[action.payload.productId] = 'succeeded'
        state.byProduct[action.payload.productId] = action.payload.data
      })
      .addCase(fetchReviewsThunk.rejected, (state, action) => {
        state.statusByProduct[action.meta.arg] = 'failed'
        state.error = action.payload as string
      })
      .addCase(createReviewThunk.pending, (state) => {
        state.createStatus = 'loading'
      })
      .addCase(createReviewThunk.fulfilled, (state, action) => {
        state.createStatus = 'succeeded'
        const productId = action.payload.productId
        const existing = state.byProduct[productId] ?? []
        state.byProduct[productId] = [action.payload, ...existing]
      })
      .addCase(createReviewThunk.rejected, (state, action) => {
        state.createStatus = 'failed'
        state.error = action.payload as string
      })
  },
})

export default reviewsSlice.reducer
