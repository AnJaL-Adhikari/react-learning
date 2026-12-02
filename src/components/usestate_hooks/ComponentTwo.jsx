import React from 'react'

const ComponentTwo = ({ onClickSubHandler }) => {

    const handleDecrement = () => onClickSubHandler()

    return (
        <div>
            <button onClick={handleDecrement}>Decrement</button>
        </div>
    )
}

export default ComponentTwo