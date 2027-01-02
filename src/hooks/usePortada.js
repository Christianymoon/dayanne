import { useEffect, useState } from 'react'
import { obtenerPortada } from '../api/portada.api'

const ESPERA_MAXIMA = 5000

// Foto del hero puesta en WordPress. Mientras carga es undefined; si no hay o tarda demasiado, null.
export function usePortada() {
  const [portada, setPortada] = useState()

  useEffect(() => {
    const controller = new AbortController()
    const limite = setTimeout(() => {
      controller.abort()
      setPortada(null)
    }, ESPERA_MAXIMA)

    obtenerPortada({ signal: controller.signal })
      .then(setPortada)
      .catch((error) => error.name !== 'AbortError' && setPortada(null))
      .finally(() => clearTimeout(limite))

    return () => {
      clearTimeout(limite)
      controller.abort()
    }
  }, [])

  return portada
}
