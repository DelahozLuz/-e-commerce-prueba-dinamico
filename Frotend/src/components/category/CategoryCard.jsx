import { Link } from 'react-router-dom'
import { Card } from 'react-bootstrap'
import { motion } from 'framer-motion'

// Tarjeta de categoría
export default function CategoryCard({ category, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
    >
      <Link to={`/products?category=${category.id}`} className="text-decoration-none">
        <Card className="border-0 shadow-sm overflow-hidden" style={{ borderRadius: '12px' }}>
          <div className="ratio ratio-4x3">
            <Card.Img
              src={category.image}
              alt={category.name}
              style={{ objectFit: 'cover' }}
              loading="lazy"
            />
            <div
              className="position-absolute bottom-0 start-0 end-0 text-white p-3"
              style={{ background: 'linear-gradient(transparent, rgba(0,0,0,0.65))' }}
            >
              <h6 className="mb-0 fw-semibold">{category.name}</h6>
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  )
}
