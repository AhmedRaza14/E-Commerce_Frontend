import { createContext, useContext, useCallback, useMemo } from 'react'
import { useLocalStorage } from '../../shared/hooks/useLocalStorage'
import { useCart } from '../cart/CartContext'

const WishlistContext = createContext(null)

/**
 * WishlistProvider — Manages the global wishlist state.
 *
 * Uses useLocalStorage so wishlist items are persisted across page refreshes.
 * Provides toggle, add, remove, and moveToCart actions.
 */
export function WishlistProvider({ children }) {
  const { addToCart } = useCart()

  // Persist wishlist items (full product objects) to localStorage
  const [wishlistItems, setWishlistItems] = useLocalStorage('wishlist', [])

  /**
   * useCallback: Memoize so reference is stable — prevents child re-renders
   * when the parent re-renders without wishlist actually changing.
   */
  const addToWishlist = useCallback((product) => {
    setWishlistItems((prev) => {
      const alreadyExists = prev.some((item) => item.id === product.id)
      if (alreadyExists) return prev
      return [...prev, product]
    })
  }, [setWishlistItems])

  const removeFromWishlist = useCallback((id) => {
    setWishlistItems((prev) => prev.filter((item) => item.id !== id))
  }, [setWishlistItems])

  /**
   * Toggle: adds product if not in wishlist, removes it if it already is.
   * This is the main action called from ProductCard.
   */
  const toggleWishlist = useCallback((product) => {
    setWishlistItems((prev) => {
      const exists = prev.some((item) => item.id === product.id)
      if (exists) return prev.filter((item) => item.id !== product.id)
      return [...prev, product]
    })
  }, [setWishlistItems])

  /** Returns true if a product ID is currently in the wishlist */
  const isWishlisted = useCallback(
    (id) => wishlistItems.some((item) => item.id === id),
    [wishlistItems]
  )

  /**
   * Move product directly from wishlist to cart in one click.
   * Removes from wishlist then adds to cart.
   */
  const moveToCart = useCallback((product) => {
    removeFromWishlist(product.id)
    addToCart(product, 1)
  }, [removeFromWishlist, addToCart])

  /**
   * useMemo: Quick ID lookup array derived from wishlistItems.
   * Only recalculates when wishlistItems array reference changes.
   */
  const wishlistIds = useMemo(
    () => wishlistItems.map((item) => item.id),
    [wishlistItems]
  )

  /** useMemo: badge count for Navbar */
  const wishlistCount = useMemo(() => wishlistItems.length, [wishlistItems])

  const value = useMemo(() => ({
    wishlistItems,
    wishlistIds,
    wishlistCount,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    isWishlisted,
    moveToCart,
  }), [wishlistItems, wishlistIds, wishlistCount, addToWishlist, removeFromWishlist, toggleWishlist, isWishlisted, moveToCart])

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (!context) {
    throw new Error('useWishlist must be used inside WishlistProvider')
  }
  return context
}
