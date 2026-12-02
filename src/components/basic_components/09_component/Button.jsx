import React from 'react'


const handleClick = () => {
    alert(Math.round(Math.random() * 10))
}
const Button = () => {
  return (
    <div>
        <button onClick={handleClick}>Click</button>
    </div>
  )
}

export default Button