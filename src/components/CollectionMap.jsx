import { STATUSES } from '../utils/labels.js'

// Una casilla por cada número de la expansión: así se ve qué cartas faltan, no solo cuántas
export default function CollectionMap({ stats, cards }) {
  // Si hay varias versiones de un número, se enseña una que tengas
  const byNumber = new Map()
  for (const card of cards) {
    if (!byNumber.has(card.cardNumber) || card.status === 'OWNED') byNumber.set(card.cardNumber, card)
  }

  return (
    <div
      className="collection-map"
      role="img"
      aria-label={`${stats.collectedCards} de ${stats.totalCards} cartas de ${stats.expansionName}`}
    >
      {Array.from({ length: stats.totalCards }, (_, index) => {
        const card = byNumber.get(index + 1)
        if (!card) return <span key={index} title={`${index + 1}. Sin carta`} />
        const look = card.status === 'WANTED' ? 'wanted' : card.rarity.toLowerCase()
        return <span key={index} className={`is-${look}`} title={`${index + 1}. ${card.name}. ${STATUSES[card.status]}`} />
      })}
    </div>
  )
}
