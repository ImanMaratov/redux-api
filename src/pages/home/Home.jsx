import Category from '../category/Category'
import Service from '../service/Service'
import ProductEki from '../productEki/ProductEki'
import "./Home.css"
function Home() {
	return (
		<div>
			<h2>Наши категория еды</h2>
			<Category />
			<h2>Наши сервисы</h2>
			<Service />
			<h2>Наши товары</h2>
			<ProductEki />
		</div>	
	)
}

export default Home
