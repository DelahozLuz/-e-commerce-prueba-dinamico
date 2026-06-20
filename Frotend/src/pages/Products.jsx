import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Container, Row, Col, Form, Dropdown } from 'react-bootstrap'
import { useCategories } from '../hooks/useCategories'
import ItemListContainer from '../components/product/ItemListContainer'
import { motion } from 'framer-motion'

// Página de productos
export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const categoryId = searchParams.get('category') || ''
  const search = searchParams.get('search') || ''
  const [searchInput, setSearchInput] = useState(search)
  const { categories } = useCategories()

  function handleSearch(e) {
    e.preventDefault()
    const params = new URLSearchParams(searchParams)
    if (searchInput.trim()) {
      params.set('search', searchInput.trim())
    } else {
      params.delete('search')
    }
    setSearchParams(params)
  }

  function handleCategoryChange(id) {
    const params = new URLSearchParams(searchParams)
    if (id) {
      params.set('category', id)
    } else {
      params.delete('category')
    }
    setSearchParams(params)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Container className="py-4">
        <div className="d-flex flex-column flex-sm-row align-items-start align-items-sm-center justify-content-between gap-3 mb-4">
          <h6 className="text-uppercase small fw-semibold mb-0">Productos</h6>

          <div className="d-flex gap-2 w-100 w-sm-auto">
     
            <Form onSubmit={handleSearch} className="flex-grow-1">
              <Form.Control
                type="text"
                placeholder="Buscar..."
                size="sm"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
            </Form>
            
            <Form.Select
              size="sm"
              value={categoryId}
              onChange={(e) => handleCategoryChange(e.target.value)}
              style={{ maxWidth: '140px' }}
            >
              <option value="">Todo</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </Form.Select>
          </div>
        </div>

        <ItemListContainer categoryId={categoryId} search={search} />
      </Container>
    </motion.div>
  )
}
