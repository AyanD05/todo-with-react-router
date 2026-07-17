import React, { useState } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'

function App() {
  const location = useLocation()
  console.log(localStorage.getItem('token'))
  const isAuthenticated = Boolean(localStorage.getItem('token'))
  const [tasks, setTasks] = useState(['Learn HTML'])

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return (
    <Outlet context={{ tasks, setTasks }} />
  )
}

export default App