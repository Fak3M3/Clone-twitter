import React from 'react'
import { Link } from 'react-router-dom'

const Home = ({ user }) => {
  return (
    <div className='page-content'>
      <h1>Bienvenido a twitter</h1>
      {user && (
        <div>
          <p>Hola, {user.username}!</p>
        </div>
      )}
    </div>
  )
}

export default Home
