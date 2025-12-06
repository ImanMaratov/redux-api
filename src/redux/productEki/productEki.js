import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

let API = 'https://api.escuelajs.co/api/v1/products'

export const getProductEki = createAsyncThunk(
	'get/producteki',
	async (_, thunkAPI) => {
		try {
			const res = await axios.get(API)
			return res.data
		} catch (error) {
			return thunkAPI.rejectWithValue('404 Nout Found 404')
		}
	}
)

const productEkiSlice = createSlice({
	name: 'productEki',
	initialState: {
		productEki: [],
		loading: false,
		error: null,
	},
	reducers: {},
	extraReducers: builder => {
		builder
			.addCase(getProductEki.pending, state => {
				state.loading = true
				state.error = null
			})
			.addCase(getProductEki.fulfilled, (state, action) => {
				state.loading = false
				state.productEki = action.payload // ← вот правильный код
			})
			.addCase(getProductEki.rejected, (state, action) => {
				state.loading = false
				state.error = action.payload
			})
	},
})

export default productEkiSlice.reducer
