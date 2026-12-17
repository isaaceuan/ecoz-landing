import { useCallback, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Categories from './components/Categories'
import ProductShowcase from './components/ProductShowcase'
import Brands from './components/Brands'
import Process from './components/Process'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppFab from './components/WhatsAppFab'

export default function App() {
  const [category, setCategory] = useState('all')

  // Desde categorías o footer: filtra el catálogo y desplaza hasta él
  const goToCategory = useCallback((id) => {
    setCategory(id)
    requestAnimationFrame(() => document.getElementById('productos')?.scrollIntoView({ behavior: 'smooth' }))
  }, [])

  return (
    <>
      <a href="#productos" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
        Saltar al catálogo
      </a>
      <Header />
      <main>
        <Hero />
        <Categories onSelect={goToCategory} />
        <ProductShowcase category={category} onCategoryChange={setCategory} />
        <Brands />
        <Process />
        <Contact />
      </main>
      <Footer onSelect={goToCategory} />
      <WhatsAppFab />
    </>
  )
}
