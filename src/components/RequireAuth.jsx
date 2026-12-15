import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.js'

// Sin sesión manda al login, y recuerda a qué página se quería entrar.
// Con admin, además, solo deja pasar a los administradores
export default function RequireAuth({ children, admin = false }) {
  const { user, isAdmin } = useAuth()
  const { pathname } = useLocation()
  if (!user) return <Navigate to="/entrar" state={{ from: pathname }} replace />
  if (admin && !isAdmin) return <Navigate to="/" replace />
  return children
}
