import React, { useState } from 'react'

const Count = () => {

    const [count, setCount] = useState(0);
    const increment = () => setCount(count + 1)

    return (
        <div>
            <h1>Count : {count}</h1>
            <button onClick={increment}>Increment the count by 1</button>
            <button onClick={() => setCount(count - 1)}>Decrement the count by 1</button>
        </div>
    )
}

export default Count