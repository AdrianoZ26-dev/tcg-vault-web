import { useCallback, useState } from 'react'
import { useParams } from 'react-router-dom'
import CardModal from '../components/CardModal.jsx'
import ExpansionPack from '../components/ExpansionPack.jsx'
import GameBackground from '../components/GameBackground.jsx'
import StateMessage from '../components/StateMessage.jsx'
import TiltCard from '../components/TiltCard.jsx'
import { useAsync } from '../hooks/useAsync.js'
import { getExpansionById, getExpansionCards, getExpansionStats } from '../services/expansionService.js'
import { formatDate, formatPrice } from '../utils/format.js'
import { GAMES } from '../utils/labels.js'

const SLOTS_PER_PAGE = 18

export default function ExpansionDetail() {
  const { id } = useParams()
  const [page, setPage] = useState(0)
  // Carta abierta en grande, o null
  const [openId, setOpenId] = useState(null)

  const loader = useCallback(async () => {
    const [expansion, cards, stats] = await Promise.all([
      getExpansionById(id),
      getExpansionCards(id),
      getExpansionStats(id),
    ])
    return { expansion, cards, stats }
  }, [id])
  const { data, loading, error, reload } = useAsync(loader)

  if (!data) return <StateMessage loading={loading} error={error} onRetry={reload} />

  const { expansion, cards, stats } = data
  const sortedCards = [...cards].sort((a, b) => a.cardNumber - b.cardNumber)
  // Un hueco por número, o varios si hay versiones de la misma carta
  const slots = Array.from({ length: expansion.totalCards }, (_, index) => index + 1).flatMap((number) => {
    const versions = sortedCards.filter((card) => card.cardNumber === number)
    return versions.length > 0 ? versions.map((card) => ({ number, card })) : [{ number, card: null }]
  })
  const pages = Math.ceil(slots.length / SLOTS_PER_PAGE)
  const first = page * SLOTS_PER_PAGE

  // Al pasar de carta, el álbum de detrás va a su página
  const openCard = (cardId) => {
    const position = slots.findIndex((slot) => slot.card?.id === cardId)
    setPage(Math.floor(position / SLOTS_PER_PAGE))
    setOpenId(cardId)
  }

  return (
    <main className="game-page">
      <GameBackground game={expansion.game} />
      <div className="band">
        <div className="wrap detail-head">
          <ExpansionPack expansion={expansion} imageUrl={cards[0]?.imageUrl} large />
          <div className="detail-head__text">
            <h1>{expansion.name}</h1>
            <p>
              {GAMES[expansion.game]}, {formatDate(expansion.releaseDate)}.{' '}
              {expansion.inPrint ? 'Se sigue imprimiendo.' : 'Descatalogada.'}
            </p>
            <p>Lo que tienes vale {formatPrice(stats.collectedValue)}</p>
          </div>
        </div>
      </div>
      <section className="wrap page">
        <div className="album__head">
          <h2>Tienes {stats.collectedCards} de {expansion.totalCards} cartas</h2>
          <div className="pager">
            <button type="button" className="button button--outline" disabled={page === 0} onClick={() => setPage(page - 1)}>
              Anterior
            </button>
            <span>Página {page + 1} de {pages}</span>
            <button type="button" className="button button--outline" disabled={page === pages - 1} onClick={() => setPage(page + 1)}>
              Siguiente
            </button>
          </div>
        </div>
        <ol className="album">
          {slots.slice(first, first + SLOTS_PER_PAGE).map(({ number, card }) => {
            if (!card) {
              return (
                <li key={number}>
                  <span className="slot"><span className="slot__number">{number}</span>Sin carta</span>
                </li>
              )
            }
            return (
              <li key={`${number}-${card.id}`}>
                <button type="button" className="card-open" aria-label={`Ver ${card.name}${card.status === 'WANTED' ? ', me falta' : ''}`} onClick={() => openCard(card.id)}>
                  <TiltCard card={card} />
                </button>
              </li>
            )
          })}
        </ol>
      </section>
      {openId && (
        <CardModal
          cards={sortedCards}
          cardId={openId}
          onSelect={openCard}
          onClose={() => setOpenId(null)}
          onChanged={reload}
        />
      )}
    </main>
  )
}
