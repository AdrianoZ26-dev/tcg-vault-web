import { Link, useLocation } from 'react-router-dom'

// Aviso para quien no tiene sesión. Después de entrar, vuelve a la página en la que estaba
export default function LoginPrompt({ action }) {
  const { pathname } = useLocation()
  return <p><Link to="/entrar" state={{ from: pathname }}>Entra en tu cuenta</Link> para {action}.</p>
}
