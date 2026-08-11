import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import DrawerMobile from './Drawer.mobile'
import { Menu, Search, ShoppingCart, Heart } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../features/wishlist/WishlistContext'

export default function MobileNavbar({ cartCount: cartCountProp = 0 }) {
  const { cartCount: cartCountFromContext } = useCart()
  const { wishlistCount } = useWishlist()
  const cartCount = cartCountProp ?? cartCountFromContext
  const [search, setSearch] = useState('')
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [hasViewedCart, setHasViewedCart] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const isCartPage = location.pathname === '/cart'
  const showCartBadge = cartCount > 0 && !isCartPage
  const showCartToast = cartCount > 0 && !hasViewedCart && !isCartPage

  useEffect(() => {
    // Track when user views the cart page
    const handleCartView = () => setHasViewedCart(true)
    window.addEventListener('cart-notification-viewed', handleCartView)
    return () => window.removeEventListener('cart-notification-viewed', handleCartView)
  }, [])

  // Show notification when cart has items and user hasn't viewed it yet
  useEffect(() => {
    if (isCartPage) {
      setHasViewedCart(true)
      return
    }

    if (showCartToast) {
      const timer = setTimeout(() => {
        window.dispatchEvent(new CustomEvent('cart-notification-viewed'))
        setHasViewedCart(true)
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [isCartPage, showCartToast])

  const handleSearch = (e) => {
    e.preventDefault()
    const term = search.trim()
    if (term) {
      navigate(`/products?q=${encodeURIComponent(term)}`)
      setSearch('')
    }
  }

  return (
    <div className="border-b border-border-col bg-white md:hidden">
      <div className="flex items-center justify-between px-4 py-3">
        <button
          type="button"
          onClick={() => setIsDrawerOpen(true)}
          className="rounded-lg p-2 text-text-primary hover:bg-bg-light"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>

        <Link to="/" className="text-lg font-semibold text-text-primary">
          Brand
        </Link>

        {/* Wishlist icon with badge */}
        <Link
          to="/wishlist"
          className="relative rounded-lg p-2 text-text-primary hover:bg-bg-light"
          aria-label="Wishlist"
        >
          <Heart size={20} className={wishlistCount > 0 ? 'fill-danger text-danger' : ''} />
          {wishlistCount > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-[10px] font-semibold text-white">
              {wishlistCount}
            </span>
          )}
        </Link>

        <Link
          to="/cart"
          onClick={() => setHasViewedCart(false)}
          className="relative rounded-lg p-2 text-text-primary hover:bg-bg-light"
        >
          <ShoppingCart size={20} />
          {/* Week 03 requirement: total cart item count shown as a badge */}
          {showCartBadge && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-white">
              {cartCount}
            </span>
          )}
        </Link>
      </div>

      {/* Toast notification for successful cart additions */}
      {/* {showCartToast && (
        <div className="fixed bottom-20 right-10 z-50 bg-success text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 animate-pulse text-sm">
          <CheckCircle size={16} />
          <span>Item added to cart!</span>
        </div>
      )} */}

      <form onSubmit={handleSearch} className="px-4 pb-3">
        <label className="flex items-center gap-2 rounded-lg border border-border-col bg-bg-light px-3 py-2">
          <Search size={16} className="text-text-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products"
            className="w-full bg-transparent text-sm text-text-primary outline-none"
          />
        </label>
      </form>

      <div className="flex gap-2 overflow-x-auto px-4 pb-3">
        {['AllCategory', 'Tech', 'Clothes', 'Interior'].map((item) => (
          <Link
            key={item}
            to="/products"
            className="rounded-full bg-bg-light px-3 py-1.5 text-sm text-text-secondary"
          >
            {item}
          </Link>
        ))}
      </div>

      <DrawerMobile isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </div>
  )
}