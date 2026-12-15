import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="wrap page">
      <h1>Esta página no existe</h1>
      <p><Link to="/">Volver al resumen</Link></p>
    </main>
  )
}
