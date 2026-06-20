const categorias = [
  { id: 1, name: 'Electrónica', slug: 'electronica', image: '/images/categories/audifonos.jpg' },
  { id: 2, name: 'Ropa', slug: 'ropa', image: '/images/categories/ropa.jpg' },
  { id: 3, name: 'Hogar', slug: 'hogar', image: '/images/categories/hogar.jpg' },
  { id: 4, name: 'Deportes', slug: 'deportes', image: '/images/categories/deportes.webp' },
  { id: 5, name: 'Libros', slug: 'libros', image: '/images/categories/libros.jpg' },
]

const productos = [
  { id: 1, name: 'Auriculares Bluetooth', price: 59.99, description: 'Auriculares inalámbricos con cancelación de ruido activa.', image: '/images/products/Auriculares.webp', categoryId: 1, rating: 4.5 },
  { id: 2, name: 'Smartwatch Deportivo', price: 199.99, description: 'Reloj inteligente con GPS y monitor cardíaco.', image: '/images/products/Smartwatch.jpg', categoryId: 1, rating: 4.3 },
  { id: 3, name: 'Cámara Digital 4K', price: 449.99, description: 'Cámara mirrorless con grabación 4K.', image: '/images/products/camara.jpg', categoryId: 1, rating: 4.7 },
  { id: 4, name: 'Altavoz Portátil', price: 39.99, description: 'Altavoz Bluetooth resistente al agua.', image: '/images/products/Altavoz.jpg', categoryId: 1, rating: 4.2 },
  { id: 5, name: 'Teclado Mecánico', price: 89.99, description: 'Teclado mecánico retroiluminado.', image: '/images/products/teclado.jpg', categoryId: 1, rating: 4.6 },

  { id: 6, name: 'Camiseta Algodón', price: 24.99, description: 'Camiseta de algodón orgánico.', image: '/images/products/camisa.jpg', categoryId: 2, rating: 4.0 },
  { id: 7, name: 'Chaqueta Impermeable', price: 89.99, description: 'Chaqueta ideal para senderismo.', image: '/images/products/Chaqueta.png', categoryId: 2, rating: 4.6 },
  { id: 8, name: 'Zapatos Casual', price: 69.99, description: 'Zapatos de cuero con suela antideslizante.', image: '/images/products/zapatos.avif', categoryId: 2, rating: 4.4 },
  { id: 9, name: 'Vestido Elegante', price: 54.99, description: 'Vestido de diseño moderno.', image: '/images/products/vestido.jpeg', categoryId: 2, rating: 4.1 },

  { id: 10, name: 'Lámpara LED', price: 34.99, description: 'Lámpara de escritorio LED con brillo ajustable.', image: '/images/products/lampara.jpg', categoryId: 3, rating: 4.3 },
  { id: 11, name: 'Set de Sartenes', price: 79.99, description: 'Set de 3 sartenes antiadherentes.', image: '/images/products/sartenes.webp', categoryId: 3, rating: 4.5 },

  { id: 12, name: 'Bicicleta Montaña', price: 499.99, description: 'Bicicleta con cuadro de aluminio.', image: '/images/products/bicicleta.png', categoryId: 4, rating: 4.8 },
  { id: 13, name: 'Pelota de Fútbol', price: 29.99, description: 'Pelota oficial de fútbol.', image: '/images/products/pelota.webp', categoryId: 4, rating: 4.2 },

  { id: 14, name: 'Novela Best Seller', price: 19.99, description: 'La novela más vendida del año.', image: '/images/products/novela.jpg', categoryId: 5, rating: 4.6 },
  { id: 15, name: 'Libro de Recetas', price: 24.99, description: 'Recetario con más de 200 recetas.', image: '/images/products/librorecetas.jpg', categoryId: 5, rating: 4.4 },
]

function esperar(ms) {
  return new Promise(r => setTimeout(r, ms))
}

export async function traerCategorias() {
  await esperar(300)
  return categorias.map(c => ({ ...c }))
}

export async function traerProductos(filtros = {}) {
  await esperar(300)
  let resultado = [...productos]
  if (filtros.categoryId) {
    resultado = resultado.filter(p => p.categoryId === Number(filtros.categoryId))
  }
  if (filtros.search) {
    const busqueda = filtros.search.toLowerCase()
    resultado = resultado.filter(p => p.name.toLowerCase().includes(busqueda))
  }
  return resultado
}

export async function traerProductoPorId(id) {
  await esperar(300)
  const producto = productos.find(p => p.id === Number(id))
  if (!producto) throw new Error('Producto no encontrado')
  return { ...producto }
}

export async function traerDestacados() {
  await esperar(300)
  return productos.filter(p => p.rating >= 4.5).slice(0, 4)
}
