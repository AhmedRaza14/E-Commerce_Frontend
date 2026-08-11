import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import CartItem from '../features/cart/CartItem'
import CartSummary from '../features/cart/CartSummary'
import ServiceFeatures from '../components/ServiceFeatures'
import DiscountBanner from '../components/DiscountBanner'
import { useCart } from '../context/CartContext'
import { savedProducts as initialSavedProducts } from '../data/cartData'
import { img } from '../utils/helpers'
import { products } from '../data/products'

export default function CartPage() {
  // Cart state comes from Context (see src/context/CartContext.jsx), which
  // also persists everything to localStorage so the cart survives a refresh.
  const { cartItems, removeFromCart, updateQuantity, clearCart, addToCart } = useCart()
  const [saved, setSaved] = useState(initialSavedProducts)
  const isEmpty = cartItems.length === 0

  const handleRemove = (id) => removeFromCart(id)
  const handleQuantityChange = (id, qty) => updateQuantity(id, qty)
  const handleClearCart = () => clearCart()
  const handleSaveForLater = (item) => {
    setSaved((prev) => [...prev, item])
    removeFromCart(item.id)
  }
  const handleMoveToCart = (item) => {
    setSaved((prev) => prev.filter((product) => product.id !== item.id))
    // Look up the real product so stock is enforced correctly, since the
    // "saved for later" card only stores id/name/image/price.
    const fullProduct = products.find((p) => p.id === item.id) || item
    addToCart(fullProduct, 1)
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 py-8">
        <div className="mx-auto max-w-7xl px-4">
          <h1 className="mb-6 text-3xl font-bold">My Cart ({cartItems.length})</h1>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              {isEmpty ? (
                // Empty-cart state: clearly different from a populated cart —
                // an icon, a friendly message, and a direct link back to shop.
                <div className="flex flex-col items-center justify-center rounded-lg border border-dashed bg-white p-16 text-center text-gray-500">
                  <ShoppingCart size={48} className="mb-4 text-gray-300" />
                  <p className="mb-1 text-lg font-semibold text-gray-700">Your cart is empty</p>
                  <p className="mb-5 text-sm text-gray-500">
                    Looks like you haven't added anything yet. Let's fix that!
                  </p>
                  <Link
                    to="/products"
                    className="rounded bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700"
                  >
                    Browse products
                  </Link>
                </div>
              ) : (
                cartItems.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onRemove={handleRemove}
                    onQuantityChange={handleQuantityChange}
                    onSaveForLater={handleSaveForLater}
                  />
                ))
              )}

              {!isEmpty && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <Link to="/products" className="rounded bg-blue-600 px-5 py-2 text-white">
                    Back to shop
                  </Link>

                  <button
                    onClick={handleClearCart}
                    className="rounded border px-5 py-2 text-red-500"
                  >
                    Remove all
                  </button>
                </div>
              )}
            </div>

            {/* Order summary is only meaningful once there's something to
                summarize, so it's hidden entirely on an empty cart. */}
            {!isEmpty && <CartSummary items={cartItems} />}
          </div>

          <ServiceFeatures />

          <div className="mt-8 rounded-lg border bg-white p-6">
            <h2 className="mb-4 text-lg font-semibold">Saved for later</h2>
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
              {saved.map((product) => (
                <div key={product.id} className="rounded-lg border p-4 transition hover:shadow-lg">
                  <Link to={`/products/${product.id}`}>
                    <img
                      src={img(product.image)}
                      alt={product.name}
                      className="h-44 w-full object-contain"
                      onError={(e) => { e.target.src = 'https://placehold.co/200x200/f7f7f7/999?text=Image' }}
                    />
                    <h3 className="mt-4 font-bold">${product.price.toFixed(2)}</h3>
                    <p className="mt-2 text-sm text-gray-600 hover:text-blue-600">{product.name}</p>
                  </Link>

                  <button
                    onClick={() => handleMoveToCart(product)}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-blue-100 px-3 py-1.5 text-sm text-blue-600"
                  >
                    Move to cart
                  </button>
                </div>
              ))}
            </div>
          </div>

          <DiscountBanner />
        </div>
      </div>

      <Footer />
    </>
  )
}