import { Navigate } from 'react-router-dom'
import React from 'react'

const RequireAuth = ({ user, children }) => {
  return user ? children : <Navigate to='/' replace />
}

export default RequireAuth
