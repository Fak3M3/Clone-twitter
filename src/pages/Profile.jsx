import React from 'react'

const Profile = ({ user }) => {
  return (
    <div className='page-content'>
      <h1>Perfil de usuario</h1>
      {user && <p>Nombre de usuario: {user.username}</p>}
    </div>
  )
}

export default Profile
