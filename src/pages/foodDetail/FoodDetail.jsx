import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import { getFoodDetail } from '../../redux/foodDetail/foodDetailSlice'
import './FoodDetail.css'

function FoodDetail() {
	const { detail, loading, error } = useSelector(state => state.foodDetail)
	const dispatch = useDispatch()
	const { id } = useParams()

	useEffect(() => {
		if (id) dispatch(getFoodDetail(id))
	}, [dispatch, id])

	if (loading) return <p>Loading...</p>
	if (error) return <p>{error}</p>

	console.log(detail)

	return (
		<div className='food-detail'>
			<div>
				{detail?.map(item => (
					<div key={item.idMeal}>
						<Link to={`/meal/${item.idMeal}`}>
							<img src={item.strMealThumb} alt='' />
							<h1>{item.strMeal}</h1>
						</Link>
					</div>
				))}
			</div>
		</div>
	)
}

export default FoodDetail
