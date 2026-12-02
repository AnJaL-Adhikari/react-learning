import React from 'react'

function handleMove(){
    alert("Mouse moved event fired!")
}
const Move = () => {
  return (
    <div onMouseMove={handleMove}>
        <h1>Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis repudiandae labore, aut ratione error, asperiores dolores rerum voluptate ex facilis porro. Pariatur fugiat temporibus minima eum quas at nulla in maxime doloribus vel sunt magni dolore aliquam animi excepturi nisi facere, dicta reiciendis rerum facilis mollitia, aspernatur ex quibusdam? Accusantium.</h1>
    </div>
  )
}

export default Move