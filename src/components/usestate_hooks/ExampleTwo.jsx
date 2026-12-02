import React from 'react'
import {useState} from 'react'

const ExampleTwo = () => {

    const [randomNumber , setRandomNumber] = useState( () => Math.floor(Math.random() * 100) + 1);

    const handleNewNumber = () => {
        const newNumber = Math.floor(Math.random() * 100) + 1 ;
        setRandomNumber(newNumber)
    }
  return ( 
    <div>
        <h1>Random Number : {randomNumber}</h1>
        <button onClick={handleNewNumber}>Generate New Number</button>
    </div>
  )
}

export default ExampleTwo