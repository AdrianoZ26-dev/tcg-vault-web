import { RARITIES } from '../utils/labels.js'

// Barras con las cartas de cada rareza. Suma el cardsByRarity que da la API en cada expansión
export default function RarityChart({ stats }) {
  const rows = Object.entries(RARITIES).map(([rarity, label]) => ({
    rarity,
    label,
    // La API no manda las rarezas que no tienen cartas
    count: stats.reduce((sum, item) => sum + (item.cardsByRarity[rarity] ?? 0), 0),
  }))
  const total = rows.reduce((sum, row) => sum + row.count, 0)
  // La barra más larga ocupa todo el ancho; Math.max con 1 evita dividir entre 0
  const longest = Math.max(1, ...rows.map((row) => row.count))

  return (
    <ul className="rarity-chart">
      {rows.map(({ rarity, label, count }) => (
        <li key={rarity} tabIndex={0}>
          <span>{label}</span>
          <span className="rarity-chart__track" aria-hidden="true">
            <span className="rarity-chart__bar" style={{ width: `${(count / longest) * 100}%` }} />
          </span>
          <strong>{count}</strong>
          <span className="rarity-chart__tip">{total ? Math.round((count / total) * 100) : 0} % de las cartas</span>
        </li>
      ))}
    </ul>
  )
}
