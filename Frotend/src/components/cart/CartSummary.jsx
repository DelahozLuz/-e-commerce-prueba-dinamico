import { Link } from 'react-router-dom'
import { Card, Button } from 'react-bootstrap'
import { useCart } from '../../context/CartContext'
import { motion } from 'framer-motion'

// Resumen del carrito
export default function CartSummary() {
  const { totalItems, totalPrice, vaciar } = useCart()

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
    >
      <Card className="border-0 shadow-sm" style={{ borderRadius: '12px' }}>
        <Card.Body>
          <h6 className="text-uppercase small fw-semibold mb-4">Resumen</h6>

          <div className="d-flex justify-content-between small mb-2">
            <span className="text-muted">Subtotal</span>
            <span className="fw-medium">{totalItems} items</span>
          </div>
          <div className="d-flex justify-content-between small mb-3">
            <span className="text-muted">Envío</span>
            <span className="text-success small bg-success bg-opacity-10 px-2 py-0 rounded-pill fw-semibold">Gratis</span>
          </div>

          <hr />

          <div className="d-flex justify-content-between align-items-center mb-4">
            <span className="fw-semibold">Total</span>
            <span
              className="fw-bold fs-5"
              style={{ background: 'linear-gradient(135deg, #d97706, #e11d48)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
            >
              ${totalPrice.toFixed(2)}
            </span>
          </div>

          <Link to="/checkout" className="d-grid mb-2">
            <Button variant="warning" className="fw-semibold border-0">
              Proceder al pago
            </Button>
          </Link>
          <Button variant="link" className="text-muted small w-100 text-decoration-none" onClick={vaciar}>
            Vaciar carrito
          </Button>
        </Card.Body>
      </Card>
    </motion.div>
  )
}
