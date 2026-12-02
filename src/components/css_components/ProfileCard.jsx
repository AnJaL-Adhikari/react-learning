import React from 'react'

const ProfileCard = () => {

    const styles = {
        backgroundColor : "lightgrey",
        padding : "15px",
        borderRadius : "8px",
        color : "red",

    }

  return (
    <div style={styles}>
        <h1>Profile Card</h1>
        <p>This is the description of the profile card.</p>
    </div>
  )
}

export default ProfileCard