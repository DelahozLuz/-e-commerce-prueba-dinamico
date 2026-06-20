import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBox } from '@fortawesome/free-solid-svg-icons'
import { motion } from 'framer-motion'

// Estado vacío para listas sin contenido
export default function EmptyState({ message = 'No hay elementos' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="d-flex flex-column align-items-center justify-content-center py-5 text-muted"
      style={{ minHeight: '40vh' }}
    >
      <FontAwesomeIcon icon={faBox} size="3x" className="mb-3 text-secondary" />
      <p className="small">{message}</p>
    </motion.div>
  )
}
