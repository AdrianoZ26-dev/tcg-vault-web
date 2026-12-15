import { getImageUrl } from '../services/apiClient.js'

// Ilustración de una carta o, si no ha elegido ninguna, su inicial
export default function Avatar({ name, imageUrl, large = false }) {
  return (
    <span className={`avatar ${large ? 'avatar--large' : ''}`} aria-hidden="true">
      {imageUrl ? <img src={getImageUrl(imageUrl)} alt="" /> : name.charAt(0).toUpperCase()}
    </span>
  )
}
