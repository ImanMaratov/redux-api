import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"

const API = "https://www.themealdb.com/api/json/v1/1/filter.php?c="

export const getFoodDetail = createAsyncThunk(
  "food/detail",
  async (categoryName, thunkAPI) => {
    try {
      const res = await axios.get(`${API}${categoryName}`)
      if (!res.data.meals) {
        return thunkAPI.rejectWithValue("No meals found in this category")
      }
      return res.data.meals 
    } catch (error) {
      return thunkAPI.rejectWithValue("Not Found 404")
    }
  }
)

const foodDetailSlice = createSlice({
  name: "foodDetail",
  initialState: {
    detail: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getFoodDetail.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(getFoodDetail.fulfilled, (state, action) => {
        state.loading = false
        state.detail = action.payload
      })
      .addCase(getFoodDetail.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        state.detail = []
      })
  }
})

export default foodDetailSlice.reducer
