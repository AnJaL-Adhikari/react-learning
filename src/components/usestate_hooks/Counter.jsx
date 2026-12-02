import React from 'react'
import {useState} from 'react'
const Counter = () => {

    const [count , setCount] = useState(0);

 const handleAdd = () => {
    setCount(count + 1)
 }
 const handleSub= () => {
    setCount(count - 1)
 }

  return (
    <div>
        <h1>Count: {count}</h1>
        <button onClick={handleAdd}>+</button>
        <button onClick={handleSub}>-</button>
    </div>
  )
}

export default Counter