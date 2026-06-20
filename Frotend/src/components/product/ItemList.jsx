import { Row, Col } from 'react-bootstrap'
import Item from './Item'
import Loading from '../ui/Loading'
import ErrorMessage from '../ui/ErrorMessage'
import EmptyState from '../ui/EmptyState'


export default function ItemList({ products, loading, error, onRetry }) {
  if (loading) return <Loading message="Cargando productos..." />
  if (error) return <ErrorMessage message={error} onRetry={onRetry} />
  if (products.length === 0) return <EmptyState message="No se encontraron productos" />

  return (
    <Row xs={2} sm={2} md={3} lg={4} className="g-3">
      {products.map((product, i) => (
        <Col key={product.id}>
          <Item product={product} index={i} />
        </Col>
      ))}
    </Row>
  )
}
