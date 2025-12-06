import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { getProductEki } from '../../redux/productEki/productEki'
import './ProductEki.css'

function ProductEki() {
	const { productEki, loading, error } = useSelector(state => state.producteki)

	const dispatch = useDispatch()

	useEffect(() => {
		dispatch(getProductEki())
	}, [dispatch])

	if (loading) return <p>Loading...</p>
	if (error) return <p>Error: {error}</p>

	return (
		<div className='eki-container'>
			{productEki.map(item => (
	
					<div key={item.id} className='eki-card'>
						<img className='eki-img' src={item.images?.[0]} alt={item.title} />

						<div className='eki-content'>
							<h2 className='eki-title'>{item.title}</h2>
							<p className='eki-price'>${item.price}</p>

							<p className='eki-desc'>{item.description}</p>

							<div className='eki-category'>
								<span>Category:</span> <b>{item.category?.name}</b>
							</div>
						</div>
					</div>

			))}
		</div>
	)
}

export default ProductEki
