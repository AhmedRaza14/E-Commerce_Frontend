import { lazy, Suspense } from 'react'
import { HashRouter as Router, Routes, Route } from 'react-router-dom'

import ErrorBoundary from './shared/components/ErrorBoundary'
import Spinner from './shared/components/Spinner'
import ProtectedRoute from './components/ProtectedRoute'

/**
 * React.lazy() — Code splitting / lazy loading for page-level components.
 *
 * Why: Instead of loading ALL page JavaScript upfront (increasing initial load time),
 * each page is bundled separately and only loaded when the user navigates to it.
 * This significantly reduces Time-to-Interactive for the first page load.
 *
 * Suspense provides the loading fallback UI shown while the lazy chunk downloads.
 */

// ── Eagerly loaded (critical path — always needed) ──
// These are small utility components, no need to lazy load them

// ── Lazily loaded pages (only downloaded when user navigates there) ──
const HomePage            = lazy(() => import('./pages/HomePage'))
const ProductListingPage  = lazy(() => import('./features/products/ProductListingPage'))
const ProductDetailPage   = lazy(() => import('./features/products/ProductDetailPage'))
const CartPage            = lazy(() => import('./pages/CartPage'))
const LoginPage           = lazy(() => import('./pages/LoginPage'))
const SignupPage          = lazy(() => import('./pages/SignupPage'))
const CheckoutPage        = lazy(() => import('./pages/CheckoutPage'))
const WishlistPage        = lazy(() => import('./features/wishlist/WishlistPage'))
const ComparePage         = lazy(() => import('./features/products/ComparePage'))

function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-bg-light">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
        <p className="text-xl text-text-secondary mb-6">Page Not Found</p>
        <a href="/" className="bg-primary text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors">
          Go Home
        </a>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Router>
      {/**
       * Suspense — wraps the entire Routes so any lazy-loaded page shows
       * the Spinner fallback while its JavaScript chunk is being downloaded.
       */}
      <Suspense fallback={<Spinner message="Loading page..." />}>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={
            <ErrorBoundary>
              <HomePage />
            </ErrorBoundary>
          } />

          <Route path="/products" element={
            /**
             * ErrorBoundary wraps ProductListingPage:
             * If any JavaScript error occurs in the product listing (or its
             * children), the user sees a friendly error screen instead of
             * a blank white page.
             */
            <ErrorBoundary>
              <ProductListingPage />
            </ErrorBoundary>
          } />

          <Route path="/products/:id" element={
            /**
             * ErrorBoundary wraps ProductDetailPage:
             * Catches errors like failed API calls that slip through error state,
             * or component-level rendering errors.
             */
            <ErrorBoundary>
              <ProductDetailPage />
            </ErrorBoundary>
          } />

          {/* Wishlist page (public — anyone can wishlist) */}
          <Route path="/wishlist" element={
            <ErrorBoundary>
              <WishlistPage />
            </ErrorBoundary>
          } />

          {/* Product comparison page */}
          <Route path="/compare" element={
            <ErrorBoundary>
              <ComparePage />
            </ErrorBoundary>
          } />

          <Route path="/login"  element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          {/* Protected Routes: Only authenticated users can access Cart and Checkout */}
          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                {/**
                 * ErrorBoundary wraps CartPage:
                 * The cart is critical — if it crashes, users shouldn't see a
                 * blank screen and lose their shopping progress context.
                 */}
                <ErrorBoundary>
                  <CartPage />
                </ErrorBoundary>
              </ProtectedRoute>
            }
          />

          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <CheckoutPage />
                </ErrorBoundary>
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Router>
  )
}