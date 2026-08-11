import { useState, useEffect } from 'react'

/**
 * useDebounce — Custom hook that delays updating a value until the user stops
 * changing it for the specified delay period.
 *
 * Why: Prevents firing an expensive operation (API call, filtering) on every
 * single keystroke. With 400ms delay, the search only fires once the user
 * stops typing, reducing unnecessary renders and API calls.
 *
 * @param {*}      value - The value to debounce (typically a search string)
 * @param {number} delay - Debounce delay in milliseconds (default: 400ms)
 * @returns {*}          - The debounced value (lags behind `value` by `delay` ms)
 *
 * Usage:
 *   const debouncedSearch = useDebounce(searchTerm, 400)
 *   // use debouncedSearch in useMemo/useEffect instead of searchTerm
 */
export function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    // Set a timer to update the debounced value after the delay
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    // Cleanup: cancel the timer if value changes before delay expires
    // This is the key mechanism — if user keeps typing, previous timers
    // are cancelled and only the final one after they stop fires.
    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}
