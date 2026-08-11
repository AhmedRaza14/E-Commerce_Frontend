import { useState, useEffect, useCallback } from 'react'

/**
 * useFetch — Custom hook that handles loading, error, and data states for any API call.
 *
 * Why: Avoids repeating the same loading/error/data state boilerplate in every
 * component that needs to fetch data from an API.
 *
 * @param {string} url - The URL to fetch data from
 * @returns {{ data: any, loading: boolean, error: string|null, refetch: Function }}
 *
 * Usage:
 *   const { data: products, loading, error, refetch } = useFetch(`${API_URL}/products`)
 */
export function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchData = useCallback(async () => {
    // Reset state before every fetch (including retries)
    setLoading(true)
    setError(null)

    try {
      const response = await fetch(url)

      if (!response.ok) {
        throw new Error(`Server returned status ${response.status}`)
      }

      const json = await response.json()
      setData(json)
    } catch (err) {
      console.error(`useFetch: Failed to fetch "${url}":`, err)
      setError(err.message || 'An unexpected error occurred. Please try again.')
      setData(null)
    } finally {
      setLoading(false)
    }
  }, [url])

  // Automatically fetch on mount and whenever url changes
  useEffect(() => {
    if (!url) return
    fetchData()
  }, [fetchData])

  return {
    data,
    loading,
    error,
    /** Call refetch() to manually retry after an error */
    refetch: fetchData,
  }
}
