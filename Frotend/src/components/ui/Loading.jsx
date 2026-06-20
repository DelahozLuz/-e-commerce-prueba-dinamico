import { Spinner } from 'react-bootstrap'
import { motion } from 'framer-motion'

// Indicador de carga con spinner y mensaje personalizable
export default function Loading({ message = 'Cargando...' }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="d-flex flex-column align-items-center justify-content-center py-5"
      style={{ minHeight: '40vh' }}
    >
      <Spinner animation="border" variant="warning" />
      <p className="text-muted small text-uppercase mt-3 fw-semibold" style={{ letterSpacing: '0.1em' }}>
        {message}
      </p>
    </motion.div>
  )
}
