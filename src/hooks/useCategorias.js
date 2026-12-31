import { useEffect, useState } from 'react'
import { productsApi } from '../api/products.api'

// Categorías con productos. Si la petición falla, el menú simplemente no las muestra.
export function useCategorias() {
  const [categorias, setCategorias] = useState([])

  useEffect(() => {
    const controller = new AbortController()

    productsApi
      .getCategories({ signal: controller.signal })
      .then((data) => setCategorias(data.filter((c) => c.count > 0)))
      .catch(() => {})

    return () => controller.abort()
  }, [])

  return categorias
}
