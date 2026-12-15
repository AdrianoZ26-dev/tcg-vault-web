import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { setOnSessionExpired, setToken } from '../services/apiClient.js'
import { getProfile, loginUser, logoutUser, registerUser, updateProfile } from '../services/authService.js'
import { AuthContext } from './AuthContext.js'

const STORAGE_KEY = 'tcg-vault-session'

// La sesión { token, user } se guarda en el navegador para no tener que entrar cada vez
function readSession() {
  try {
    const session = JSON.parse(localStorage.getItem(STORAGE_KEY))
    setToken(session?.token ?? null)
    return session
  } catch {
    return null
  }
}

export default function AuthProvider({ children }) {
  const [session, setSession] = useState(readSession)
  const user = session?.user ?? null
  const isAdmin = user?.role === 'ADMIN'
  const mat = user?.mat ?? 'YELLOW'

  const saveSession = (next) => {
    setToken(next?.token ?? null)
    if (next) localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    else localStorage.removeItem(STORAGE_KEY)
    setSession(next)
  }

  // Al abrir la web comprobamos que la sesión sigue valiendo y traemos el perfil, por si ha cambiado el rol
  useEffect(() => {
    setOnSessionExpired(() => {
      saveSession(null)
      toast.error('Tu sesión ha caducado. Vuelve a entrar.', { id: 'session-expired' })
    })
    // Si la API está apagada no cerramos la sesión: cada página ya avisa del error
    if (readSession()) {
      getProfile()
        .then((profile) => {
          const current = readSession()
          if (current) saveSession({ ...current, user: profile })
        })
        .catch(() => {})
    }
  }, [])

  // El tapete del usuario cambia los colores de toda la web (ver _themes.scss)
  useEffect(() => {
    document.documentElement.dataset.mat = mat
  }, [mat])

  const login = async (data) => saveSession(await loginUser(data))
  const register = async (data) => saveSession(await registerUser(data))
  const saveProfile = async (profile) => saveSession({ ...session, user: await updateProfile(profile) })
  const logout = async () => {
    // Aunque la API falle, en este navegador se cierra la sesión
    await logoutUser().catch(() => {})
    saveSession(null)
  }

  return (
    <AuthContext.Provider value={{ user, isAdmin, login, register, logout, saveProfile }}>
      {children}
    </AuthContext.Provider>
  )
}
