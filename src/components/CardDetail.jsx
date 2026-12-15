import { useCallback, useState } from 'react'
import { toast } from 'sonner'
import { useAuth } from '../context/AuthContext.js'
import { useAsync } from '../hooks/useAsync.js'
import { deleteCard, getCardById, updateCardStatus } from '../services/cardService.js'
import { formatPrice } from '../utils/format.js'
import { RARITIES, STATUSES } from '../utils/labels.js'
import CardForm from './CardForm.jsx'
import LoginPrompt from './LoginPrompt.jsx'
import PriceForm from './PriceForm.jsx'
import StateMessage from './StateMessage.jsx'
import TiltCard from './TiltCard.jsx'

export default function CardDetail({ id, expansions, onChanged, onDeleted, onOpen }) {
  const { user, isAdmin } = useAuth()
  const loader = useCallback(() => getCardById(id), [id])
  const { data: card, loading, error, reload } = useAsync(loader)

  // null, 'card' (formulario completo) o 'price' (solo el precio)
  const [editing, setEditing] = useState(null)

  const handleSaved = () => {
    setEditing(null)
    reload()
    onChanged()
  }

  const handleStatus = async (status) => {
    try {
      await updateCardStatus(id, status)
      toast.success(`Estado: ${STATUSES[status]}`)
      reload()
      onChanged()
    } catch (err) {
      toast.error(err.message)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm(`¿Borrar ${card.name}?`)) return
    try {
      await deleteCard(id)
      toast.success(`${card.name} borrada`)
      onDeleted()
    } catch (err) {
      toast.error(err.message)
    }
  }

  if (!card) return <StateMessage loading={loading} error={error} onRetry={reload} />
  if (editing === 'card') {
    return <CardForm card={card} expansions={expansions} onSaved={handleSaved} onCancel={() => setEditing(null)} />
  }

  return (
    <div className="card-detail">
      <button type="button" className="card-open" aria-label={`Ver ${card.name} en grande`} onClick={onOpen}>
        <TiltCard card={card} />
      </button>
      <div>
        <h2>{card.name}</h2>
        <p className="muted">
          {card.expansionName}, número {card.cardNumber}. {RARITIES[card.rarity]}
        </p>
        <p className="card-detail__price">{formatPrice(card.price)}</p>
      </div>
      <div className="chips chips--light" role="group" aria-label="Estado de la carta">
        {Object.entries(STATUSES).map(([status, label]) => (
          <button
            key={status}
            type="button"
            className="chip"
            aria-pressed={card.status === status}
            disabled={!user}
            onClick={() => handleStatus(status)}
          >
            {label}
          </button>
        ))}
      </div>
      {!user && <LoginPrompt action="cambiar el estado" />}
      <button type="button" className="button" onClick={onOpen}>Ver todos los datos</button>
      {isAdmin && editing === 'price' && (
        <PriceForm card={card} onSaved={handleSaved} onCancel={() => setEditing(null)} />
      )}
      {isAdmin && editing === null && (
        <>
          <button type="button" className="button button--outline" onClick={() => setEditing('price')}>Cambiar precio</button>
          <button type="button" className="button button--outline" onClick={() => setEditing('card')}>Editar carta</button>
          <button type="button" className="button button--outline" onClick={handleDelete}>Borrar carta</button>
        </>
      )}
    </div>
  )
}
