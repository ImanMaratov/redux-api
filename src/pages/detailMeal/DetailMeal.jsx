import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { getDetailMeal } from '../../redux/detailMeal/detailMeal'
import './DetailMeal.css'
function DetailMeal() {
	const { id } = useParams()
	const dispatch = useDispatch()
	const { detailmeal, loading, error } = useSelector(state => state.detailmeal)
	useEffect(() => {
		dispatch(getDetailMeal(id))
	}, [dispatch, id])

	console.log(detailmeal)

	if (loading) return <p>loading...</p>
	if (error) return <p>Error! {error}</p>

	return (
		<div className='detail-meal-container'>
			{' '}
			<img
				className='detail-meal-img'
				src={detailmeal.strMealThumb}
				alt=''
			/>{' '}
			<h1 className='detail-meal-title'>{detailmeal.strMeal}</h1>{' '}
			<h3 className='detail-meal-category'>{detailmeal.strCategory}</h3>{' '}
			<span className='detail-meal-area'>{detailmeal.strArea}</span>{' '}
			<p className='detail-meal-instructions'>{detailmeal.strInstructions}</p>{' '}
		</div>
	)
}

export default DetailMeal
