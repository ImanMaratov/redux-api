import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { getCategory } from '../../redux/category/СategorySlice'
import './Category.css'

function Category() {
	const { category, loading, error } = useSelector(state => state.category)

	const dispatch = useDispatch() 	
	useEffect(() => {
		dispatch(getCategory())
	}, [dispatch])

	console.log(category);
	

	if (loading) return <p>loading...</p>
	if (error) return <p>Error! {error}</p>

	return (
		<div className='container2'>
			{category?.map(meal => (
				<Link
					to={`/fooddetail/${meal.strCategory}`}
					key={meal.idCategory}
					className='card2'
				>
					<img src={meal.strCategoryThumb} alt='' />
					<h1>{meal.strCategory}</h1>
					<p>{meal.strCategoryDescription}</p>
				</Link>
			))}
		</div>
	)
}

export default Category
