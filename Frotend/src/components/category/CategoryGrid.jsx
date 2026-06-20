import { Row, Col } from 'react-bootstrap'
import CategoryCard from './CategoryCard'
import Loading from '../ui/Loading'

// Grilla de categorías usando react-bootstrap
export default function CategoryGrid({ categories, loading }) {
  if (loading) return <Loading message="Cargando categorías..." />

  return (
    <Row xs={2} sm={3} lg={5} className="g-3">
      {categories.map((category, i) => (
        <Col key={category.id}>
          <CategoryCard category={category} index={i} />
        </Col>
      ))}
    </Row>
  )
}
