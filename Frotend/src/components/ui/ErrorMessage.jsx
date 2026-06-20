import { Alert, Button } from 'react-bootstrap'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTriangleExclamation } from '@fortawesome/free-solid-svg-icons'
import { motion } from 'framer-motion'

// Mensaje de error con botón de reintento opcional
export default function ErrorMessage({ message = 'Ocurrió un error', onRetry }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="d-flex flex-column align-items-center justify-content-center py-5"
      style={{ minHeight: '40vh' }}
    >
      <Alert variant="danger" className="text-center d-flex flex-column align-items-center border-0" style={{ maxWidth: '400px' }}>
        <FontAwesomeIcon icon={faTriangleExclamation} size="2x" className="mb-2" />
        <p className="mb-3">{message}</p>
        {onRetry && (
          <Button variant="outline-danger" size="sm" onClick={onRetry}>
            Reintentar
          </Button>
        )}
      </Alert>
    </motion.div>
  )
}
