import { useState } from 'react'
import { Outlet } from 'react-router'
import s from './App.module.scss'

const App = () => {
	const [counter, setCounter] = useState(0)
	return (
		<div>
			<div className={s.values}>{counter}</div>
			<button className={s.button} onClick={() => setCounter(counter + 1)}>
				<span>+</span>
			</button>
			<button onClick={() => setCounter(counter - 1)}>-</button>
			<Outlet />
		</div>
	)
}

export default App
