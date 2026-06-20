import { Container, Row, Col } from 'react-bootstrap'

// Footer info de la tienda
export default function Footer() {
  return (
    <footer className="bg-dark text-white-50 mt-auto py-5">
      <Container>
        <Row className="g-4">
          <Col md={4}>
            <h5 className="text-white fw-bold mb-3">
              <span style={{ background: 'linear-gradient(135deg, #fbbf24, #f43f5e)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Dinamico
              </span>
            </h5>
            <p className="small">
              Tu tienda en línea de confianza. Productos seleccionados con los mejores precios.
            </p>
          </Col>
          <Col md={2}>
            <h6 className="text-white text-uppercase small fw-semibold mb-3">Enlaces</h6>
            <ul className="list-unstyled small">
              <li className="mb-2"><a href="/" className="text-white-50 text-decoration-none">Inicio</a></li>
              <li className="mb-2"><a href="/products" className="text-white-50 text-decoration-none">Productos</a></li>
              <li className="mb-2"><a href="/cart" className="text-white-50 text-decoration-none">Carrito</a></li>
            </ul>
          </Col>
          <Col md={3}>
            <h6 className="text-white text-uppercase small fw-semibold mb-3">Contacto</h6>
            <ul className="list-unstyled small">
              <li className="mb-2">hola@dinamico.com</li>
              <li className="mb-2">+1 234 567 890</li>
            </ul>
          </Col>
          <Col md={3}>
            <h6 className="text-white text-uppercase small fw-semibold mb-3">Legal</h6>
            <ul className="list-unstyled small">
              <li className="mb-2 text-white-50" style={{ cursor: 'pointer' }}>Privacidad</li>
              <li className="mb-2 text-white-50" style={{ cursor: 'pointer' }}>Términos</li>
            </ul>
          </Col>
        </Row>
        <hr className="border-secondary my-4" />
        <p className="text-center small mb-0">&copy; {new Date().getFullYear()} Dinamico</p>
      </Container>
    </footer>
  )
}
