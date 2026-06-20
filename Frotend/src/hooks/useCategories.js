import { useState, useEffect } from 'react'
import { traerCategorias } from '../services/api'

export function useCategories() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelado = false
    traerCategorias()
      .then(data => { if (!cancelado) setCategories(data) })
      .finally(() => { if (!cancelado) setLoading(false) })
    return () => { cancelado = true }
  }, [])

  return { categories, loading }
}
