import { useEffect, useRef, useState } from 'react'
import { PRODUCTS } from '../data/catalog'
import { CART_KEY, readCart, setQuantity } from '../lib/cart'
import { CartContext } from '../lib/useCart'
import CartDrawer from './CartDrawer'

const catalog = new Map(PRODUCTS.map((product) => [product.id, product]))

function initialCart() {
  try {
    return readCart(localStorage.getItem(CART_KEY), PRODUCTS)
  } catch {
    return {}
  }
}

export default function CartProvider({ children }) {
  const [cart, setCart] = useState(initialCart)
  const [addSequence, setAddSequence] = useState(0)
  const [storageError, setStorageError] = useState(false)
  const dialog = useRef(null)
  const items = Object.entries(cart).map(([id, quantity]) => ({ product: catalog.get(id), quantity }))
  const count = items.reduce((sum, item) => sum + item.quantity, 0)

  useEffect(() => {
    function sync(event) {
      if (event.key === CART_KEY || event.key === null) setCart(initialCart())
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  function update(next) {
    setCart(next)
    try {
      if (Object.keys(next).length) localStorage.setItem(CART_KEY, JSON.stringify(next))
      else localStorage.removeItem(CART_KEY)
      setStorageError(false)
    } catch {
      setStorageError(true)
    }
  }

  function openCart() {
    dialog.current.showModal()
  }

  function add(id) {
    update(setQuantity(cart, id, (cart[id] ?? 0) + 1))
    setAddSequence((value) => value + 1)
  }

  return (
    <CartContext.Provider value={{ add, count, openCart, addSequence }}>
      {children}
      <CartDrawer
        dialog={dialog}
        items={items}
        storageError={storageError}
        onQuantity={(id, value) => update(setQuantity(cart, id, value))}
        onClear={() => update({})}
      />
    </CartContext.Provider>
  )
}
