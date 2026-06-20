import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleCheck } from '@fortawesome/free-solid-svg-icons'
import { useCart } from '../context/CartContext'
import Brief from '../components/ui/Brief'
import { motion, AnimatePresence } from 'framer-motion'

// Vista final de confirmación de compra con formulario y Brief
export default function Checkout() {
  const { cart, totalPrice, vaciar } = useCart()
  const navigate = useNavigate()
  const [submitted, setSubmitted] = useState(false)

  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
  })

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      vaciar()
      navigate('/')
    }, 2500)
  }

  if (cart.length === 0 && !submitted) {
    navigate('/cart')
    return null
  }

  if (submitted) {
    return (
      <Container className="py-5">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-5"
          style={{ maxWidth: '450px', margin: '0 auto' }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
            className="mb-4"
          >
            <FontAwesomeIcon icon={faCircleCheck} size="4x" className="text-success" />
          </motion.div>
          <h3 className="fw-light mb-3">Pedido confirmado</h3>
          <p className="text-muted small">Gracias por tu compra. Te enviaremos un correo con los detalles.</p>
        </motion.div>
      </Container>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Container className="py-4">
        <h6 className="text-uppercase small fw-semibold mb-4">Checkout</h6>

        <Row className="g-5">
          <Col md={7}>
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <h6 className="text-uppercase small fw-semibold mb-3">Información de envío</h6>
              <Form onSubmit={handleSubmit}>
                <Row className="g-3">
                  <Col xs={12}>
                    <Form.Control
                      name="name"
                      placeholder="Nombre completo"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </Col>
                  <Col xs={12}>
                    <Form.Control
                      type="email"
                      name="email"
                      placeholder="Email"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </Col>
                  <Col xs={12}>
                    <Form.Control
                      name="address"
                      placeholder="Dirección"
                      value={form.address}
                      onChange={handleChange}
                      required
                    />
                  </Col>
                  <Col xs={6}>
                    <Form.Control
                      name="city"
                      placeholder="Ciudad"
                      value={form.city}
                      onChange={handleChange}
                      required
                    />
                  </Col>
                  <Col xs={6}>
                    <Form.Control
                      name="zip"
                      placeholder="Código postal"
                      value={form.zip}
                      onChange={handleChange}
                      required
                    />
                  </Col>
                  <Col xs={12}>
                    <Button
                      type="submit"
                      variant="warning"
                      className="w-100 fw-semibold border-0 mt-2"
                    >
                      Confirmar pedido — ${totalPrice.toFixed(2)}
                    </Button>
                  </Col>
                </Row>
              </Form>
            </motion.div>
          </Col>

          <Col md={5}>
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <Card className="border-0 shadow-sm" style={{ borderRadius: '12px' }}>
                <Card.Body>
                  <h6 className="text-uppercase small fw-semibold mb-3">Resumen del pedido</h6>
                  <Brief items={cart} />
                  <hr />
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="fw-semibold">Total</span>
                    <span
                      className="fw-bold fs-5"
                      style={{ background: 'linear-gradient(135deg, #d97706, #e11d48)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
                    >
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>
                </Card.Body>
              </Card>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </motion.div>
  )
}
