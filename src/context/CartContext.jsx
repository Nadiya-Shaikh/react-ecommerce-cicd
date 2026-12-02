import { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext()

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem('cart')) || []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCart)
  const [lastOrder, setLastOrder] = useState(null)

  // keep the cart even if the page is refreshed
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  function addToCart(product, quantity = 1) {
    const existing = cart.find((item) => item.id === product.id)

    if (existing) {
      updateQuantity(product.id, existing.quantity + quantity)
    } else {
      setCart([...cart, { ...product, quantity: quantity }])
    }
  }

  function updateQuantity(id, quantity) {
    if (quantity < 1) return
    setCart(
      cart.map((item) => (item.id === id ? { ...item, quantity: quantity } : item))
    )
  }

  function removeFromCart(id) {
    setCart(cart.filter((item) => item.id !== id))
  }

  function clearCart() {
    setCart([])
  }

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const deliveryCharge = totalPrice === 0 || totalPrice >= 999 ? 0 : 49
  const grandTotal = totalPrice + deliveryCharge

  const value = {
    cart,
    itemCount,
    totalPrice,
    deliveryCharge,
    grandTotal,
    lastOrder,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    setLastOrder,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  return useContext(CartContext)
}
