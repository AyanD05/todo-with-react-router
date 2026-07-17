import React from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import './Login.css'

function Login() {
    const navigate = useNavigate()
    const location = useLocation()
    const isAuthenticated = Boolean(localStorage.getItem('token'))
    const from = location.state?.from?.pathname || '/'

    const handleLogin = () => {
        localStorage.setItem('token', 'logged-in')
        navigate(from, { replace: true })
    }

    if (isAuthenticated) {
        return <Navigate to="/" replace />
    }

    return (
        <div className="login-page">
            <div className="login-card">
                <h1>My Todo App</h1>
                <p>Press the button to enter the app.</p>
                <button className="login-button" onClick={handleLogin}>Login</button>
            </div>
        </div>
    )
}

export default Login