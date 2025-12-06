import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

let API = 'https://www.themealdb.com/api/json/v1/1/lookup.php?i='

export const getDetailMeal = createAsyncThunk(
	'fetch/meal',
	async (id, thunkAPI) => {
		try {
			const res = await axios.get(`${API}${id}`)
			return res.data.meals[0]
			
		} catch (error) {
			return thunkAPI.rejectWithValue('Not Found 404')
		}
	}
)

const detailMealSlice = createSlice({
	name: 'detailmeal',
	initialState: {
		detailmeal: [],
		loading: false,
		error: null,
	},
	reducers: {},
	extraReducers: builder => {
		builder
			.addCase(getDetailMeal.pending, state => {
				state.loading = true
				state.error = null
			})
			.addCase(getDetailMeal.fulfilled, (state, action) => {
				state.loading = false
				state.detailmeal = action.payload
			})
			.addCase(getDetailMeal.rejected, (state, action) => {
				state.loading = false
				state.error = action.payload
			})
	},
})

export default detailMealSlice.reducer
