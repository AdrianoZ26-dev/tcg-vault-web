import { useEffect, useState } from 'react'

// Ejecuta una función que pide datos y guarda el resultado.
// reload() la vuelve a ejecutar, por ejemplo después de crear o borrar algo.
export function useAsync(loader) {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [version, setVersion] = useState(0)

  useEffect(() => {
    // Si el componente cambia antes de que llegue la respuesta, la ignoramos
    let active = true

    loader()
      .then((result) => {
        if (active) {
          setData(result)
          setError(null)
        }
      })
      .catch((err) => {
        if (active) setError(err.message)
      })

    return () => {
      active = false
    }
  }, [loader, version])

  const reload = () => setVersion((current) => current + 1)

  return { data, error, loading: !data && !error, reload }
}
