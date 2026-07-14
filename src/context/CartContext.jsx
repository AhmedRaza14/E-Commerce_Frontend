import { createContext, useContext, useEffect, useMemo, useState } from 'react'

// Week 03: cart state lives here, in a single Context, so any component
// (Navbar badge, Product cards, Cart page) can read/update it without
// prop-drilling. It's also persisted to localStorage so a page refresh
// doesn't wipe the cart.
const CartContext = createContext(null)
const CART_STORAGE_KEY = 'ecommerce-cart-items'

// Read the saved cart once, on initial render, so the cart is restored
// immediately on app load instead of flashing empty first.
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

  // Whenever cartItems changes (add/remove/quantity update), write the
  // whole cart back to localStorage so it survives a refresh.
  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems))
  }, [cartItems])

  const addToCart = (product, qty = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      const stock = typeof product.stock === 'number' ? product.stock : Infinity

      if (existing) {
        // Prevent duplicate entries — if it's already in the cart, just
        // bump its quantity instead of adding a second row for it.
        // Never let the combined quantity exceed what's in stock.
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

  // Used by the +/- buttons and by "move to cart" on the Cart page.
  const updateQuantity = (id, qty) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item
        const stock = typeof item.stock === 'number' ? item.stock : Infinity
        // Never let the user set a quantity higher than what's in stock,
        // and never below 1 (use Remove to delete the item instead).
        const safeQty = Math.max(1, Math.min(Number(qty), stock))
        return { ...item, qty: safeQty }
      })
    )
  }

  const clearCart = () => setCartItems([])

  // Total item count across the whole cart (sum of quantities, not just
  // number of distinct products) — shown as the Navbar badge.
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

// Convenience hook so components just call useCart() instead of importing
// useContext + CartContext everywhere.
export function useCart() {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error('useCart must be used inside CartProvider')
  }

  return context
}