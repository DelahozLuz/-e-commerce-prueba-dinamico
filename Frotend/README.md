# Dinamico — Frontend

Aplicación de comercio electrónico construida con React + Vite + Bootstrap.

## Cómo ejecutar desde GitHub

```bash
git clone https://github.com/DelahozLuz/-e-commerce-prueba-dinamico.git
cd Frotend
npm install
npm run dev
```

Esto abre la app en `http://localhost:5173`.

## Stack

- **React 18** con componentes funcionales y hooks
- **Vite 5** para bundling y desarrollo
- **React Bootstrap** para componentes UI
- **Font Awesome** para iconos
- **Framer Motion** para animaciones
- **React Router v6** para navegación
- **React Context + useReducer** para estado global del carrito

## Componentes

| Componente | Descripción |
|---|---|
| `NavBar` | Barra superior con logo, enlaces y CartWidget |
| `CartWidget` | Ícono del carrito con badge de cantidad |
| `ItemListContainer` | Contenedor que obtiene productos y renderiza ItemList |
| `ItemList` | Grilla de tarjetas de producto |
| `Item` | Tarjeta individual con imagen, nombre, precio y AddItemButton |
| `ItemDetailContainer` | Busca producto por ID y renderiza ItemDetail |
| `ItemDetail` | Detalle completo con ItemQuantitySelector |
| `ItemQuantitySelector` | Selector de cantidad con botones +/- |
| `AddItemButton` | Botón que agrega al carrito vía CartContext |
| `CartContext` | Contexto global del carrito (agregar, quitar, totales) |
| `Checkout` | Vista con formulario y resumen de compra |
| `Brief` | Detalle de productos con cantidades y subtotales |

## Scripts

```bash
npm run dev      # Desarrollo (localhost:5173)
npm run build    # Build producción
npm run preview  # Preview del build
```

## Estructura

```
src/
  components/
    cart/        # CartItem, CartSummary, CartWidget
    category/    # CategoryCard, CategoryGrid
    layout/      # Navbar, Footer, Layout
    product/     # Item, ItemList, ItemListContainer, ItemDetail, ItemDetailContainer, ItemQuantitySelector, AddItemButton
    ui/          # Loading, ErrorMessage, EmptyState, Brief, SearchBar
  context/       # CartContext (useReducer + localStorage)
  hooks/         # useProducts, useCategories
  pages/         # Home, Products, ProductDetail, Cart, Checkout
  services/      # Mock API (api.js)
```
