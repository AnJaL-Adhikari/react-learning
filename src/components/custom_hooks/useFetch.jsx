import React from 'react'
import { useState , useEffect } from 'react'
const useFetch = (url) => {
    const [data , setData] = useState(null);

    useEffect(() => {
        fetch(url)
        .then((res) => res.json())
        .then((data) => setData(data));
    },[])

  return [data];
}

export default useFetch


// App.jsx

/*

import React from 'react'
import Timer from './useRef_hooks/Timer'
import useFetch from './custom_hooks/useFetch'

const App = () => {
  
  const [data] = useFetch("https://jsonplaceholder.typicode.com/todos")

  return (
    <div>

    {data && 
    data.map((item) => {
      return <p key={item.id}>{item.title}</p>
    })
    }


    </div>
  )
}

export default App


*/