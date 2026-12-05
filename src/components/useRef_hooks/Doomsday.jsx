import React from 'react'
import { useRef } from 'react'
const Doomsday = () => {

   const inputElement =  useRef(null);

   const focusInput = () => {
    inputElement.current.focus();
    inputElement.current.value = "Doomsday";
   }

  return (
    <div>
        <input type="text" ref={inputElement} />
        <button onClick={() => focusInput()}>Focus and Write Doomsday</button>
    </div>
  )
}

export default Doomsday