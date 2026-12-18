import { useEffect, useRef, useState } from 'react'
import { PRODUCTS } from '../data/catalog'
import { CART_KEY, CART_TTL, cartSnapshot, readCart, setQuantity } from '../lib/cart'
import { CartContext } from '../lib/useCart'
import CartDrawer from './CartDrawer'

const catalog = new Map(PRODUCTS.map((product) => [product.id, product]))

function persist(snapshot) {
  if (snapshot) localStorage.setItem(CART_KEY, JSON.stringify(snapshot))
  else localStorage.removeItem(CART_KEY)
}

export default function CartProvider({ children }) {
  const [snapshot, setSnapshot] = useState(() => {
    try {
      return readCart(localStorage.getItem(CART_KEY), PRODUCTS)
    } catch {
      return null
    }
  })
  const cart = snapshot?.cart ?? {}
  const expiresAt = snapshot?.expiresAt
  const [addSequence, setAddSequence] = useState(0)
  const [storageError, setStorageError] = useState(false)
  const dialog = useRef(null)
  const items = Object.entries(cart).map(([id, quantity]) => ({ product: catalog.get(id), quantity }))
  const count = items.reduce((sum, item) => sum + item.quantity, 0)

  useEffect(() => {
    function sync(event) {
      if (event && event.key !== CART_KEY && event.key !== null) return
      try {
        const raw = localStorage.getItem(CART_KEY)
        const current = readCart(raw, PRODUCTS)
        setSnapshot(current)
        if (event && !current) dialog.current?.close()
        // Retira los vencidos y guarda la fecha de los carritos migrados una sola vez.
        if (raw !== null && (!current || raw !== JSON.stringify(current))) persist(current)
      } catch {
        setStorageError(true)
      }
    }
    sync()
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  useEffect(() => {
    if (!expiresAt) return
    let timer
    function checkExpiry() {
      clearTimeout(timer)
      const remaining = expiresAt - Date.now()
      if (remaining > 0) {
        timer = setTimeout(checkExpiry, Math.min(remaining, CART_TTL))
        return
      }
      // Otra pestaña pudo renovar el carrito mientras esta estaba suspendida.
      if (!storageError) {
        try {
          const current = readCart(localStorage.getItem(CART_KEY), PRODUCTS)
          if (current) {
            setSnapshot(current)
            return
          }
          persist(null)
        } catch {
          setStorageError(true)
        }
      }
      setSnapshot(null)
      dialog.current?.close()
    }
    checkExpiry()
    window.addEventListener('pageshow', checkExpiry)
    document.addEventListener('visibilitychange', checkExpiry)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('pageshow', checkExpiry)
      document.removeEventListener('visibilitychange', checkExpiry)
    }
  }, [expiresAt, storageError])

  function update(next) {
    if (next === cart) return
    const updated = cartSnapshot(next)
    setSnapshot(updated)
    try {
      persist(updated)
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
