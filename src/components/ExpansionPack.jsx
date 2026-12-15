import { getImageUrl } from '../services/apiClient.js'

// Sobre de cartas: usa la imagen de una carta de la expansión, si tiene alguna
export default function ExpansionPack({ expansion, imageUrl, large = false }) {
  const image = getImageUrl(imageUrl)

  return (
    <div className={`pack pack--${expansion.game.toLowerCase()} ${large ? 'pack--large' : ''}`} aria-hidden="true">
      <div className="pack__art">{image && <img src={image} alt="" />}</div>
      <span className="pack__code">{expansion.code}</span>
    </div>
  )
}
