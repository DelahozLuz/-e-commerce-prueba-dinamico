import { Link } from 'react-router-dom'
import { Card } from 'react-bootstrap'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import AddItemButton from './AddItemButton'
import { motion } from 'framer-motion'

// Tarjeta individual de producto
export default function Item({ product, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
    >
      <Card className="border-0 shadow-sm h-100" style={{ borderRadius: '12px', overflow: 'hidden' }}>
        <Link to={`/products/${product.id}`}>
          <div className="ratio ratio-1x1 bg-light">
            <Card.Img
              variant="top"
              src={product.image}
              alt={product.name}
              style={{ objectFit: 'cover' }}
              loading="lazy"
            />
          </div>
        </Link>
        <Card.Body className="d-flex flex-column">
          <div className="d-flex align-items-center gap-1 mb-1">
            {[1, 2, 3, 4, 5].map(i => (
              <FontAwesomeIcon
                key={i}
                icon={faStar}
                size="xs"
                style={{ color: i <= Math.round(product.rating) ? '#f59e0b' : '#e5e7eb' }}
              />
            ))}
            <small className="text-muted ms-1">{product.rating}</small>
          </div>

          <Link to={`/products/${product.id}`} className="text-decoration-none text-dark">
            <Card.Title className="mb-1" style={{ fontSize: '0.9rem' }}>
              {product.name}
            </Card.Title>
          </Link>

          <Card.Text className="text-muted small flex-grow-1" style={{ fontSize: '0.8rem' }}>
            {product.description.length > 60
              ? product.description.substring(0, 60) + '...'
              : product.description}
          </Card.Text>

          <div className="d-flex align-items-center justify-content-between mt-2 pt-2 border-top">
            <span className="fw-bold fs-6">${product.price.toFixed(2)}</span>
            <div style={{ maxWidth: '140px' }}>
              <AddItemButton product={product} quantity={1} />
            </div>
          </div>
        </Card.Body>
      </Card>
    </motion.div>
  )
}
