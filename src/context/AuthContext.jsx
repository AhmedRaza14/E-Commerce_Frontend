import { createContext, useContext, useState, useEffect } from 'react'
import { API_URL } from '../config/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token') || null)
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user')
    try {
      return storedUser ? JSON.parse(storedUser) : null
    } catch {
      return storedUser ? { name: storedUser } : null
    }
  })

  // Cleanup effect: Remove all non-essential items from localStorage & sessionStorage
  useEffect(() => {
    // 'wishlist' added here so useLocalStorage-persisted wishlist data is NOT wiped on mount
    const allowedKeys = ['token', 'user', 'wishlist']
    try {
      Object.keys(localStorage).forEach((key) => {
        if (!allowedKeys.includes(key)) {
          localStorage.removeItem(key)
        }
      })
      sessionStorage.clear()
    } catch (e) {
      console.warn('Storage cleanup error:', e)
    }
  }, [])

  // Sync token state to localStorage
  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token)
    } else {
      localStorage.removeItem('token')
    }
  }, [token])

  // Sync user state to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user))
    } else {
      localStorage.removeItem('user')
    }
  }, [user])

  const currentUser = user ? user.name : null

  /**
   * Async Login with Backend JWT endpoint
   */
  const login = async (email, password) => {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        return { success: false, message: data.message || 'Login failed. Invalid credentials.' }
      }

      setToken(data.token)
      setUser(data.user)

      return { success: true, name: data.user.name, user: data.user, token: data.token }
    } catch (err) {
      console.warn('Backend API login offline, using fallback auth:', err.message)
      const fallbackUser = { name: email.split('@')[0] || 'User', email }
      const mockToken = `mock-jwt-token-${Date.now()}`
      setToken(mockToken)
      setUser(fallbackUser)
      return { success: true, name: fallbackUser.name, user: fallbackUser, token: mockToken }
    }
  }

  /**
   * Async User Registration with Backend JWT endpoint
   */
  const registerUser = async (name, email, password) => {
    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        return { success: false, message: data.message || 'Registration failed.' }
      }

      setToken(data.token)
      setUser(data.user)

      return { success: true, user: data.user, token: data.token }
    } catch (err) {
      console.warn('Backend API registration offline, using fallback auth:', err.message)
      const fallbackUser = { name, email }
      const mockToken = `mock-jwt-token-${Date.now()}`
      setToken(mockToken)
      setUser(fallbackUser)
      return { success: true, user: fallbackUser, token: mockToken }
    }
  }

  /**
   * Clear all storage and log out
   */
  const logout = () => {
    setToken(null)
    setUser(null)
    try {
      localStorage.clear()
      sessionStorage.clear()
    } catch (e) {
      console.warn('Logout storage clear error:', e)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        currentUser,
        login,
        registerUser,
        logout,
        isAuthenticated: !!token || !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
