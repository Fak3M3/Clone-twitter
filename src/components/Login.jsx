import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('')
  const navigate = useNavigate()

  const handleSubmint = (e) => {
    e.preventDefault()
    onLogin(username)
    navigate('/home')
  }

  return (
    <div className='form-group'>
      <form onSubmit={handleSubmint}>
        <input
          type='text'
          placeholder='Ingresa un nombre de usuario'
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button className='btn-logout' type='submint'>Iniciar sesion</button>
      </form>
    </div>
  )
}
export default Login
