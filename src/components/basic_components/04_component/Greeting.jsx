import React from 'react'

const Greeting = () => {
    const greet = "Welcome to react series";
    const date = new Date();
  return (
    <div>
        <h1>{greet}</h1>
        <h2>Date:{date.getDate()}</h2>
    </div>
  )
}

export default Greeting