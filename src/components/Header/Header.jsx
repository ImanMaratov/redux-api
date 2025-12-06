import { Link } from 'react-router-dom'
import './Header.css'

function Header() {
	return (
		<div className='header'>
			<Link to={'/'}>Home</Link>
			<Link to={'/service'}>Service</Link>
			<Link to={'/category'}>Category</Link>
			<Link to={'/producteki'}>Product</Link>
		</div>
	)
}

export default Header
