import React from 'react'


/*

const App = () => {

  const [count , setCount] = useState(0);

  return (
    <div>
      <ComponentOne count={count} onClickAddHandler={() => setCount(count + 1)} />
      <ComponentTwo count={count} onClickSubHandler={() => setCount(count - 1)} />
    </div>
  )
}

*/


const ComponentOne = ({ count, onClickAddHandler }) => {

    const handleIncrement = () => onClickAddHandler();
    return (
        <div>
            <p>Count : {count}</p>
            <button onClick={handleIncrement}>Increment</button>
        </div>
    )
}

export default ComponentOne