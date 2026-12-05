import React from 'react'
import { useRef } from 'react'
const FocusInput = () => {

    const inputRef = useRef(null);

    const focusInputField = () => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    }


    return (
        <div>
            <input type="text" ref={inputRef} placeholder="Click the button to focus" />
            <button onClick={focusInputField} >Focus Input</button>
        </div>
    )
}

export default FocusInput