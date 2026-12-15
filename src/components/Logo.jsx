import { Link } from 'react-router-dom'

export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="TCG Vault, inicio">
      <span className="logo__pack">TCG</span>
      VAULT
    </Link>
  )
}
