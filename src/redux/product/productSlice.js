import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

let API = 'https://68ad5526a0b85b2f2cf2e707.mockapi.io/api/v1/services'

export const getService = createAsyncThunk(
	'get/service',
	async (_, thunkAPI) => {
		try {
			const res = await axios.get(API)
			return res.data
		} catch (error) {
			return thunkAPI.rejectWithValue(error.message)
		}
	}
)
const productSlice = createSlice({
	name: 'service',
	initialState: {
		list: [],
		loading: false,
		error: null,
	},
	reducers: {},
	extraReducers: builder => {
		builder
			.addCase(getService.pending, state => {
				state.loading = true
				state.error = null
			})
			.addCase(getService.fulfilled, (state, action) => {
				;(state.loading = false), (state.list = action.payload)
			})
			.addCase(getService.rejected, (state, action) => {
				state.loading = false
				state.error = action.payload
			})
	},
})

export default productSlice.reducer
