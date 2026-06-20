import { Button, Spinner } from 'react-bootstrap'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCartPlus, faCheck } from '@fortawesome/free-solid-svg-icons'
import { useState } from 'react'
import { useCart } from '../../context/CartContext'

// Botón que agrega una cantidad específica del producto al carrito
export default function AddItemButton({ product, quantity }) {
  const { agregar } = useCart()
  const [added, setAdded] = useState(false)

  function handleClick() {
    // Agrega el producto tantas veces como indique quantity
    for (let i = 0; i < quantity; i++) {
      agregar(product)
    }
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <Button
      variant={added ? 'dark' : 'warning'}
      className="w-100 fw-semibold d-flex align-items-center justify-content-center gap-2"
      onClick={handleClick}
      disabled={added}
    >
      {added ? (
        <>
          <FontAwesomeIcon icon={faCheck} />
          Agregado
        </>
      ) : (
        <>
          <FontAwesomeIcon icon={faCartPlus} />
          Agregar al carrito
        </>
      )}
    </Button>
  )
}
