import { Provider } from 'react-redux'
import { RouterProvider } from 'react-router-dom'
import { myRouter } from './router'
import { myStore } from './store'

function App() {
	return (
		<>
			<Provider store={myStore}>
				<RouterProvider router={myRouter} />
			</Provider>
		</>
	)
}

export default App
