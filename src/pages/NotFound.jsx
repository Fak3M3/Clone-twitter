import React from 'react'
import { Link } from 'react-router-dom'
import image404 from '../assets/image404.png'

const NotFound = () => {
  return (
    <div>
      <h1>Solicitud no encontrada</h1>
      <p>Por favor regresa a la página principal</p>
      <img src={image404} alt='--' className='not-found-image' />
      <Link to='/' className='btn-back'>Inicio</Link>
    </div>
  )
}

export default NotFound
