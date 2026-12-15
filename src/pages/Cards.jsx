import { useState } from 'react'
import CardDetail from '../components/CardDetail.jsx'
import CardForm from '../components/CardForm.jsx'
import CardItem from '../components/CardItem.jsx'
import CardModal from '../components/CardModal.jsx'
import LoginPrompt from '../components/LoginPrompt.jsx'
import RarityFilter from '../components/RarityFilter.jsx'
import StateMessage from '../components/StateMessage.jsx'
import { useAuth } from '../context/AuthContext.js'
import { useCards } from '../hooks/useCards.js'
import { useExpansions } from '../hooks/useExpansions.js'
import { formatPrice } from '../utils/format.js'
import { STATUSES } from '../utils/labels.js'

// Cuántas cartas se añaden cada vez que se pulsa "Ver más"
const CARDS_PER_STEP = 48

export default function Cards() {
  const { user, isAdmin } = useAuth()
  const [rarity, setRarity] = useState('')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  // null = se ve el formulario; un id = se ve el detalle de esa carta
  const [selectedId, setSelectedId] = useState(null)
  const [isOpen, setIsOpen] = useState(false)
  const [visible, setVisible] = useState(CARDS_PER_STEP)
  const { cards, loading, error, reload } = useCards(rarity)
  const { expansions } = useExpansions()

  // La rareza la filtra la API; el nombre y el estado, aquí, para no hacer una petición por cada letra
  const text = search.trim().toLowerCase()
  const found = cards.filter(
    (card) => card.name.toLowerCase().includes(text) && (status === '' || card.status === status),
  )

  const handleRarity = (newRarity) => {
    setRarity(newRarity)
    setVisible(CARDS_PER_STEP)
  }

  const handleSearch = (event) => {
    setSearch(event.target.value)
    setVisible(CARDS_PER_STEP)
  }

  const handleStatus = (event) => {
    setStatus(event.target.value)
    setVisible(CARDS_PER_STEP)
  }

  const handleDeleted = () => {
    setSelectedId(null)
    reload()
  }

  // Las flechas pasan por las cartas filtradas. Si la abierta deja de cumplir el filtro, por todas
  const modalCards = found.some((card) => card.id === selectedId) ? found : cards

  return (
    <main className="felt">
      <div className="wrap cards-head">
        <h1>Cartas</h1>
        {isAdmin && (
          <button type="button" className="button" onClick={() => setSelectedId(null)}>Añadir carta</button>
        )}
      </div>
      <div className="wrap columns">
        <section className="columns__main">
          <RarityFilter value={rarity} onChange={handleRarity} />
          <div className="form card-filters">
            <label>
              Buscar por nombre
              <input type="search" value={search} onChange={handleSearch} />
            </label>
            <label>
              Estado
              <select value={status} onChange={handleStatus}>
                <option value="">Todas</option>
                {Object.entries(STATUSES).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </label>
          </div>
          <StateMessage loading={loading} error={error} onRetry={reload} />
          {!loading && !error && (
            <>
              <p aria-live="polite">{found.length === 1 ? '1 carta' : `${found.length} cartas`}</p>
              <ul className="card-grid">
                {found.slice(0, visible).map((card) => (
                  <li key={card.id}>
                    <button
                      type="button"
                      className="card-button"
                      aria-pressed={selectedId === card.id}
                      onClick={() => setSelectedId(card.id)}
                    >
                      <CardItem card={card} />
                      <span className="card-button__name">{card.name}</span>
                      <span className="card-button__info">
                        <span>{formatPrice(card.price)}</span>
                        <span>{STATUSES[card.status]}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              {visible < found.length && (
                <button
                  type="button"
                  className="button button--ghost load-more"
                  onClick={() => setVisible(visible + CARDS_PER_STEP)}
                >
                  Ver más
                </button>
              )}
            </>
          )}
        </section>
        <aside className="columns__side panel">
          {selectedId ? (
            // key obliga a React a crear un detalle nuevo al cambiar de carta
            <CardDetail
              key={`${selectedId}-${isOpen}`}
              id={selectedId}
              expansions={expansions}
              onChanged={reload}
              onDeleted={handleDeleted}
              onOpen={() => setIsOpen(true)}
            />
          ) : isAdmin ? (
            <CardForm expansions={expansions} onSaved={reload} />
          ) : user ? (
            <p>Elige una carta para marcar si la tienes o te falta.</p>
          ) : (
            <LoginPrompt action="marcar las cartas que tienes" />
          )}
        </aside>
      </div>
      {isOpen && cards.some((card) => card.id === selectedId) && (
        <CardModal
          cards={modalCards}
          cardId={selectedId}
          onSelect={setSelectedId}
          onClose={() => setIsOpen(false)}
          onChanged={reload}
        />
      )}
    </main>
  )
}
