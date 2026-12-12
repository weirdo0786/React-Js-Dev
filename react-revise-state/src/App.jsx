import { useState } from 'react'
import './App.css'
import Counter from './Counter.jsx'
import LikeButton from './LikeButton.jsx'
import LudoBoard from './LudoBoard.jsx'
import TodoList from './TodoList.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1> State in React</h1>
      {/* <h1>Ludo Game</h1> */}
      {/* <Counter />
      <LikeButton /> */}
      {/* <LudoBoard /> */}
      <TodoList />
      
    </>
  )
}

export default App
