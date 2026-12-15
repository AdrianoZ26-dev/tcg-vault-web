// Mensaje de carga o de error, igual en todas las páginas
export default function StateMessage({ loading, error, onRetry }) {
  if (loading) return <p className="state wrap">Cargando…</p>
  if (!error) return null

  return (
    <div className="state wrap" role="alert">
      <p>{error}</p>
      {onRetry && <button type="button" className="button" onClick={onRetry}>Reintentar</button>}
    </div>
  )
}
