import React from 'react'
import { Link } from 'react-router-dom'

const Inicio = () => {
  return (
    <div className='page-content'>
      <h1>Twitter</h1>
      <p>Cominicate con todo el mundo y expresa lo que sientes en el</p>
      <Link to='/login' className='btn-back'>Registrate</Link>
    </div>
  )
}

export default Inicio
