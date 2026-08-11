import { useState, useEffect } from 'react'

/**
 * useLocalStorage — Custom hook that syncs state with localStorage automatically.
 *
 * Why: Avoids manually calling localStorage.getItem / setItem everywhere.
 * It behaves exactly like useState, but the value is persisted across page refreshes.
 *
 * @param {string} key          - The localStorage key to read/write
 * @param {*}      initialValue - Default value if key doesn't exist yet
 * @returns {[any, Function]}   - [storedValue, setValue] — same API as useState
 */
export function useLocalStorage(key, initialValue) {
  // Lazy initializer: only read from localStorage once on mount
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      // Parse stored JSON, or return initialValue if nothing is stored yet
      return item !== null ? JSON.parse(item) : initialValue
    } catch (error) {
      // If parsing fails (corrupt data), fall back to initialValue
      console.warn(`useLocalStorage: Failed to parse key "${key}":`, error)
      return initialValue
    }
  })

  // Sync to localStorage whenever storedValue changes
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue))
    } catch (error) {
      console.warn(`useLocalStorage: Failed to write key "${key}":`, error)
    }
  }, [key, storedValue])

  return [storedValue, setStoredValue]
}
