import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getService } from '../../redux/product/productSlice'
import './Service.css'
function Service() {
	const { list, loading, error } = useSelector(state => state.product)

	const dispatch = useDispatch()
	useEffect(() => {
		dispatch(getService())
	}, [dispatch])
	if (loading) {
		return <p>loading...</p>
	}
	if (error) {
		return <p>Error!{error} </p>
	}
	return (
		<>
			<div className='container'>
				{list.map(item => (
					<div key={item.id} className='card'>
						<img style={{ width: '300px' }} src={item.image} alt='' />
						<img style={{ width: '300px' }} src={item.avatar} alt='' />
						<h1>Имя: {item.name} </h1>
						<span>Адрес: {item.address} </span>
						<h4>Категория: {item.category} </h4>
						<p>Цена: {item.price}</p>
					</div>
				))}
			</div>
		</>
	)
}

export default Service
