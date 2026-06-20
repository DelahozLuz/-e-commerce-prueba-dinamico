import { Button, ButtonGroup } from 'react-bootstrap'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus, faMinus } from '@fortawesome/free-solid-svg-icons'

export default function ItemQuantitySelector({ quantity, setQuantity, max = 99 }) {
  function decrementar() {
    if (quantity > 1) setQuantity(q => q - 1)
  }

  function incrementar() {
    if (quantity < max) setQuantity(q => q + 1)
  }

  return (
    <ButtonGroup size="sm" className="shadow-sm">
      <Button variant="outline-secondary" onClick={decrementar} disabled={quantity <= 1}>
        <FontAwesomeIcon icon={faMinus} />
      </Button>
      <span
        className="d-flex align-items-center justify-content-center px-3 bg-white border-top border-bottom"
        style={{ minWidth: '40px', fontSize: '0.9rem', fontWeight: 600 }}
      >
        {quantity}
      </span>
      <Button variant="outline-secondary" onClick={incrementar} disabled={quantity >= max}>
        <FontAwesomeIcon icon={faPlus} />
      </Button>
    </ButtonGroup>
  )
}
