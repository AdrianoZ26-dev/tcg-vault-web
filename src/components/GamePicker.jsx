import { GAMES } from '../utils/labels.js'

export default function GamePicker({ value, onChange }) {
  return (
    <fieldset className="picker">
      <legend>Juego favorito</legend>
      <div className="chips chips--light">
        {Object.entries(GAMES).map(([game, label]) => (
          <button key={game} type="button" className="chip" aria-pressed={value === game} onClick={() => onChange(game)}>
            {label}
          </button>
        ))}
      </div>
    </fieldset>
  )
}
