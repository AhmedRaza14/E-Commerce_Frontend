import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)
const CART_STORAGE_KEY = 'ecommerce-cart-items'

function readCartFromStorage() {
  if (typeof window === 'undefined') return []

  try {
    const saved = window.localStorage.getItem(CART_STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(readCartFromStorage)

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems))
  }, [cartItems])

  const addToCart = (product, qty = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      const stock = typeof product.stock === 'number' ? product.stock : Infinity

      if (existing) {
        // Never let the combined quantity exceed what's in stock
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
  }

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id))
  }

  const updateQuantity = (id, qty) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item
        const stock = typeof item.stock === 'number' ? item.stock : Infinity
        // Never let the user set a quantity higher than what's in stock
        const safeQty = Math.max(1, Math.min(Number(qty), stock))
        return { ...item, qty: safeQty }
      })
    )
  }

  const clearCart = () => setCartItems([])

  const cartCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.qty, 0),
    [cartItems]
  )

  const value = useMemo(
    () => ({
      cartItems,
      cartCount,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    }),
    [cartItems, cartCount]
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