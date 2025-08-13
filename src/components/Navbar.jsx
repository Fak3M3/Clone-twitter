import { NavLink } from 'react-router-dom'

const Navbar = ({ user, onLogout }) => {
  return (
    <nav className='Navbar'>
      <div className='nav-left'>
        <ul>
          {user
            ? (
              <>
                <li><NavLink to='/home'>Home</NavLink></li>
                <li><NavLink to={`/profile/${user}`}>Perfil</NavLink></li>
              </>
              )
            : (
              <li><NavLink to='/'>Inicio</NavLink></li>
              )}
        </ul>
      </div>

      <div className='nav-right'>
        {user
          ? (
            <button onClick={onLogout} className='btn-logout'>Cerrar sesión</button>
            )
          : (
            <NavLink to='/login'>
              <button className='btn-logout'>Registrarse</button>
            </NavLink>
            )}
      </div>
    </nav>

  )
}

export default Navbar
