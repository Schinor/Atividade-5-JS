import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import Menu from './components/Menu'
import CartModal from './components/CartModal'
import SummaryModal from './components/SummaryModal'
import ContactForm from './components/ContactForm'

function App() {
  const [view, setView] = useState('home')
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('pizzaria_cart')
    return savedCart ? JSON.parse(savedCart) : []
  })
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isSummaryOpen, setIsSummaryOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem('pizzaria_cart', JSON.stringify(cart))
  }, [cart])

  const handleOrder = (pizza) => {
    setCart(prev => [...prev, { name: pizza.name, price: pizza.price }])
    alert(`${pizza.name} adicionada ao carrinho!`)
  }

  const handleRemove = (index) => {
    setCart(prev => prev.filter((_, i) => i !== index))
  }

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Seu carrinho está vazio!")
      return
    }
    setIsCartOpen(false)
    setIsSummaryOpen(true)
  }

  const handleConfirmOrder = () => {
    alert("Pedido confirmado com sucesso! Obrigado pela preferência.")
    setCart([])
    setIsSummaryOpen(false)
  }

  return (
    <div className="body-container">
      <Header 
        view={view} 
        setView={setView} 
        cartCount={cart.length} 
        onOpenCart={() => setIsCartOpen(true)} 
      />

      {view === 'home' ? (
        <Menu onOrder={handleOrder} />
      ) : (
        <ContactForm />
      )}

      <footer className="footer">
        <p className="footer-text">&copy; 2023 Pizzaria do Zé</p>
      </footer>

      <CartModal 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart} 
        onRemove={handleRemove}
        onCheckout={handleCheckout}
      />

      <SummaryModal 
        isOpen={isSummaryOpen} 
        onClose={() => setIsSummaryOpen(false)} 
        cart={cart} 
        onConfirm={handleConfirmOrder}
      />
    </div>
  )
}

export default App
