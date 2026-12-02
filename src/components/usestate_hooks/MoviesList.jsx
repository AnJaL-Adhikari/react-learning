import React from 'react'
import {useState} from 'react'
const MoviesList = () => {

   const [movies , setMovies] =  useState([
        {id:"1" ,title:"Superman"},
        {id:"2" ,title:"Spiderman"},
        {id:"3" ,title:"Captain America"}
    ])

    const handleUpdate = () => {
        setMovies(
            movies.map(
                (m) => (m.id === "1" ? {...movies, title:"Hulk"} : m)
            )
        )
    }

  return (
    <div>
        {movies.map(
            (m) => (
                <li>{m.title}</li>
            )
        )}
        <button onClick={handleUpdate}>Update movie</button>
    </div>
  )
}

export default MoviesList