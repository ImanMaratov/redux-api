import { createBrowserRouter } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Category from './pages/category/Category'
import FoodDetail from './pages/foodDetail/FoodDetail'
import Home from './pages/home/Home'
import ProductEki from './pages/productEki/ProductEki'
import Service from './pages/service/Service'
import DetailMeal from './pages/detailMeal/DetailMeal'

export const myRouter = createBrowserRouter([
	{
		path: '/',
		element: <Layout />,
		children: [
			{
				path: '/',
				element: <Home />,
			},
			{
				path: '/service',
				element: <Service />,
			},
			{
				path: '/category',
				element: <Category />,
			},
			{
				path: '/producteki',
				element: <ProductEki />,
			},
			{
				path: '/fooddetail/:id',
				element: <FoodDetail />,
			},
			{
				path:"/meal/:id",
				element:<DetailMeal/>
			}
		],
	},
])
