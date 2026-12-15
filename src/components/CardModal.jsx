import { useEffect, useRef } from 'react'
import { toast } from 'sonner'
import { useAuth } from '../context/AuthContext.js'
import { updateCardStatus } from '../services/cardService.js'
import { formatPrice } from '../utils/format.js'
import { RARITIES, STATUSES } from '../utils/labels.js'
import CardInfo from './CardInfo.jsx'
import LoginPrompt from './LoginPrompt.jsx'
import TiltCard from './TiltCard.jsx'

// Carta en grande con su ficha. cards es la lista por la que se avanza con las flechas
export default function CardModal({ cards, cardId, onSelect, onClose, onChanged }) {
  const { user } = useAuth()
  const dialog = useRef(null)
  const index = cards.findIndex((card) => card.id === cardId)
  const card = cards[index]
  const previous = cards[index - 1]
  const next = cards[index + 1]

  // showModal bloquea lo de detrás, cierra con Escape y devuelve el foco al salir
  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])

  // Cada carta se empieza a leer desde arriba
  useEffect(() => {
    dialog.current.scrollTop = 0
  }, [cardId])

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft' && previous) onSelect(previous.id)
    if (event.key === 'ArrowRight' && next) onSelect(next.id)
  }

  const handleStatus = async (status) => {
    try {
      await updateCardStatus(card.id, status)
      toast.success(`Estado: ${STATUSES[status]}`)
      onChanged()
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <dialog
      ref={dialog}
      className="card-modal"
      aria-labelledby="card-modal-title"
      onCancel={onClose}
      onKeyDown={handleKeyDown}
      // El clic solo llega al propio dialog cuando es fuera del contenido
      onClick={(event) => event.target === dialog.current && onClose()}
    >
      <div className="card-modal__inner">
        <div className="card-modal__card">
          <div className="card-modal__fixed">
            <TiltCard key={card.id} card={card} />
            <div className="card-modal__nav">
              <button type="button" className="button" disabled={!previous} onClick={() => onSelect(previous.id)}>
                Anterior
              </button>
              <button type="button" className="button" disabled={!next} onClick={() => onSelect(next.id)}>
                Siguiente
              </button>
            </div>
          </div>
        </div>
        <div className="card-modal__data">
          <button type="button" className="card-modal__close" aria-label="Cerrar" onClick={onClose}>×</button>
          <h2 id="card-modal-title">{card.name}</h2>
          <p className="muted">{card.expansionName}, número {card.cardNumber}. {RARITIES[card.rarity]}</p>
          <div className="card-modal__own">
            <strong>{formatPrice(card.price)}</strong>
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
          </div>
          {!user && <LoginPrompt action="cambiar el estado" />}
          {/* key: al cambiar de carta no se ve un momento la ficha de la anterior */}
          <CardInfo key={card.id} id={card.id} />
        </div>
      </div>
    </dialog>
  )
}
