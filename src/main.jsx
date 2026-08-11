import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './features/cart/CartContext'
import { WishlistProvider } from './features/wishlist/WishlistContext'
import { CompareProvider } from './features/products/CompareContext'

/**
 * Provider tree order matters:
 * - AuthProvider must be outermost (CartProvider depends on it via useAuth)
 * - CartProvider must come before WishlistProvider (WishlistContext uses addToCart)
 * - WishlistProvider wraps CompareProvider and App
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <CompareProvider>
            <App />
          </CompareProvider>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  </React.StrictMode>
)
