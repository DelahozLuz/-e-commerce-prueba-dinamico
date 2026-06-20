import { useCart } from '../../context/CartContext'
import { Button, ButtonGroup } from 'react-bootstrap'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrashCan, faMinus, faPlus } from '@fortawesome/free-solid-svg-icons'
import { motion } from 'framer-motion'

// Fila individual de producto en el carrito
export default function CartItem({ item, index = 0 }) {
  const { cambiarCantidad, quitar } = useCart()

  return (
    <motion.div
      initial={{ opacity: 0, x: -15 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="d-flex align-items-center gap-3 p-3 bg-white rounded-3 border"
    >
      <div
        className="bg-light rounded overflow-hidden flex-shrink-0"
        style={{ width: '70px', height: '70px' }}
      >
        <img
          src={item.image}
          alt={item.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      <div className="flex-grow-1 min-w-0">
        <h6 className="mb-0 text-truncate">{item.name}</h6>
        <small className="text-muted">${item.price.toFixed(2)} c/u</small>
      </div>

      {/* Control de cantidad */}
      <ButtonGroup size="sm">
        <Button variant="outline-secondary" onClick={() => cambiarCantidad(item.id, item.quantity - 1)}>
          <FontAwesomeIcon icon={faMinus} />
        </Button>
        <span
          className="d-flex align-items-center justify-content-center px-3 bg-white border-top border-bottom"
          style={{ minWidth: '36px', fontWeight: 600 }}
        >
          {item.quantity}
        </span>
        <Button variant="outline-secondary" onClick={() => cambiarCantidad(item.id, item.quantity + 1)}>
          <FontAwesomeIcon icon={faPlus} />
        </Button>
      </ButtonGroup>

      <span className="fw-bold small" style={{ minWidth: '70px', textAlign: 'right' }}>
        ${(item.price * item.quantity).toFixed(2)}
      </span>

      <Button
        variant="link"
        className="text-muted p-0"
        onClick={() => quitar(item.id)}
        title="Eliminar producto"
      >
        <FontAwesomeIcon icon={faTrashCan} />
      </Button>
    </motion.div>
  )
}
