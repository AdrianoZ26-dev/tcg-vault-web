import { useEffect, useState } from 'react'
import NumberFlow from '@number-flow/react'

// Empieza en 0 y las cifras giran hasta el valor
export default function AnimatedPrice({ value }) {
  const [shown, setShown] = useState(0)

  useEffect(() => {
    const frame = requestAnimationFrame(() => setShown(value))
    return () => cancelAnimationFrame(frame)
  }, [value])

  return <NumberFlow value={shown} locales="es-ES" format={{ style: 'currency', currency: 'EUR' }} />
}
