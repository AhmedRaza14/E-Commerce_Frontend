import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useAuth } from './AuthContext'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const { isAuthenticated } = useAuth()
  const [cartItems, setCartItems] = useState(() => {
    try {
      const stored = localStorage.getItem('cartItems')
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  })

  // Sync cart items with localStorage
  useEffect(() => {
    if (isAuthenticated) {
      localStorage.setItem('cartItems', JSON.stringify(cartItems))
    } else {
      localStorage.removeItem('cartItems')
    }
  }, [cartItems, isAuthenticated])

  // Clear cart on logout
  useEffect(() => {
    if (!isAuthenticated) {
      setCartItems([])
    }
  }, [isAuthenticated])

  /**
   * Add item to cart - Protected: Requires user authentication
   */
  const addToCart = (product, qty = 1) => {
    if (!isAuthenticated) {
      // Redirect unauthenticated user to login page
      window.location.hash = '#/login'
      return {
        success: false,
        requireAuth: true,
        message: 'Please log in to add items to your shopping cart.',
      }
    }

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      const stock = typeof product.stock === 'number' ? product.stock : Infinity

      if (existing) {
        const nextQty = Math.min(existing.qty + qty, stock)
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: nextQty, stock } : item
        )
      }

      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          qty: Math.min(qty, stock),
          image: product.image,
          stock,
          size: product.size || 'medium',
          color: product.color || 'blue',
          material: product.material || 'Plastic',
          seller: product.seller || 'Artel Market',
        },
      ]
    })

    return { success: true }
  }

  const removeFromCart = (id) => {
    if (!isAuthenticated) return
    setCartItems((prev) => prev.filter((item) => item.id !== id))
  }

  const updateQuantity = (id, qty) => {
    if (!isAuthenticated) return
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item
        const stock = typeof item.stock === 'number' ? item.stock : Infinity
        const safeQty = Math.max(1, Math.min(Number(qty), stock))
        return { ...item, qty: safeQty }
      })
    )
  }

  const clearCart = () => setCartItems([])

  const cartCount = useMemo(
    () => (isAuthenticated ? cartItems.reduce((total, item) => total + item.qty, 0) : 0),
    [cartItems, isAuthenticated]
  )

  const activeCartItems = useMemo(() => (isAuthenticated ? cartItems : []), [cartItems, isAuthenticated])

  const value = useMemo(
    () => ({
      cartItems: activeCartItems,
      cartCount,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    }),
    [activeCartItems, cartCount, isAuthenticated]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used inside CartProvider')
  }
  return context
}