import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import ExpansionForm from '../components/ExpansionForm.jsx'
import ExpansionPack from '../components/ExpansionPack.jsx'
import StateMessage from '../components/StateMessage.jsx'
import { useAuth } from '../context/AuthContext.js'
import { useCards } from '../hooks/useCards.js'
import { useExpansions } from '../hooks/useExpansions.js'
import { deleteExpansion } from '../services/expansionService.js'
import { formatDate } from '../utils/format.js'
import { GAMES } from '../utils/labels.js'

export default function Expansions() {
  const { isAdmin } = useAuth()
  const { expansions, loading, error, reload } = useExpansions()
  const { cards } = useCards()

  // Expansión que se está editando, o null si el formulario es para crear
  const [editing, setEditing] = useState(null)
  const side = useRef(null)

  const handleEdit = (expansion) => {
    setEditing(expansion)
    // En el móvil el formulario queda debajo de la lista
    side.current.scrollIntoView({ block: 'nearest' })
  }

  const handleSaved = () => {
    setEditing(null)
    reload()
  }

  const handleDelete = async (expansion) => {
    if (!window.confirm(`¿Borrar ${expansion.name}?`)) return
    try {
      await deleteExpansion(expansion.id)
      toast.success(`${expansion.name} borrada`)
      setEditing(null)
      reload()
    } catch (err) {
      // Si la expansión tiene cartas, la API responde 409
      toast.error(err.message)
    }
  }

  return (
    <main>
      <div className="band"><h1 className="wrap band__title">Expansiones</h1></div>
      <StateMessage loading={loading} error={error} onRetry={reload} />
      {!loading && !error && (
        <div className="wrap page columns">
          <ul className="columns__main expansions">
            {expansions.map((expansion) => {
              const ownCards = cards.filter((card) => card.expansionId === expansion.id)
              return (
                <li key={expansion.id}>
                  <ExpansionPack expansion={expansion} imageUrl={ownCards[0]?.imageUrl} />
                  <div className="expansions__text">
                    <h2>{expansion.name}</h2>
                    <p className="muted">
                      {GAMES[expansion.game]}, {formatDate(expansion.releaseDate)}<br />
                      {ownCards.length} cartas registradas, {expansion.totalCards} en total<br />
                      {expansion.inPrint ? 'Se sigue imprimiendo' : 'Descatalogada'}
                    </p>
                  </div>
                  <div className="actions">
                    <Link to={`/expansiones/${expansion.id}`} className="button button--dark" aria-label={`Abrir ${expansion.name}`}>
                      Abrir
                    </Link>
                    {isAdmin && (
                      <button
                        type="button"
                        className="button button--outline"
                        aria-label={`Editar ${expansion.name}`}
                        onClick={() => handleEdit(expansion)}
                      >
                        Editar
                      </button>
                    )}
                    {isAdmin && (
                      <button
                        type="button"
                        className="button button--outline"
                        aria-label={`Borrar ${expansion.name}`}
                        onClick={() => handleDelete(expansion)}
                      >
                        Borrar
                      </button>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
          {isAdmin && (
            <aside className="columns__side" ref={side}>
              {/* key obliga a React a rellenar el formulario de nuevo al cambiar de expansión */}
              <ExpansionForm
                key={editing?.id ?? 'new'}
                expansion={editing}
                onSaved={handleSaved}
                onCancel={() => setEditing(null)}
              />
            </aside>
          )}
        </div>
      )}
    </main>
  )
}
