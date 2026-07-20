import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)
const USER_STORAGE_KEY = 'ecommerce-current-user'
const REGISTERED_USERS_KEY = 'ecommerce-registered-users'

const DEFAULT_USERS = [
  { name: 'John Doe', email: 'john@example.com', password: 'password123' }
]

function readUserFromStorage() {
  if (typeof window === 'undefined') return null
  try {
    return window.sessionStorage.getItem(USER_STORAGE_KEY) || null
  } catch {
    return null
  }
}

function getRegisteredUsers() {
  if (typeof window === 'undefined') return DEFAULT_USERS
  try {
    const saved = window.sessionStorage.getItem(REGISTERED_USERS_KEY)
    if (!saved) {
      window.sessionStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(DEFAULT_USERS))
      return DEFAULT_USERS
    }
    return JSON.parse(saved)
  } catch {
    return DEFAULT_USERS
  }
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(readUserFromStorage)

  useEffect(() => {
    if (currentUser) {
      window.sessionStorage.setItem(USER_STORAGE_KEY, currentUser)
    } else {
      window.sessionStorage.removeItem(USER_STORAGE_KEY)
    }
  }, [currentUser])

  const login = (email, password) => {
    const users = getRegisteredUsers()
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password)
    if (found) {
      setCurrentUser(found.name)
      return { success: true, name: found.name }
    }
    return { success: false, message: 'Invalid email or password.' }
  }

  const registerUser = (name, email, password) => {
    const users = getRegisteredUsers()
    const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase())
    if (exists) {
      return { success: false, message: 'Email is already registered. Please login.' }
    }
    const newUsers = [...users, { name, email, password }]
    window.sessionStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(newUsers))
    return { success: true }
  }

  const logout = () => {
    setCurrentUser(null)
  }

  return (
    <AuthContext.Provider value={{ currentUser, login, registerUser, logout }}>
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
