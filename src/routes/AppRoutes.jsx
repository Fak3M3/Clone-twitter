import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import RequireAuth from '../auth/RequireAuth'
import NotFound from '../pages/NotFound'
import Login from '../pages/ProfileSesion'
import Profile from '../pages/Profile'
import Inicio from '../pages/Inicio'

export const AppRoutes = ({ user, onLogin }) => {
  return (
    <Routes>
      <Route path='/' element={<Inicio />} />
      <Route path='/login' element={<Login onLogin={onLogin} />} />
      <Route path='/home' element={<RequireAuth user={user}><Home user={user} /></RequireAuth>} />
      <Route path='/profile/:user' element={<RequireAuth user={user}><Profile user={user} /></RequireAuth>} />
      <Route path='*' element={<NotFound />} />
    </Routes>
  )
}
