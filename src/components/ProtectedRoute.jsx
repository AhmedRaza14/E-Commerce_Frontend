import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    // Redirect to login page and store attempted location in state
    return <Navigate to="/login" state={{ from: location, message: 'Please log in or register to access your cart and checkout.' }} replace />
  }

  return children
}
