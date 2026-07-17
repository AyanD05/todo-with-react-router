import React from 'react'
import { useOutletContext, useParams } from 'react-router-dom'
import Todo from '../components/Todo'

function TodoView() {
    const { tasks } = useOutletContext()
    const { taskIndex } = useParams()
    const index = Number(taskIndex)
    const task = tasks[index]

    if (task === undefined) {
        return <div className="home">Task not found</div>
    }

    return (
        <div className="home">
            <Todo task={task} index={index} showViewLink={false} />
        </div>
    )
}

export default TodoView