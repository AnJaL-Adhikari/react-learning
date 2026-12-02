import React from 'react'
import { useState } from 'react'


const FriendList = () => {

    const [friends, setFriends] = useState(["Loki", "Sylvie", "Mobius", "Miss Minutes"])

    const handleAdd = () => setFriends([...friends, "He Who Remains"]);

    const handleRemove = () => setFriends(friends.filter((f) => f !== "He Who Remains"));

    const handleUpdate = () => {
        setFriends(
            friends.map(
                (f) => f === "He Who Remains" ? "Villian" : f
            )
        )
    }

    return (
        <div>
            {friends.map((f) => (
                <li key={Math.random()}>{f} </li>
            ))}
            <button onClick={handleAdd}>Add He Who Remains</button>
            <button onClick={handleRemove}>Remove He Who Remains</button>
            <button onClick={handleUpdate}>Update He Who Remains</button>
        </div>
    )
}

export default FriendList