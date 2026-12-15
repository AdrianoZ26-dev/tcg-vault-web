import { getImageUrl } from '../services/apiClient.js'

export default function CardItem({ card }) {
  const image = getImageUrl(card.imageUrl)

  return (
    <span className={`card card--${card.rarity.toLowerCase()}`}>
      {image ? (
        <img src={image} alt={card.name} loading="lazy" />
      ) : (
        <span className="card__back">{card.name}</span>
      )}
      {card.status === 'WANTED' && <span className="card__missing">Me falta</span>}
    </span>
  )
}
