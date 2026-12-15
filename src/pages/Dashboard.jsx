import { Link } from 'react-router-dom'
import AnimatedPrice from '../components/AnimatedPrice.jsx'
import CardDeck from '../components/CardDeck.jsx'
import CollectionMap from '../components/CollectionMap.jsx'
import RarityChart from '../components/RarityChart.jsx'
import StateMessage from '../components/StateMessage.jsx'
import { useAuth } from '../context/AuthContext.js'
import { useAsync } from '../hooks/useAsync.js'
import { getCards } from '../services/cardService.js'
import { getExpansions, getExpansionStats } from '../services/expansionService.js'
import { formatPrice } from '../utils/format.js'
import { STATUSES } from '../utils/labels.js'

// Pide las cartas y las expansiones a la vez, y después las estadísticas de cada expansión
async function loadDashboard() {
  const [cards, expansions] = await Promise.all([getCards(), getExpansions()])
  const stats = await Promise.all(expansions.map((expansion) => getExpansionStats(expansion.id)))
  return { cards, stats }
}

const sumPrices = (cards) => cards.reduce((total, card) => total + card.price, 0)

export default function Dashboard() {
  const { user, isAdmin } = useAuth()
  const { data, loading, error, reload } = useAsync(loadDashboard)
  if (!data) return <StateMessage loading={loading} error={error} onRetry={reload} />

  const { cards, stats } = data
  const total = stats.reduce((sum, item) => sum + item.collectedValue, 0)
  const wanted = cards.filter((card) => card.status === 'WANTED')
  const topCards = cards
    .filter((card) => card.status !== 'WANTED')
    .sort((a, b) => b.price - a.price)
    .slice(0, 8)

  return (
    <main>
      <div className="band">
        <section className="hero wrap">
          <div className="hero__text">
            {user ? (
              <h1>{user.displayName}, tu colección vale <AnimatedPrice value={total} /></h1>
            ) : (
              <h1>Tu colección de cartas empieza aquí</h1>
            )}
            <p>
              {!user && 'Crea una cuenta y marca las cartas que tienes.'}
              {user && topCards.length === 0 && 'Empiezas de cero: busca tus cartas y márcalas como «La tengo».'}
              {topCards.length > 0 &&
                `Es la suma de las cartas que tienes. Conseguir las que te faltan costaría ${formatPrice(sumPrices(wanted))}.`}
            </p>
            <div className="actions">
              {user ? (
                <Link to="/cartas" className="button">{isAdmin ? 'Añadir carta' : 'Marcar mis cartas'}</Link>
              ) : (
                <Link to="/entrar" className="button">Entrar o crear cuenta</Link>
              )}
              <Link to="/expansiones" className="button button--ghost">Ver expansiones</Link>
            </div>
          </div>
          <CardDeck cards={topCards} />
        </section>
      </div>

      <div className="wrap page columns">
        <section className="columns__main">
          <h2>Qué tienes y qué te falta</h2>
          <p className="map-help">
            Cada casilla es una carta. Las de color las tienes (el color es su rareza), las de borde blanco te
            faltan y las grises aún no están en la colección.
          </p>
          <ul className="maps">
            {stats.map((item) => (
              <li key={item.expansionId}>
                <div className="maps__text">
                  <Link to={`/expansiones/${item.expansionId}`}>{item.expansionName}</Link>
                  <span className="muted">
                    {item.collectedCards} de {item.totalCards} cartas, {formatPrice(item.collectedValue)}
                  </span>
                </div>
                <CollectionMap stats={item} cards={cards.filter((card) => card.expansionId === item.expansionId)} />
              </li>
            ))}
          </ul>
        </section>
        <section className="columns__side">
          <h2>{cards.length} cartas en total</h2>
          <ul className="summary">
            {Object.entries(STATUSES).map(([status, label]) => {
              const group = cards.filter((card) => card.status === status)
              return (
                <li key={status}>
                  <strong>{label}</strong>
                  <span className="summary__number">{group.length}</span>
                  <span>{formatPrice(sumPrices(group))}</span>
                </li>
              )
            })}
          </ul>
          <h2 className="rarity-title">Cartas por rareza</h2>
          <RarityChart stats={stats} />
        </section>
      </div>
    </main>
  )
}
