import { useState } from 'react'
import CardItem from './CardItem.jsx'

const CARDS_PER_STEP = 18

// Rejilla para elegir cartas. selected es la lista de imageUrl elegidas
export default function CardPicker({ cards, selected, onToggle }) {
  const [search, setSearch] = useState('')
  const [visible, setVisible] = useState(CARDS_PER_STEP)

  const text = search.trim().toLowerCase()
  const found = cards.filter((card) => card.imageUrl && card.name.toLowerCase().includes(text))

  return (
    <div className="card-picker">
      <div className="form">
        <label>
          Buscar carta
          <input
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value)
              setVisible(CARDS_PER_STEP)
            }}
          />
        </label>
      </div>
      {found.length === 0 && <p>No hay ninguna carta con ese nombre.</p>}
      <ul className="card-picker__grid">
        {found.slice(0, visible).map((card) => (
          <li key={card.id}>
            <button type="button" aria-pressed={selected.includes(card.imageUrl)} onClick={() => onToggle(card)}>
              <CardItem card={card} />
            </button>
          </li>
        ))}
      </ul>
      {found.length > visible && (
        <button type="button" className="button button--outline" onClick={() => setVisible(visible + CARDS_PER_STEP)}>
          Ver más cartas
        </button>
      )}
    </div>
  )
}
