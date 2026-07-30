import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

const DEFAULT_USERS = [
  { name: 'John Doe', email: 'john@example.com', password: 'password123' }
]

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [registeredUsers, setRegisteredUsers] = useState(DEFAULT_USERS)

  const login = (email, password) => {
    const found = registeredUsers.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password)
    if (found) {
      setCurrentUser(found.name)
      return { success: true, name: found.name }
    }
    return { success: false, message: 'Invalid email or password.' }
  }

  const registerUser = (name, email, password) => {
    const exists = registeredUsers.find(u => u.email.toLowerCase() === email.toLowerCase())
    if (exists) {
      return { success: false, message: 'Email is already registered. Please login.' }
    }
    setRegisteredUsers(prev => [...prev, { name, email, password }])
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
