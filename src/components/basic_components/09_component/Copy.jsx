import React from 'react'


const handleCopy = () => {
    alert("Stop copying my content!")
}
const Copy = () => {

    return (
        <div onCopy={handleCopy}>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rerum esse voluptatem nobis magnam ad. Quaerat sunt, corrupti soluta odit minus explicabo delectus doloremque a, beatae fuga mollitia tempora minima dolor.</p>
        </div>
    )
}

export default Copy