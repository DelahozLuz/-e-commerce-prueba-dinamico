import { Link } from 'react-router-dom'
import { Container, Row, Col, Button } from 'react-bootstrap'
import { motion } from 'framer-motion'
import { useCategories } from '../hooks/useCategories'
import { useFeaturedProducts } from '../hooks/useProducts'
import CategoryGrid from '../components/category/CategoryGrid'
import ItemList from '../components/product/ItemList'

export default function Home() {
  const { categories, loading: catLoading } = useCategories()
  const { products: featured, loading: featLoading } = useFeaturedProducts()

  return (
    <div>
      {/* Hero section */}
      <section
        className="position-relative text-white d-flex align-items-center overflow-hidden"
        style={{
          minHeight: '70vh',
          background: 'linear-gradient(135deg, #111827, #1f2937, #111827)',
        }}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="position-absolute"
          style={{
            top: '-50%', right: '-50%', width: '100%', height: '100%',
            background: 'radial-gradient(circle, rgba(217,119,6,0.1) 0%, transparent 70%)',
            borderRadius: '50%',
          }}
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
          className="position-absolute"
          style={{
            bottom: '-50%', left: '-50%', width: '100%', height: '100%',
            background: 'radial-gradient(circle, rgba(225,29,72,0.08) 0%, transparent 70%)',
            borderRadius: '50%',
          }}
        />
        <div
          className="position-absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at top, rgba(255,255,255,0.03), transparent)' }}
        />

        <Container className="position-relative text-center" style={{ zIndex: 1 }}>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-uppercase small fw-semibold mb-3"
            style={{ color: '#fbbf24', letterSpacing: '0.3em' }}
          >
            Colección 2026
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="display-4 fw-light mb-4"
          >
            Productos que{' '}
            <span
              className="fw-semibold"
              style={{ background: 'linear-gradient(135deg, #fbbf24, #f43f5e)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
            >
              inspiran
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="lead text-white-50 mx-auto mb-5"
            style={{ maxWidth: '500px' }}
          >
            Descubre nuestra selección curada de productos esenciales. Envío gratis en pedidos superiores a $50.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="d-flex justify-content-center gap-3"
          >
            <Link to="/products">
              <Button variant="warning" className="fw-semibold px-4 py-2 border-0 shadow">
                Explorar productos
              </Button>
            </Link>
            <Link to="/products?category=1">
              <Button variant="outline-light" className="px-4 py-2">
                Electrónica
              </Button>
            </Link>
          </motion.div>
        </Container>

        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="position-absolute bottom-0 start-50 translate-middle-x mb-4 text-white-50"
          style={{ opacity: 0.3 }}
        >
          <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </motion.div>
      </section>

      <Container className="py-5">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="d-flex align-items-center justify-content-between mb-4">
            <h6 className="text-uppercase small fw-semibold mb-0">Categorías</h6>
          </div>
          <CategoryGrid categories={categories} loading={catLoading} />
        </motion.section>
      </Container>

      <Container className="pb-5">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="d-flex align-items-center justify-content-between mb-4">
            <h6 className="text-uppercase small fw-semibold mb-0">Destacados</h6>
            <Link to="/products" className="small text-muted text-decoration-none">Ver todo →</Link>
          </div>
          <ItemList products={featured} loading={featLoading} />
        </motion.section>
      </Container>
    </div>
  )
}
