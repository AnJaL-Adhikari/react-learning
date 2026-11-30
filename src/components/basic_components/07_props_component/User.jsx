import React from 'react'


/*

const App = () => {
  return (
    <User
      name="Anjal"
      age={22}
      isMarried={false}
      hobbies={["Coding", " Sleeping", " Singing"]}
      img="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400" />
  )
}


 */
const User = () => {
  return (
    <div>
    
      <img src={img} alt="Image" width={400} />
      <h1>Name: {name}</h1>
      <h1>Age: {age}</h1>
      <h1>Is married: {isMarried}</h1>
      <h1>Hobbies: {hobbies}</h1>
    </div>
    
  )
}

export default User