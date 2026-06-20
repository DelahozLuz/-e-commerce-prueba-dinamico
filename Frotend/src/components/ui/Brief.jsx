import { ListGroup } from 'react-bootstrap'

// Muestra el detalle de productos agregados con cantidades y subtotal por ítem
export default function Brief({ items }) {
  return (
    <ListGroup variant="flush" className="border rounded-3">
      {items.map(item => (
        <ListGroup.Item key={item.id} className="d-flex justify-content-between align-items-center py-3">
          <div className="d-flex align-items-center gap-3">
            <div
              className="bg-light rounded overflow-hidden"
              style={{ width: '50px', height: '50px', minWidth: '50px' }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div>
              <div className="fw-semibold small">{item.name}</div>
              <div className="text-muted small">
                ${item.price.toFixed(2)} x {item.quantity}
              </div>
            </div>
          </div>
          <div className="fw-bold small">
            ${(item.price * item.quantity).toFixed(2)}
          </div>
        </ListGroup.Item>
      ))}
    </ListGroup>
  )
}
