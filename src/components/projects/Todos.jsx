import React from 'react'
import { useState } from 'react'
import "./Todos.css"
const Todos = () => {

    const [todos, setTodos] = useState([]);
    const [input, setInput] = useState("");


    const handleSubmit = () => {

        if (input.trim() === "") {
            return;
        }

        setTodos((todos) => {
            return todos.concat({
                text: input,
                id: Date.now(),
            });
        });

        setInput("");
    };

    const removeTodo = (id) => setTodos(todos => todos.filter((t) => t.id !== id))


    return (
        <div className='container'>

            <h1>Todos List</h1>

            <input type="text"
                placeholder='New Todo'
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />


            <button onClick={handleSubmit}>Submit</button>

            <ul className='todos-list'>

                {todos.map((todo) => (
                    <li className='todo'
                        key={todo.id}>
                        <span>{todo.text}</span>

                        <button className='close' onClick={() => removeTodo(todo.id)}>
                            X
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Todos