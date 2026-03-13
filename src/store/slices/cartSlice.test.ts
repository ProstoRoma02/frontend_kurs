import { describe, expect, it } from 'vitest'

import cartReducer, { clearCart, fetchCartThunk } from '@/store/slices/cartSlice'
import type { Cart } from '@/types/domain'

const cartFixture: Cart = {
  items: [
    {
      id: 'item-1',
      productId: 'p-1',
      title: 'Ноутбук',
      price: 100000,
      quantity: 1,
      imageUrl: '',
    },
  ],
  total: 100000,
  currency: 'RUB',
}

describe('cartSlice', () => {
  it('fills cart on fetchCart fulfilled', () => {
    const state = cartReducer(undefined, fetchCartThunk.fulfilled(cartFixture, '', undefined))
    expect(state.cart.items).toHaveLength(1)
    expect(state.cart.total).toBe(100000)
    expect(state.status).toBe('succeeded')
  })

  it('clears cart', () => {
    const loadedState = cartReducer(undefined, fetchCartThunk.fulfilled(cartFixture, '', undefined))
    const clearedState = cartReducer(loadedState, clearCart())
    expect(clearedState.cart.items).toHaveLength(0)
    expect(clearedState.cart.total).toBe(0)
  })
})
