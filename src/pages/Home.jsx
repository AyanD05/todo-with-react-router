import React from 'react'
import './Home.css'
import Todo from '../components/Todo'
import { useNavigate, useOutletContext } from 'react-router-dom'
function Home() {

    const { tasks, setTasks } = useOutletContext()
    const navigate = useNavigate()
    const addTask = () => {
        navigate('/task')
    }
    return (
        <div className="home">
            <h1>My Todo App</h1>

            {tasks.map((task, index) => (
                <Todo
                    key={index}
                    index={index}
                    task={task}
                    onDelete={() => setTasks(tasks.filter((_, i) => i !== index))}
                />
            ))}
            <button onClick={addTask} className='add-task'>Add Task</button>
        </div>
    )
}

export default Home