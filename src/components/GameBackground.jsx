import { useEffect, useRef } from 'react'
import { GAME_SHADERS } from '../canvas/gameBackgrounds.js'
import { startSakura } from '../canvas/sakura.js'

export default function GameBackground({ game }) {
  const container = useRef(null)

  // startSakura devuelve la función que para la animación: React la llama al salir de la página
  useEffect(() => startSakura(container.current, GAME_SHADERS[game]), [game])

  return <div ref={container} className="game-background" aria-hidden="true" />
}
