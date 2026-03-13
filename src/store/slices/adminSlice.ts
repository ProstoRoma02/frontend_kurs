import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

import { adminService } from '@/services/adminService'
import type { AdminStats, Product, User, UserRole } from '@/types/domain'
import { getErrorMessage } from '@/utils/error'

interface AdminState {
  users: User[]
  moderationQueue: Product[]
  stats: AdminStats | null
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  mutationStatus: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialState: AdminState = {
  users: [],
  moderationQueue: [],
  stats: null,
  status: 'idle',
  mutationStatus: 'idle',
  error: null,
}

export const fetchUsersThunk = createAsyncThunk('admin/fetchUsers', async (_, { rejectWithValue }) => {
  try {
    return await adminService.getUsers()
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, 'Не удалось загрузить пользователей'))
  }
})

export const changeUserRoleThunk = createAsyncThunk(
  'admin/changeUserRole',
  async (payload: { userId: string; role: UserRole }, { rejectWithValue }) => {
    try {
      return await adminService.changeUserRole(payload)
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Не удалось изменить роль'))
    }
  },
)

export const blockUserThunk = createAsyncThunk(
  'admin/blockUser',
  async (payload: { userId: string; isBlocked: boolean }, { rejectWithValue }) => {
    try {
      return await adminService.blockUser(payload)
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Не удалось изменить статус пользователя'))
    }
  },
)

export const fetchModerationQueueThunk = createAsyncThunk(
  'admin/fetchModeration',
  async (_, { rejectWithValue }) => {
    try {
      return await adminService.getModerationQueue()
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Не удалось загрузить очередь модерации'))
    }
  },
)

export const moderateProductThunk = createAsyncThunk(
  'admin/moderateProduct',
  async (payload: { productId: string; isPublished: boolean }, { rejectWithValue }) => {
    try {
      return await adminService.moderateProduct(payload)
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Не удалось изменить статус товара'))
    }
  },
)

export const fetchAdminStatsThunk = createAsyncThunk(
  'admin/fetchStats',
  async (_, { rejectWithValue }) => {
    try {
      return await adminService.getStats()
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Не удалось загрузить статистику'))
    }
  },
)

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsersThunk.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchUsersThunk.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.users = action.payload
      })
      .addCase(fetchUsersThunk.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload as string
      })
      .addCase(changeUserRoleThunk.pending, (state) => {
        state.mutationStatus = 'loading'
      })
      .addCase(changeUserRoleThunk.fulfilled, (state, action) => {
        state.mutationStatus = 'succeeded'
        state.users = state.users.map((user) => (user.id === action.payload.id ? action.payload : user))
      })
      .addCase(changeUserRoleThunk.rejected, (state, action) => {
        state.mutationStatus = 'failed'
        state.error = action.payload as string
      })
      .addCase(blockUserThunk.pending, (state) => {
        state.mutationStatus = 'loading'
      })
      .addCase(blockUserThunk.fulfilled, (state, action) => {
        state.mutationStatus = 'succeeded'
        state.users = state.users.map((user) => (user.id === action.payload.id ? action.payload : user))
      })
      .addCase(blockUserThunk.rejected, (state, action) => {
        state.mutationStatus = 'failed'
        state.error = action.payload as string
      })
      .addCase(fetchModerationQueueThunk.fulfilled, (state, action) => {
        state.moderationQueue = action.payload
      })
      .addCase(moderateProductThunk.fulfilled, (state, action) => {
        state.moderationQueue = state.moderationQueue.map((product) =>
          product.id === action.payload.id ? action.payload : product,
        )
      })
      .addCase(fetchAdminStatsThunk.fulfilled, (state, action) => {
        state.stats = action.payload
      })
  },
})

export default adminSlice.reducer
