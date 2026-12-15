import { Fragment } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.js'
import Avatar from './Avatar.jsx'
import Logo from './Logo.jsx'

export default function Layout() {
  const { user, isAdmin } = useAuth()

  return (
    <>
      <header className="header">
        <div className="header__inner wrap">
          <Logo />
          <nav className="nav" aria-label="Principal">
            <NavLink to="/" end>Resumen</NavLink>
            <NavLink to="/expansiones">Expansiones</NavLink>
            <NavLink to="/cartas">Cartas</NavLink>
            <NavLink to="/importar">Importar</NavLink>
            {isAdmin && <NavLink to="/usuarios">Usuarios</NavLink>}
            {user ? (
              <NavLink to="/perfil" className="nav__user">
                <Avatar name={user.displayName} imageUrl={user.avatarUrl} />
                {user.displayName}
              </NavLink>
            ) : (
              <NavLink to="/entrar">Entrar</NavLink>
            )}
          </nav>
        </div>
      </header>
      {/* Aquí se pinta la página de la ruta actual */}
      {/* key: al entrar o salir se vuelve a cargar la página, porque la colección es otra */}
      <Fragment key={user?.id ?? 'guest'}><Outlet /></Fragment>
    </>
  )
}
