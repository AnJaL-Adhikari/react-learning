import React, { useState } from 'react'

const TodoList = () => {

    const [todos, setTodos] = useState([])

    const [inputValue, setInputValue] = useState("");


    const handleSubmit = e => {
        e.preventDefault()

        if (inputValue.trim()) {
            setTodos([...todos, inputValue])
            setInputValue('')
        }
    }

    const handleChange = e => {

        setInputValue(e.target.value)
    }

    return (
        <div>
            <h1>Todo List</h1>

            <form>

                <input type="text" value={inputValue} onChange={handleChange} placeholder='Add a new todo' />
                <button onClick={handleSubmit}>Add Todo</button>

            </form>

            <ul>
                {todos.map((todo, index) => (
                    <li key={index}>{todo}</li>
                ))}
            </ul>

        </div>
    )
}

export default TodoList