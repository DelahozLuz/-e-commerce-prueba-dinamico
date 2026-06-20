import { Container, Row, Col, Image } from 'react-bootstrap'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import ItemQuantitySelector from './ItemQuantitySelector'
import AddItemButton from './AddItemButton'
import { motion } from 'framer-motion'
import { useState } from 'react'

// Muestra la información detallada de un producto con selector de cantidad
export default function ItemDetail({ product }) {
  const [quantity, setQuantity] = useState(1)

  return (
    <Row className="align-items-start g-5">
      <Col md={6}>
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-light rounded-4 overflow-hidden"
        >
          <Image
            src={product.image}
            alt={product.name}
            fluid
            className="w-100"
            style={{ objectFit: 'cover', aspectRatio: '1/1' }}
          />
        </motion.div>
      </Col>


      <Col md={6}>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h1 className="fw-light mb-3">{product.name}</h1>

  
          <div className="d-flex align-items-center gap-1 mb-3">
            {[1, 2, 3, 4, 5].map(i => (
              <FontAwesomeIcon
                key={i}
                icon={faStar}
                style={{ color: i <= Math.round(product.rating) ? '#f59e0b' : '#e5e7eb' }}
              />
            ))}
            <span className="text-muted ms-1 small">{product.rating}</span>
          </div>

  
          <p className="text-muted lh-lg mb-4">{product.description}</p>

  
          <h2 className="fw-bold mb-4">${product.price.toFixed(2)}</h2>

          <div className="mb-4">
            <label className="form-label small text-muted text-uppercase fw-semibold">
              Cantidad
            </label>
            <ItemQuantitySelector quantity={quantity} setQuantity={setQuantity} />
          </div>

          {/* Botón de agregar al carrito */}
          <AddItemButton product={product} quantity={quantity} />
        </motion.div>
      </Col>
    </Row>
  )
}
