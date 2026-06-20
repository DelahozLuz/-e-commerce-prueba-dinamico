import { Container } from 'react-bootstrap'
import { useProducts } from '../../hooks/useProducts'
import { useCategories } from '../../hooks/useCategories'
import ItemList from './ItemList'
import SearchBar from '../ui/SearchBar'
import { motion } from 'framer-motion'


export default function ItemListContainer({ categoryId, search }) {
  const { products, loading, error } = useProducts({
    categoryId: categoryId || undefined,
    search: search || undefined,
  })
  const { categories } = useCategories()

  function handleRetry() {
    window.location.reload()
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <ItemList products={products} loading={loading} error={error} onRetry={handleRetry} />
    </motion.div>
  )
}
