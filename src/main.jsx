import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { initBotId } from 'botid/client/core'
import './index.css'
import App from './App.jsx'
import CartProvider from './components/CartProvider'

if (import.meta.env.PROD) {
  initBotId({
    protect: [{ path: '/api/contacto', method: 'POST', advancedOptions: { checkLevel: 'basic' } }],
  })
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
      <App />
    </CartProvider>
  </StrictMode>,
)
