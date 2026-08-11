import { Link } from 'react-router-dom'
import { Heart, ShoppingCart, Trash2, ArrowLeft } from 'lucide-react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { useWishlist } from './WishlistContext'
import { useCart } from '../cart/CartContext'
import { img, formatPrice } from '../../utils/helpers'
import StarRating from '../../shared/components/StarRating'

/**
 * WishlistPage — Displays all saved/wishlisted products.
 *
 * Features:
 * - Shows full product cards with image, name, price, rating
 * - Remove from wishlist button (toggle off)
 * - Move to Cart button (one-click, removes from wishlist + adds to cart)
 * - Empty state when no items saved
 * - Data persists across page refreshes via useLocalStorage in WishlistContext
 */
export default function WishlistPage() {
  const { wishlistItems, removeFromWishlist, moveToCart } = useWishlist()
  const { addToCart } = useCart()
  const isEmpty = wishlistItems.length === 0

  return (
    <div className="min-h-screen bg-bg-light">
      <Navbar />

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-3 text-sm text-text-muted">
        <Link to="/" className="hover:text-primary">Home</Link>
        <span className="mx-1">›</span>
        <span className="text-text-primary">My Wishlist</span>
      </div>

      <main className="max-w-7xl mx-auto px-4 pb-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
              <Heart size={20} className="fill-danger text-danger" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-text-primary">My Wishlist</h1>
              <p className="text-sm text-text-muted">
                {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} saved
              </p>
            </div>
          </div>
          <Link
            to="/products"
            className="flex items-center gap-2 text-sm text-primary hover:underline"
          >
            <ArrowLeft size={14} />
            Continue Shopping
          </Link>
        </div>

        {isEmpty ? (
          /* Empty state */
          <div className="bg-white rounded-2xl border border-border-col p-16 text-center">
            <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-5">
              <Heart size={36} className="text-red-200" />
            </div>
            <h2 className="text-xl font-bold text-text-primary mb-2">Your wishlist is empty</h2>
            <p className="text-text-muted text-sm mb-6 max-w-sm mx-auto">
              Save items you love by clicking the ♡ heart icon on any product card.
              They'll appear here so you can find them easily later.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors"
            >
              <ShoppingCart size={16} />
              Browse Products
            </Link>
          </div>
        ) : (
          /* Wishlist grid */
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {wishlistItems.map((product) => (
              <WishlistCard
                key={product.id}
                product={product}
                onRemove={removeFromWishlist}
                onMoveToCart={moveToCart}
              />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

/**
 * WishlistCard — Individual product card on the wishlist page.
 * Shows image, name, price, rating, remove + move-to-cart buttons.
 */
function WishlistCard({ product, onRemove, onMoveToCart }) {
  return (
    <div className="bg-white rounded-xl border border-border-col overflow-hidden group hover:shadow-md transition-shadow duration-300">
      {/* Product image */}
      <Link to={`/products/${product.id}`} className="block">
        <div className="aspect-square bg-bg-light flex items-center justify-center overflow-hidden">
          <img
            src={img(product.image)}
            alt={product.name}
            loading="lazy"
            className="object-contain w-full h-full p-4 group-hover:scale-105 transition-transform duration-300"
            onError={(e) => { e.target.src = 'https://placehold.co/300x300/f7f7f7/999?text=Image' }}
          />
        </div>
      </Link>

      <div className="p-3">
        {/* Price */}
        <div className="flex items-center gap-2 mb-1">
          <span className="font-bold text-text-primary">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-xs text-text-muted line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center gap-1 mb-1">
            <StarRating rating={product.rating} />
            <span className="text-xs text-text-muted">{product.rating}</span>
          </div>
        )}

        {/* Name */}
        <Link to={`/products/${product.id}`}>
          <p className="text-xs text-text-secondary line-clamp-2 leading-snug hover:text-primary transition-colors">
            {product.name}
          </p>
        </Link>

        {/* Actions */}
        <div className="mt-3 flex flex-col gap-2">
          {/* Move to Cart — primary action */}
          <button
            onClick={() => onMoveToCart(product)}
            id={`wishlist-move-to-cart-${product.id}`}
            className="w-full bg-primary text-white text-xs py-2 rounded-lg font-medium hover:bg-primary-dark transition-colors flex items-center justify-center gap-1.5"
          >
            <ShoppingCart size={13} />
            Move to Cart
          </button>

          {/* Remove from wishlist */}
          <button
            onClick={() => onRemove(product.id)}
            id={`wishlist-remove-${product.id}`}
            className="w-full border border-border-col text-text-muted text-xs py-1.5 rounded-lg hover:border-danger hover:text-danger transition-colors flex items-center justify-center gap-1.5"
          >
            <Trash2 size={12} />
            Remove
          </button>
        </div>
      </div>
    </div>
  )
}
