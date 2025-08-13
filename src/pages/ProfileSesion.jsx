import React from 'react'
import Login from '../components/Login'

const ProfileSesion = ({ onLogin }) => {
  return (
    <div>
      <h1>Inicia sesion en twitter</h1>
      <Login onLogin={onLogin} />
    </div>
  )
}

export default ProfileSesion
