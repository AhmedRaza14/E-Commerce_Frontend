import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import DrawerMobile from './Drawer.mobile'
import { Menu, Search, ShoppingCart } from 'lucide-react'

export default function MobileNavbar({ cartCount = 0 }) {
  const [search, setSearch] = useState('')
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const navigate = useNavigate()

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

        <Link to="/cart" className="relative rounded-lg p-2 text-text-primary hover:bg-bg-light">
          <ShoppingCart size={20} />
          {/* Week 03 requirement: total cart item count shown as a badge */}
          {cartCount > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-white">
              {cartCount}
            </span>
          )}
        </Link>
      </div>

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