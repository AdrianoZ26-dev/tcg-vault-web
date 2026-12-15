import { useState } from 'react'
import { toast } from 'sonner'
import Avatar from '../components/Avatar.jsx'
import StateMessage from '../components/StateMessage.jsx'
import { useAuth } from '../context/AuthContext.js'
import { useAsync } from '../hooks/useAsync.js'
import { deleteUser, getUsers, updateUserRole } from '../services/userService.js'
import { GAMES, ROLES } from '../utils/labels.js'

export default function Users() {
  const { user: me } = useAuth()
  const { data, loading, error, reload } = useAsync(getUsers)
  const [search, setSearch] = useState('')

  const text = search.trim().toLowerCase()
  const users = data ?? []
  const found = users.filter((user) => `${user.username} ${user.displayName}`.toLowerCase().includes(text))
  const admins = users.filter((user) => user.role === 'ADMIN').length

  const handleRole = async (user, role) => {
    try {
      await updateUserRole(user.id, role)
      toast.success(`${user.displayName} ahora es ${ROLES[role].toLowerCase()}`)
      reload()
    } catch (err) {
      toast.error(err.message)
    }
  }

  const handleDelete = async (user) => {
    if (!window.confirm(`¿Borrar la cuenta de ${user.displayName}? No se puede deshacer.`)) return
    try {
      await deleteUser(user.id)
      toast.success(`Cuenta de ${user.displayName} borrada`)
      reload()
    } catch (err) {
      toast.error(err.message)
    }
  }

  return (
    <main>
      <div className="band">
        <div className="wrap import-head">
          <h1>Usuarios</h1>
          {data && <p>{users.length} en total, {admins} con permisos de administrador.</p>}
        </div>
      </div>
      <div className="wrap page">
        <StateMessage loading={loading} error={error} onRetry={reload} />
        {data && !error && (
          <>
            <div className="form users-search">
              <label>
                Buscar usuario
                <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} />
              </label>
            </div>
            {found.length === 0 && <p>No hay ningún usuario con ese nombre.</p>}
            <ul className="users">
              {found.map((user) => (
                <li key={user.id} data-mat={user.mat}>
                  <Avatar name={user.displayName} imageUrl={user.avatarUrl} />
                  <div className="users__text">
                    <strong>{user.displayName}</strong>
                    <span className="muted">@{user.username}, {GAMES[user.favoriteGame]}</span>
                  </div>
                  {user.id === me.id ? (
                    <span className="role">{ROLES[user.role]} (tú)</span>
                  ) : (
                    <div className="users__actions form">
                      <select
                        aria-label={`Rol de ${user.displayName}`}
                        value={user.role}
                        onChange={(event) => handleRole(user, event.target.value)}
                      >
                        {Object.entries(ROLES).map(([role, label]) => <option key={role} value={role}>{label}</option>)}
                      </select>
                      <button
                        type="button"
                        className="button button--outline"
                        aria-label={`Borrar a ${user.displayName}`}
                        onClick={() => handleDelete(user)}
                      >
                        Borrar
                      </button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </main>
  )
}
