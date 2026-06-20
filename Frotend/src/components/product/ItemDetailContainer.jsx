import { Container } from 'react-bootstrap'
import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import { traerProductoPorId } from '../../services/api'
import ItemDetail from './ItemDetail'
import Loading from '../ui/Loading'
import ErrorMessage from '../ui/ErrorMessage'
import { motion } from 'framer-motion'

// Contenedor que obtiene el ID de la URL
export default function ItemDetailContainer() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelado = false
    setLoading(true)

    traerProductoPorId(id)
      .then(data => { if (!cancelado) setProduct(data) })
      .catch(err => { if (!cancelado) setError(err.message) })
      .finally(() => { if (!cancelado) setLoading(false) })

    window.scrollTo(0, 0)
    return () => { cancelado = true }
  }, [id])

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} />
  if (!product) return null

  return (
    <Container className="py-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-4">
        <Link to="/products" className="text-decoration-none text-muted small">
          <FontAwesomeIcon icon={faArrowLeft} className="me-2" />
          Volver a productos
        </Link>
      </motion.div>

      <ItemDetail product={product} />
    </Container>
  )
}
