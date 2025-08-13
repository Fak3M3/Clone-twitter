import { AppRoutes } from './routes/AppRoutes'
import { BrowserRouter } from 'react-router-dom'
import Navbar from './components/Navbar'
import './App.css'
import React, { useState, useEffect } from 'react'

function App () {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user')
    return savedUser ? JSON.parse(savedUser) : null
  })

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user))
    }
  }, [user])

  const login = (username) => {
    setUser({ username })
  }
  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  return (
    <div className='container'>
      <BrowserRouter>
        <Navbar user={user} onLogin={login} onLogout={logout} />
        <AppRoutes user={user} onLogin={login} />
      </BrowserRouter>
    </div>
  )
}

export default App
