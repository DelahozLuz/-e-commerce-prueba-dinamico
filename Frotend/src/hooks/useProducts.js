import { useState, useEffect } from 'react'
import { traerProductos, traerDestacados } from '../services/api'

export function useProducts(filtros = {}) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelado = false
    setLoading(true)

    traerProductos(filtros)
      .then(data => { if (!cancelado) setProducts(data) })
      .catch(err => { if (!cancelado) setError(err.message) })
      .finally(() => { if (!cancelado) setLoading(false) })

    return () => { cancelado = true }
  }, [filtros.categoryId, filtros.search])

  return { products, loading, error }
}

export function useFeaturedProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelado = false
    traerDestacados()
      .then(data => { if (!cancelado) setProducts(data) })
      .finally(() => { if (!cancelado) setLoading(false) })
    return () => { cancelado = true }
  }, [])

  return { products, loading }
}
