import React from 'react'
import { useEffect } from 'react'
const BasicEffect = () => {

    useEffect(() => {
        console.log("BasicEffect component mounted")
    },[])

  return (
    <div>Check the console to see the message</div>
  )
}

export default BasicEffect