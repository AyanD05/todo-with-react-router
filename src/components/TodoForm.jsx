import React from 'react'
import './Todo.css'
import { useNavigate, useOutletContext } from 'react-router-dom'

function TodoForm() {
    const navigate = useNavigate()
    const { setTasks } = useOutletContext()
    const addTask = (e) => {
        e.preventDefault()
        const taskInput = e.target.elements.task.value
        if (taskInput.trim()) {
            setTasks((currentTasks) => [...currentTasks, taskInput])
            e.target.elements.task.value = ''
            navigate('/')
        }
    }
    return (
        <form className="todo" onSubmit={addTask}>
            <input type="text" placeholder="Enter a new task" className="task" name="task"/>
            <button className='addtaskbutton' type="submit">✔</button>
        </form>
    )
}

export default TodoForm