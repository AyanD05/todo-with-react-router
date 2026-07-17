import React from 'react'
import './Todo.css'
import { Link } from 'react-router-dom'

function Todo({ task, onDelete, index, showViewLink = true }) {
    
    return (
        <div className="todo">
            <input type="checkbox" />
            <h3>{task}</h3>
            {showViewLink && <Link className="view-link" to={`/task/${index}`}>View</Link>}
            <button className="delete" onClick={onDelete}>
                X
            </button>
        </div>
    )
}

export default Todo