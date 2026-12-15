import { useCallback, useState } from 'react'
import { toast } from 'sonner'
import { useAsync } from '../hooks/useAsync.js'
import { getCardDetails, getCardTranslation } from '../services/cardService.js'
import EnergyCost, { TextWithEnergy } from './EnergyCost.jsx'
import StateMessage from './StateMessage.jsx'

// Ficha completa de una carta
export default function CardInfo({ id }) {
  const loader = useCallback(() => getCardDetails(id), [id])
  const { data, loading, error, reload } = useAsync(loader)
  // Se pide la primera vez que se pulsa; después solo se cambia entre una y otra
  const [translation, setTranslation] = useState(null)
  const [inSpanish, setInSpanish] = useState(false)
  const [translating, setTranslating] = useState(false)

  const handleTranslate = async () => {
    if (translation) {
      setInSpanish(!inSpanish)
      return
    }
    setTranslating(true)
    try {
      setTranslation(await getCardTranslation(id))
      setInSpanish(true)
    } catch (requestError) {
      toast.error(requestError.message)
    } finally {
      setTranslating(false)
    }
  }

  if (!data) return <StateMessage loading={loading} error={error} onRetry={reload} />

  const { facts } = data
  const { texts, description } = inSpanish ? translation : data
  const canTranslate = data.language !== 'es' && (texts.some((item) => item.text) || description)
  if (facts.length === 0 && texts.length === 0) return <p>Esta carta se añadió a mano y no tiene más datos.</p>

  return (
    <div className="card-info">
      {canTranslate && (
        <div className="card-info__translate">
          <button type="button" className="button button--outline" disabled={translating} onClick={handleTranslate}>
            {translating && 'Traduciendo…'}
            {!translating && (inSpanish ? 'Ver original' : 'Traducir al español')}
          </button>
          {inSpanish && (
            <span className="muted">{translation.official ? 'Texto oficial en español' : 'Traducción automática'}</span>
          )}
        </div>
      )}
      {texts.length > 0 && (
        <ul className="card-info__texts">
          {texts.map((item, index) => (
            <li key={index}>
              <div className="card-info__title">
                {item.cost.length > 0 && <EnergyCost cost={item.cost} />}
                <h3>{item.name ?? item.kind}</h3>
                {item.name && item.kind !== 'Ataque' && <span className="card-info__kind">{item.kind}</span>}
                {item.damage && <strong className="card-info__damage">{item.damage}</strong>}
              </div>
              {item.text && <p><TextWithEnergy>{item.text}</TextWithEnergy></p>}
            </li>
          ))}
        </ul>
      )}
      {description && <p className="muted">{description}</p>}
      <dl className="card-info__facts">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
