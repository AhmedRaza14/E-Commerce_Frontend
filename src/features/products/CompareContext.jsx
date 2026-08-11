import { createContext, useContext, useState, useCallback, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'

const CompareContext = createContext(null)

const MAX_COMPARE = 3

/**
 * CompareProvider — Manages up to 3 selected products for side-by-side comparison.
 *
 * State is in-memory (not persisted) and clears when navigating away from /compare.
 */
export function CompareProvider({ children }) {
  const [selectedProducts, setSelectedProducts] = useState([])

  /** Returns true if a product is currently selected for comparison */
  const isSelected = useCallback(
    (id) => selectedProducts.some((p) => p.id === id),
    [selectedProducts]
  )

  /** Returns true if 3 products are already selected (max reached) */
  const canAddMore = useMemo(
    () => selectedProducts.length < MAX_COMPARE,
    [selectedProducts]
  )

  /** Toggle a product in/out of the comparison selection */
  const toggleCompare = useCallback((product) => {
    setSelectedProducts((prev) => {
      const exists = prev.some((p) => p.id === product.id)
      if (exists) return prev.filter((p) => p.id !== product.id)
      if (prev.length >= MAX_COMPARE) return prev // silently ignore if max reached
      return [...prev, product]
    })
  }, [])

  /** Clear all selected products (called when leaving /compare page) */
  const clearComparison = useCallback(() => {
    setSelectedProducts([])
  }, [])

  const compareCount = useMemo(() => selectedProducts.length, [selectedProducts])

  const value = useMemo(() => ({
    selectedProducts,
    compareCount,
    canAddMore,
    isSelected,
    toggleCompare,
    clearComparison,
  }), [selectedProducts, compareCount, canAddMore, isSelected, toggleCompare, clearComparison])

  return (
    <CompareContext.Provider value={value}>
      {children}
    </CompareContext.Provider>
  )
}

export function useCompare() {
  const context = useContext(CompareContext)
  if (!context) {
    throw new Error('useCompare must be used inside CompareProvider')
  }
  return context
}
