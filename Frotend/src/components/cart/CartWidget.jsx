import { Link } from 'react-router-dom'
import { Nav } from 'react-bootstrap'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faShoppingCart } from '@fortawesome/free-solid-svg-icons'
import { useCart } from '../../context/CartContext'

// Muestra un ícono de carrito con la cantidad de productos
export default function CartWidget() {
  const { totalItems } = useCart()

  return (
    <Nav.Link as={Link} to="/cart" className="position-relative d-flex align-items-center">
      <FontAwesomeIcon icon={faShoppingCart} size="lg" />
      {totalItems > 0 && (
        <span
          className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
          style={{ fontSize: '0.6rem' }}
        >
          {totalItems}
        </span>
      )}
    </Nav.Link>
  )
}
