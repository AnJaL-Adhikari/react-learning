import React from 'react'
import {useState} from 'react'

const Series = () => {

    const [series , setSeries] = useState({
        title : "Loki",
        rating : 8
    })

    const handleChange = () => setSeries({...series, rating : 9})

  return (
    <div>
        <h1>Series: {series.title}</h1>
        <h2>Rating: {series.rating}</h2>
        <button onClick={handleChange}>Change Rating</button>
    </div>
  )
}

export default Series