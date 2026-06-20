import { Container } from 'react-bootstrap'
import { motion } from 'framer-motion'
import ItemDetailContainer from '../components/product/ItemDetailContainer'

// Página de detalle de producto que delega en ItemDetailContainer
export default function ProductDetail() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Container className="py-4">
        <ItemDetailContainer />
      </Container>
    </motion.div>
  )
}
