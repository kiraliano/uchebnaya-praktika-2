import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3333'

export const fetchAllProducts = createAsyncThunk(
  'products/fetchAll',
  async () => {
    const res = await fetch(`${API_URL}/products/all`)
    if (!res.ok) throw new Error('Failed to fetch products')
    return res.json()
  }
)

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null
  },
  reducers: {
    resetProducts: state => {
      state.status = 'idle'
      state.items = []
    }
  },
  extraReducers: builder => {
    builder
      .addCase(fetchAllProducts.pending, state => {
        state.status = 'loading'
      })
      .addCase(fetchAllProducts.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchAllProducts.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
  }
})

export const { resetProducts } = productsSlice.actions
export default productsSlice.reducer
