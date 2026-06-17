import { createSlice } from '@reduxjs/toolkit'

const getItemPrice = item => item.discont_price ?? item.price
const calculateTotal = items => items.reduce((sum, item) => sum + getItemPrice(item) * item.quantity, 0)

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    total: 0
  },
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload
      const existingItem = state.items.find(item => item.id === product.id)

      if (existingItem) {
        existingItem.quantity += product.quantity ?? 1
      } else {
        state.items.push({ ...product, quantity: product.quantity ?? 1 })
      }

      state.total = calculateTotal(state.items)
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload)
      state.total = calculateTotal(state.items)
    },
    updateQuantity: (state, action) => {
      const item = state.items.find(item => item.id === action.payload.id)

      if (item) {
        item.quantity = Math.max(1, item.quantity + action.payload.delta)
      }

      state.total = calculateTotal(state.items)
    },
    clearCart: state => {
      state.items = []
      state.total = 0
    }
  }
})

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions
export default cartSlice.reducer
