import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import App from './App'

const router = createBrowserRouter([
	{
		path: '/',
		element: <App />,
		children: [
			{
				path: 'about',
				element: <div>About</div>,
			},
			{
				path: 'shop',
				element: <div>Shop</div>,
			},
		],
	},
])

const container = document.getElementById('root')
const root = createRoot(container!)
root.render(<RouterProvider router={router} />)
