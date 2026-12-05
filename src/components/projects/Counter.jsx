import React from 'react'
import {useState} from 'react'
import "./Counter.css"
const Counter = () => {

  const [count , setCount] =  useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);

  return (
    <div>
        <div className='counter-container'>
            <h1>{count}</h1>
        </div>

        <div className="btn-container">
            <button onClick={increment}>+</button>
            <button onClick={decrement}>-</button>
        </div>
    </div>
  )
}

export default Counter