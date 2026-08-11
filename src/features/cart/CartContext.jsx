import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react'
import { useAuth } from '../../context/AuthContext'
import AuthRequiredModal from '../../components/AuthRequiredModal'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const { isAuthenticated } = useAuth()
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [authModalMessage, setAuthModalMessage] = useState('')

  // In-memory cart items state (no localStorage persistence for items)
  const [cartItems, setCartItems] = useState([])

  // Clear cart & remove any legacy cart keys when logged out
  useEffect(() => {
    if (!isAuthenticated) {
      setCartItems([])
      try {
        localStorage.removeItem('cartItems')
      } catch {}
    }
  }, [isAuthenticated])

  const openAuthModal = useCallback((msg) => {
    setAuthModalMessage(msg || 'Please log in or create an account to perform this action.')
    setIsAuthModalOpen(true)
  }, [])

  const closeAuthModal = useCallback(() => {
    setIsAuthModalOpen(false)
  }, [])

  /**
   * Add item to cart - Protected: Shows popup modal if unauthenticated
   *
   * useCallback: Memoize this function so ProductCard and other consumers
   * don't re-render just because the parent CartProvider re-renders.
   */
  const addToCart = useCallback((product, qty = 1) => {
    if (!isAuthenticated) {
      openAuthModal('Please log in or register to add items to your shopping cart.')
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
  }, [isAuthenticated, openAuthModal])

  const removeFromCart = useCallback((id) => {
    if (!isAuthenticated) return
    setCartItems((prev) => prev.filter((item) => item.id !== id))
  }, [isAuthenticated])

  const updateQuantity = useCallback((id, qty) => {
    if (!isAuthenticated) return
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item
        const stock = typeof item.stock === 'number' ? item.stock : Infinity
        const safeQty = Math.max(1, Math.min(Number(qty), stock))
        return { ...item, qty: safeQty }
      })
    )
  }, [isAuthenticated])

  const clearCart = useCallback(() => setCartItems([]), [])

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
      openAuthModal,
      closeAuthModal,
    }),
    [activeCartItems, cartCount, addToCart, removeFromCart, updateQuantity, clearCart, openAuthModal, closeAuthModal]
  )

  return (
    <CartContext.Provider value={value}>
      {children}
      <AuthRequiredModal
        isOpen={isAuthModalOpen}
        onClose={closeAuthModal}
        customMessage={authModalMessage}
      />
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used inside CartProvider')
  }
  return context
}
