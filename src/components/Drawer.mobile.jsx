import { Home, LayoutGrid, Heart, ShoppingBag, Globe, Phone, Info, X } from 'lucide-react'
import { Link } from 'react-router-dom'

const menuGroups = [
  [
    { label: 'Home', icon: Home, to: '/' },
    { label: 'Categories', icon: LayoutGrid, to: '/products' },
    { label: 'Favorites', icon: Heart, to: '/products' },
    { label: 'My Orders', icon: ShoppingBag, to: '/cart' },
  ],
  [
    { label: 'English | USD', icon: Globe, to: '/products' },
    { label: 'Contact Us', icon: Phone, to: '/products' },
    { label: 'About', icon: Info, to: '/products' },
  ],
]

export default function DrawerMobile({ isOpen = false, onClose }) {
  return (
    <div className={`fixed inset-0 z-50 transition-all duration-300 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />

      <aside className={`absolute left-0 top-0 h-full w-80 max-w-[85vw] bg-white shadow-xl transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between border-b border-border-col px-4 py-4">
          <div>
            <p className="text-lg font-semibold text-text-primary">Menu</p>
            <p className="text-sm text-text-muted">Browse our store</p>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg p-2 hover:bg-bg-light">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4 p-4">
          {menuGroups.map((group, groupIndex) => (
            <div key={groupIndex} className="rounded-lg border border-border-col bg-bg-light p-2">
              {group.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={onClose}
                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-text-secondary hover:bg-white"
                  >
                    <Icon size={18} className="text-primary" />
                    <span>{item.label}</span>
                  </Link>
                )
              })}
            </div>
          ))}
        </div>
      </aside>
    </div>
  )
}
