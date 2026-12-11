import { useState } from 'react'
export default function Counter() {
  
    const [count, setCount] = useState(0)
    function increment() {
        setCount(count + 1)
        // setCount(count + 2)
    }

  return (
    <>
    <h3>Count = {count}</h3>
    <button onClick={increment}>Increment</button>
     </>
  )
}

