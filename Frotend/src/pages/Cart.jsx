import { useCart } from '../context/CartContext'
import CartItem from '../components/cart/CartItem'
import CartSummary from '../components/cart/CartSummary'
import EmptyState from '../components/ui/EmptyState'
import { Link } from 'react-router-dom'
import { Container, Button } from 'react-bootstrap'
import { motion } from 'framer-motion'

// Página del carrito con lista de items y resumen
export default function Cart() {
  const { cart } = useCart()

  if (cart.length === 0) {
    return (
      <Container className="py-5 text-center">
        <EmptyState message="Tu carrito está vacío" />
        <Link to="/products">
          <Button variant="dark" size="sm" className="mt-2">
            Ver productos
          </Button>
        </Link>
      </Container>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Container className="py-4">
        <h6 className="text-uppercase small fw-semibold mb-4">Carrito</h6>
        <div className="row">
          <div className="col-lg-8 mb-4 mb-lg-0">
            <div className="d-flex flex-column gap-2">
              {cart.map((item, i) => (
                <CartItem key={item.id} item={item} index={i} />
              ))}
            </div>
          </div>
          <div className="col-lg-4">
            <CartSummary />
          </div>
        </div>
      </Container>
    </motion.div>
  )
}
