import { createContext, useReducer, useContext } from 'react'

const CartContext = createContext()

function guardar(items) {
  try {
    localStorage.setItem('dinamico_cart', JSON.stringify(items))
  } catch {}
}

function reducer(state, action) {
  let next
  switch (action.type) {
    case 'ADD_ITEM': {
      const existe = state.find(i => i.id === action.payload.id)
      if (existe) {
        next = state.map(i => i.id === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i)
      } else {
        next = [...state, { ...action.payload, quantity: 1 }]
      }
      break
    }
    case 'REMOVE_ITEM':
      next = state.filter(i => i.id !== action.payload)
      break
    case 'UPDATE_QTY': {
      const { id, quantity } = action.payload
      next = quantity <= 0
        ? state.filter(i => i.id !== id)
        : state.map(i => i.id === id ? { ...i, quantity } : i)
      break
    }
    case 'CLEAR':
      next = []
      break
    default:
      return state
  }
  guardar(next)
  return next
}

export function CartProvider({ children }) {
  const datos = (() => {
    try {
      return JSON.parse(localStorage.getItem('dinamico_cart') || '[]')
    } catch { return [] }
  })()

  const [cart, dispatch] = useReducer(reducer, datos)

  const agregar = p => dispatch({ type: 'ADD_ITEM', payload: p })
  const quitar = id => dispatch({ type: 'REMOVE_ITEM', payload: id })
  const cambiarCantidad = (id, quantity) => dispatch({ type: 'UPDATE_QTY', payload: { id, quantity } })
  const vaciar = () => dispatch({ type: 'CLEAR' })

  const totalItems = cart.reduce((s, i) => s + i.quantity, 0)
  const totalPrice = cart.reduce((s, i) => s + i.price * i.quantity, 0)

  return (
    <CartContext.Provider value={{ cart, agregar, quitar, cambiarCantidad, vaciar, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart necesita un CartProvider')
  return ctx
}
