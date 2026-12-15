import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import StateMessage from '../components/StateMessage.jsx'
import { useAuth } from '../context/AuthContext.js'
import { useAsync } from '../hooks/useAsync.js'
import { deleteImport, getCatalogSets, getImports, importCollection } from '../services/importService.js'
import { GAMES, STATUSES } from '../utils/labels.js'

// Juegos que tienen un CatalogClient en la API
const IMPORT_GAMES = ['POKEMON', 'ONE_PIECE']

export default function Import() {
  const { isAdmin } = useAuth()
  const [game, setGame] = useState('POKEMON')
  const [search, setSearch] = useState('')
  // Al bajar una colección todavía no tienes sus cartas
  const [status, setStatus] = useState('WANTED')
  // id de la colección que se está descargando, o null
  const [importingId, setImportingId] = useState(null)

  const loader = useCallback(() => getCatalogSets(game), [game])
  const catalog = useAsync(loader)
  const imports = useAsync(getImports)

  // Mientras llega el otro juego, no enseñamos las colecciones del anterior
  const sets = (catalog.data ?? []).filter((set) => set.game === game)
  const found = sets.filter((set) => set.name.toLowerCase().includes(search.trim().toLowerCase()))

  const reloadAll = () => {
    catalog.reload()
    imports.reload()
  }

  const handleImport = async (set) => {
    setImportingId(set.setId)
    try {
      const result = await importCollection(game, set.setId, status)
      toast.success(`${result.expansion.name}: ${result.importedCards} cartas importadas`)
      if (result.cardsWithoutImage > 0) toast.info(`${result.cardsWithoutImage} cartas no tienen imagen`)
      reloadAll()
    } catch (error) {
      toast.error(error.message)
    } finally {
      setImportingId(null)
    }
  }

  const handleDelete = async (expansion) => {
    if (!window.confirm(`¿Quitar ${expansion.name} y todas sus cartas?`)) return
    try {
      await deleteImport(expansion.id)
      toast.success(`${expansion.name} quitada`)
      reloadAll()
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <main>
      <div className="band">
        <div className="wrap import-head">
          <h1>Importar colecciones</h1>
          <p>Elige una colección y se descargará con todas sus cartas, precios e imágenes.</p>
        </div>
      </div>

      <div className="wrap page">
        {imports.data?.length > 0 && (
          <section className="imported">
            <h2>Importadas</h2>
            <ul>
              {imports.data.map((expansion) => (
                <li key={expansion.id}>
                  <Link to={`/expansiones/${expansion.id}`}>{expansion.name}</Link>
                  <span className="muted">{expansion.totalCards} cartas</span>
                  {isAdmin && (
                    <button
                      type="button"
                      className="button button--outline"
                      aria-label={`Quitar ${expansion.name}`}
                      onClick={() => handleDelete(expansion)}
                    >
                      Quitar
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="form import-filters">
          <label>
            Juego
            <select value={game} onChange={(event) => setGame(event.target.value)}>
              {IMPORT_GAMES.map((value) => <option key={value} value={value}>{GAMES[value]}</option>)}
            </select>
          </label>
          <label>
            Buscar colección
            <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} />
          </label>
          <label>
            Las cartas entran como
            <select value={status} onChange={(event) => setStatus(event.target.value)}>
              {Object.entries(STATUSES).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
        </div>

        <StateMessage loading={sets.length === 0 && !catalog.error} error={catalog.error} onRetry={catalog.reload} />
        {sets.length > 0 && !catalog.error && (
          <>
            <p aria-live="polite">{found.length === 1 ? '1 colección' : `${found.length} colecciones`}</p>
            <ul className="catalog">
              {found.map((set) => (
                <li key={set.setId}>
                  <div className="catalog__logo">
                    {set.logoUrl ? <img src={set.logoUrl} alt="" loading="lazy" /> : <span>{set.setId}</span>}
                  </div>
                  <h3>{set.name}</h3>
                  <p className="muted">{set.totalCards ? `${set.totalCards} cartas` : set.setId}</p>
                  <button
                    type="button"
                    className="button"
                    aria-label={`Importar ${set.name}`}
                    disabled={set.imported || importingId !== null}
                    onClick={() => handleImport(set)}
                  >
                    {set.imported ? 'Ya importada' : importingId === set.setId ? 'Descargando…' : 'Importar'}
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </main>
  )
}
