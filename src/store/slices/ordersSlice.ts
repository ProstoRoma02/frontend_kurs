import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

import { orderService } from '@/services/orderService'
import type { Order, OrderAddress, OrderStatus } from '@/types/domain'
import { getErrorMessage } from '@/utils/error'

interface OrdersState {
  items: Order[]
  selectedOrder: Order | null
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  createStatus: 'idle' | 'loading' | 'succeeded' | 'failed'
  updateStatus: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialState: OrdersState = {
  items: [],
  selectedOrder: null,
  status: 'idle',
  createStatus: 'idle',
  updateStatus: 'idle',
  error: null,
}

export const fetchOrdersThunk = createAsyncThunk('orders/fetch', async (_, { rejectWithValue }) => {
  try {
    return await orderService.getOrders()
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, 'Не удалось загрузить заказы'))
  }
})

export const fetchOrderByIdThunk = createAsyncThunk(
  'orders/fetchById',
  async (id: string, { rejectWithValue }) => {
    try {
      return await orderService.getOrderById(id)
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Не удалось загрузить заказ'))
    }
  },
)

export const createOrderThunk = createAsyncThunk(
  'orders/create',
  async (
    payload: {
      address: OrderAddress
      deliveryMethod: string
      promoCode?: string
    },
    { rejectWithValue },
  ) => {
    try {
      return await orderService.createOrder(payload)
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Не удалось оформить заказ'))
    }
  },
)

export const updateOrderStatusThunk = createAsyncThunk(
  'orders/updateStatus',
  async (payload: { id: string; status: OrderStatus }, { rejectWithValue }) => {
    try {
      return await orderService.updateOrderStatus(payload)
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Не удалось обновить статус заказа'))
    }
  },
)

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrdersThunk.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchOrdersThunk.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchOrdersThunk.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload as string
      })
      .addCase(fetchOrderByIdThunk.fulfilled, (state, action) => {
        state.selectedOrder = action.payload
      })
      .addCase(createOrderThunk.pending, (state) => {
        state.createStatus = 'loading'
      })
      .addCase(createOrderThunk.fulfilled, (state, action) => {
        state.createStatus = 'succeeded'
        state.items = [action.payload, ...state.items]
      })
      .addCase(createOrderThunk.rejected, (state, action) => {
        state.createStatus = 'failed'
        state.error = action.payload as string
      })
      .addCase(updateOrderStatusThunk.pending, (state) => {
        state.updateStatus = 'loading'
      })
      .addCase(updateOrderStatusThunk.fulfilled, (state, action) => {
        state.updateStatus = 'succeeded'
        state.items = state.items.map((order) => (order.id === action.payload.id ? action.payload : order))
        if (state.selectedOrder?.id === action.payload.id) {
          state.selectedOrder = action.payload
        }
      })
      .addCase(updateOrderStatusThunk.rejected, (state, action) => {
        state.updateStatus = 'failed'
        state.error = action.payload as string
      })
  },
})

export default ordersSlice.reducer
