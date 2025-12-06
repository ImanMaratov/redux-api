import { configureStore } from '@reduxjs/toolkit'
import aboutReducer from './redux/about/aboutSlice'
import categoryReducer from './redux/category/СategorySlice'
import detailMealReducer from './redux/detailMeal/detailMeal'
import foodDetailReducer from './redux/foodDetail/foodDetailSlice'
import productReducer from './redux/product/productSlice'
import productEkiReducer from './redux/productEki/productEki'
export const myStore = configureStore({
	reducer: {
		count: aboutReducer,
		product: productReducer,
		producteki: productEkiReducer,
		category: categoryReducer,
		foodDetail: foodDetailReducer,
		detailmeal: detailMealReducer,
	},
})
