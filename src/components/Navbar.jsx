import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, MessageSquare, Heart, Search, ShoppingBag, ShoppingCart, User, CheckCircle, LogOut, LogIn } from 'lucide-react'
import MobileNavbar from './MobileNavbar'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useWishlist } from '../features/wishlist/WishlistContext'

export default function Navbar({ cartCount: cartCountProp }) {
  const { cartCount: cartCountFromContext } = useCart()
  const { wishlistCount } = useWishlist()
  const { currentUser, logout } = useAuth()
  const cartCount = cartCountProp ?? cartCountFromContext
  const [search, setSearch] = useState('')
  const [hasViewedCart, setHasViewedCart] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const isCartPage = location.pathname === '/cart'
  const showCartBadge = cartCount > 0 && !isCartPage
  const showCartToast = cartCount > 0 && !hasViewedCart && !isCartPage

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  // Track when user views the cart page to dismiss notifications
  useEffect(() => {
    const handleCartView = () => setHasViewedCart(true)

    window.addEventListener('cart-notification-viewed', handleCartView)

    return () => window.removeEventListener('cart-notification-viewed', handleCartView)
  }, [])

  useEffect(() => {
    if (isCartPage) {
      setHasViewedCart(true)
      return
    }

    if (showCartToast) {
      const timer = window.setTimeout(() => {
        setHasViewedCart(true)
      }, 3000)

      return () => window.clearTimeout(timer)
    }
  }, [isCartPage, showCartToast])

  const handleSearch = (e) => {
    e.preventDefault()
    if (search.trim()) {
      navigate(`/products?q=${encodeURIComponent(search.trim())}`)
      setSearch('')
    }
  }

  const handleCartClick = () => {
    setHasViewedCart(false)
  }

  return (
    <>
      <header className="hidden bg-white shadow-sm border-b border-border-col md:block">
        <div className="mx-auto flex max-w-[1180px] flex-row items-center gap-4 px-4 py-4 md:items-center md:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="rounded-lg bg-primary p-2 text-white">
              <ShoppingBag size={20} />
            </span>
            <span className="text-xl font-semibold text-text-primary">Brand</span>
          </Link>

          <form onSubmit={handleSearch} className="flex flex-1 items-center overflow-hidden rounded-lg border border-border-col bg-white shadow-sm">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search"
              className="flex-1 border-0 px-4 py-2.5 text-sm text-text-primary outline-none"
            />
            <select className="hidden border-l border-border-col bg-white px-3 py-2.5 text-sm text-text-secondary outline-none sm:block">
              <option>All category</option>
              <option>Tech</option>
              <option>Clothes</option>
              <option>Interior</option>
            </select>
            <button
              type="submit"
              className="flex items-center gap-2 bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-dark"
            >
              <Search size={16} />
              <span>Search</span>
            </button>
          </form>

          <div className="hidden items-center gap-5 lg:flex shrink-0">
            {currentUser && (
              <div className="flex items-center gap-1.5 text-sm text-text-primary border-r border-border-col pr-4">
                <User size={18} className="text-primary" />
                <span className="font-semibold max-w-[120px] truncate">{currentUser}</span>
              </div>
            )}
            <NavIcon icon={<MessageSquare size={20} />} label="Message" />
            {/* Wishlist icon with badge count — links to /wishlist page */}
            <NavIcon
              icon={<Heart size={20} />}
              label="Wishlist"
              to="/wishlist"
              badge={wishlistCount}
            />
            <NavIcon icon={<ShoppingCart size={20} />} label="My cart" to="/cart" badge={showCartBadge ? cartCount : 0} />
            {currentUser ? (
              <button
                onClick={handleLogout}
                className="relative flex flex-col items-center gap-1 text-xs text-text-muted hover:text-danger transition-colors cursor-pointer"
              >
                <LogOut size={20} className="text-text-muted" />
                <span>Logout</span>
              </button>
            ) : (
              <NavIcon icon={<LogIn size={20} />} label="Login" to="/login" />
            )}
          </div>
        </div>

        <div className="mx-auto flex max-w-[1180px] flex-col justify-between gap-2 border-t border-border-col px-4 py-3 text-sm md:flex-row md:items-center md:px-6 lg:px-8">
          <div className="flex items-center gap-5 overflow-x-auto">
            <button className="flex items-center gap-2 whitespace-nowrap font-medium text-text-primary">
              <Menu size={16} /> All category
            </button>
            <Link to="/products" className="whitespace-nowrap text-text-secondary hover:text-primary">Hot offers</Link>
            <Link to="/products" className="whitespace-nowrap text-text-secondary hover:text-primary">Gift boxes</Link>
            <Link to="/products" className="whitespace-nowrap text-text-secondary hover:text-primary">Projects</Link>
            <Link to="/products" className="whitespace-nowrap text-text-secondary hover:text-primary">Menu item</Link>
            <span className="flex items-center gap-1 whitespace-nowrap text-text-secondary">
              Help <ChevronDown size={14} />
            </span>
          </div>
          <div className="flex items-center gap-4 whitespace-nowrap text-text-secondary">
            <span className="flex items-center gap-1">English, USD <ChevronDown size={14} /></span>
            <span className="flex items-center gap-1">Ship to 🇩🇪 <ChevronDown size={14} /></span>
          </div>
        </div>
      </header>

      <MobileNavbar cartCount={cartCount} onCartView={() => setHasViewedCart(false)} />

      {/* Toast notification for successful cart additions */}
      {/* {showCartToast && (
        <div className="fixed bottom-5 right-5 z-50 bg-success text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-pulse">
          <CheckCircle size={20} />
          <span className="font-medium">Item added to cart!</span>
        </div>
      )} */}
    </>
  )
}

function NavIcon({ icon, label, to = '#', badge = 0 }) {
  return (
    <Link to={to} className="relative flex flex-col items-center gap-1 text-xs text-text-muted hover:text-primary">
      {badge > 0 && (
        <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-success px-1 text-[10px] font-semibold text-white">
          {badge}
        </span>
      )}
      {icon}
      <span>{label}</span>
    </Link>
  )
}
