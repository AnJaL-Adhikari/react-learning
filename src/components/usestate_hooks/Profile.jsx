import React from 'react'
import {useState} from 'react'
const Profile = () => {

    const [profileInfo , setProfileInfo] = useState({
        name : "Loki" ,
        age : 1050
    })

    const handleUpdateName = () => setProfileInfo({...profileInfo, name:"Loki Laufeyson"})
    const handleUpdateAge = () => setProfileInfo({...profileInfo, age:50})
  return (
    <div>
        <h1>Name: {profileInfo.name}</h1>
        <h1>Age: {profileInfo.age}</h1>
        <button onClick={handleUpdateName}>Update Name</button>
        <button onClick={handleUpdateAge}>Update Age</button>
    </div>
  )
}

export default Profile