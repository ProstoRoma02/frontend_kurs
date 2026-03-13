import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

import { cartService } from '@/services/cartService'
import type { Cart } from '@/types/domain'
import { getErrorMessage } from '@/utils/error'

interface CartState {
  cart: Cart
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  mutationStatus: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialState: CartState = {
  cart: {
    items: [],
    total: 0,
    currency: 'RUB',
  },
  status: 'idle',
  mutationStatus: 'idle',
  error: null,
}

export const fetchCartThunk = createAsyncThunk('cart/fetch', async (_, { rejectWithValue }) => {
  try {
    return await cartService.getCart()
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, 'Не удалось загрузить корзину'))
  }
})

export const addCartItemThunk = createAsyncThunk(
  'cart/addItem',
  async (payload: { productId: string; quantity: number }, { rejectWithValue }) => {
    try {
      return await cartService.addCartItem(payload)
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Не удалось добавить товар в корзину'))
    }
  },
)

export const removeCartItemThunk = createAsyncThunk(
  'cart/removeItem',
  async (id: string, { rejectWithValue }) => {
    try {
      return await cartService.removeCartItem(id)
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Не удалось удалить товар из корзины'))
    }
  },
)

export const updateCartItemQtyThunk = createAsyncThunk(
  'cart/updateQty',
  async (payload: { id: string; quantity: number }, { rejectWithValue }) => {
    try {
      return await cartService.updateCartItemQty(payload)
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Не удалось обновить количество товара'))
    }
  },
)

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    clearCart(state) {
      state.cart = {
        items: [],
        total: 0,
        currency: state.cart.currency || 'RUB',
      }
      state.status = 'idle'
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCartThunk.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchCartThunk.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.cart = action.payload
      })
      .addCase(fetchCartThunk.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload as string
      })
      .addCase(addCartItemThunk.pending, (state) => {
        state.mutationStatus = 'loading'
      })
      .addCase(addCartItemThunk.fulfilled, (state, action) => {
        state.mutationStatus = 'succeeded'
        state.cart = action.payload
      })
      .addCase(addCartItemThunk.rejected, (state, action) => {
        state.mutationStatus = 'failed'
        state.error = action.payload as string
      })
      .addCase(removeCartItemThunk.pending, (state) => {
        state.mutationStatus = 'loading'
      })
      .addCase(removeCartItemThunk.fulfilled, (state, action) => {
        state.mutationStatus = 'succeeded'
        state.cart = action.payload
      })
      .addCase(removeCartItemThunk.rejected, (state, action) => {
        state.mutationStatus = 'failed'
        state.error = action.payload as string
      })
      .addCase(updateCartItemQtyThunk.pending, (state) => {
        state.mutationStatus = 'loading'
      })
      .addCase(updateCartItemQtyThunk.fulfilled, (state, action) => {
        state.mutationStatus = 'succeeded'
        state.cart = action.payload
      })
      .addCase(updateCartItemQtyThunk.rejected, (state, action) => {
        state.mutationStatus = 'failed'
        state.error = action.payload as string
      })
  },
})

export const { clearCart } = cartSlice.actions
export default cartSlice.reducer
