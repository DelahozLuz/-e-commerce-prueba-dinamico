import { Link } from 'react-router-dom'
import { Navbar as BSNavbar, Nav, Container } from 'react-bootstrap'
import CartWidget from '../cart/CartWidget'
import { motion } from 'framer-motion'

// Barra de navegación superior
export default function Navbar() {
  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <BSNavbar bg="white" expand="md" className="shadow-sm border-bottom" sticky="top">
        <Container>
          <BSNavbar.Brand as={Link} to="/" className="fw-bold">
            <span style={{ background: 'linear-gradient(135deg, #d97706, #e11d48)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Dinamico
            </span>
          </BSNavbar.Brand>

          <BSNavbar.Toggle aria-controls="main-nav" />

          <BSNavbar.Collapse id="main-nav">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/">Inicio</Nav.Link>
              <Nav.Link as={Link} to="/products">Productos</Nav.Link>
            </Nav>
            <Nav>
              <CartWidget />
            </Nav>
          </BSNavbar.Collapse>
        </Container>
      </BSNavbar>
    </motion.div>
  )
}
