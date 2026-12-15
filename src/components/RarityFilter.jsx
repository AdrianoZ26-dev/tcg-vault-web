import { RARITIES } from '../utils/labels.js'

export default function RarityFilter({ value, onChange }) {
  const options = [['', 'Todas'], ...Object.entries(RARITIES)]

  return (
    <div className="chips" role="group" aria-label="Filtrar por rareza">
      {options.map(([rarity, label]) => (
        <button
          key={rarity}
          type="button"
          className="chip"
          aria-pressed={value === rarity}
          onClick={() => onChange(rarity)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
