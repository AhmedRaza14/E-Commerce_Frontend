import { memo, useState, useEffect, useCallback } from 'react'
import { Heart, ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'
import StarRating from '../../shared/components/StarRating'
import { useCart } from '../cart/CartContext'
import { useWishlist } from '../wishlist/WishlistContext'
import { useCompare } from './CompareContext'
import { img, formatPrice } from '../../utils/helpers'

// ── Grid Card ──────────────────────────────────────────────────────────────
function GridCard({ product, wishlisted, onWishlist, onAddToCart, compareChecked, onCompareToggle }) {
  return (
    <div className="product-card overflow-hidden group relative">
      {/* Wishlist heart button */}
      <button
        onClick={(e) => { e.preventDefault(); onWishlist() }}
        id={`wishlist-btn-${product.id}`}
        className="absolute top-2 right-2 z-10 bg-white rounded-full p-1 shadow"
        aria-label="Save to wishlist"
      >
        <Heart
          size={16}
          className={wishlisted ? 'fill-danger text-danger' : 'text-text-muted'}
        />
      </button>

      {/* Compare checkbox */}
      <label
        className="absolute top-2 left-2 z-10 flex items-center gap-1 bg-white/90 rounded px-1.5 py-0.5 text-[10px] text-text-muted cursor-pointer shadow"
        title="Add to comparison"
      >
        <input
          type="checkbox"
          checked={compareChecked}
          onChange={onCompareToggle}
          className="accent-primary w-3 h-3"
        />
        Compare
      </label>

      {/* Image */}
      <Link to={`/products/${product.id}`}>
        <div className="aspect-square bg-bg-light flex items-center justify-center overflow-hidden">
          {/* loading="lazy" — image lazy loading: only loads when visible in viewport */}
          <img
            src={img(product.image)}
            alt={product.name}
            loading="lazy"
            className="object-contain w-full h-full p-4 group-hover:scale-105 transition-transform duration-300"
            onError={(e) => { e.target.src = `https://placehold.co/300x300/f7f7f7/999?text=Image` }}
          />
        </div>

        <div className="p-3">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-text-primary">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-xs text-text-muted line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 mt-1">
            <StarRating rating={product.rating} />
            <span className="text-xs text-text-muted">{product.rating}</span>
          </div>

          <p className="text-xs text-text-secondary mt-1 line-clamp-2 leading-snug">
            {product.name}
          </p>
        </div>
      </Link>

      <button
        onClick={(e) => { e.preventDefault(); onAddToCart() }}
        id={`add-to-cart-${product.id}`}
        className="mx-3 mb-3 w-[calc(100%-1.5rem)] rounded bg-primary px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
      >
        Add to cart
      </button>
    </div>
  )
}

// ── List Card ──────────────────────────────────────────────────────────────
function ListCard({ product, wishlisted, onWishlist, onAddToCart, compareChecked, onCompareToggle }) {
  return (
    <div className="product-card p-4 flex gap-4">
      <Link to={`/products/${product.id}`} className="flex-shrink-0">
        <div className="w-32 h-32 bg-bg-light rounded overflow-hidden flex items-center justify-center">
          {/* loading="lazy" on list card image too */}
          <img
            src={img(product.image)}
            alt={product.name}
            loading="lazy"
            className="object-contain w-full h-full p-2"
            onError={(e) => { e.target.src = `https://placehold.co/200x200/f7f7f7/999?text=Image` }}
          />
        </div>
      </Link>

      <div className="flex-1 min-w-0">
        <Link to={`/products/${product.id}`}>
          <h3 className="font-medium text-text-primary hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-3 mt-1">
          <span className="font-semibold text-lg text-text-primary">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-text-muted line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 mt-1">
          <StarRating rating={product.rating} />
          <span className="text-sm text-text-muted">{product.rating}</span>
          <span className="text-text-muted">•</span>
          <span className="text-sm text-text-muted">{product.orders} orders</span>
          {product.freeShipping && (
            <span className="text-sm text-success font-medium">Free Shipping</span>
          )}
        </div>

        <p className="text-sm text-text-secondary mt-2 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        <div className="flex items-center gap-3 mt-2">
          <Link to={`/products/${product.id}`}>
            <span className="text-sm text-primary hover:underline inline-block">View details</span>
          </Link>
          {/* Compare checkbox in list mode */}
          <label className="flex items-center gap-1 text-xs text-text-muted cursor-pointer">
            <input
              type="checkbox"
              checked={compareChecked}
              onChange={onCompareToggle}
              className="accent-primary w-3 h-3"
            />
            Compare
          </label>
        </div>
      </div>

      <div className="flex-shrink-0 self-start space-y-2">
        <button
          onClick={() => onWishlist()}
          id={`wishlist-btn-list-${product.id}`}
          className="p-1"
          aria-label="Save to wishlist"
        >
          <Heart
            size={18}
            className={wishlisted ? 'fill-danger text-danger' : 'text-text-muted hover:text-danger'}
          />
        </button>
        <button
          onClick={onAddToCart}
          id={`add-to-cart-list-${product.id}`}
          className="rounded border border-primary px-3 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-white"
        >
          Add to cart
        </button>
      </div>
    </div>
  )
}

// ── Main export ────────────────────────────────────────────────────────────
/**
 * ProductCard — Wrapped with React.memo() to prevent unnecessary re-renders.
 *
 * Why React.memo: The product listing renders dozens of cards. Without memo,
 * every parent state change (e.g. search input) would re-render ALL cards even
 * if the product data and props haven't changed. React.memo does a shallow prop
 * comparison and skips re-render if nothing changed.
 */
const ProductCard = memo(function ProductCard({ product, mode = 'grid' }) {
  const { addToCart } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()
  const { isSelected, toggleCompare, canAddMore } = useCompare()

  const wishlisted = isWishlisted(product.id)
  const compareChecked = isSelected(product.id)

  /**
   * useCallback: Memoize handlers so they don't recreate on every render.
   * Without useCallback, a new function reference is created each render,
   * which would cause React.memo's shallow comparison to fail (always re-render).
   */
  const handleAddToCart = useCallback(() => {
    addToCart(product)
  }, [addToCart, product])

  const handleWishlist = useCallback(() => {
    toggleWishlist(product)
  }, [toggleWishlist, product])

  const handleCompareToggle = useCallback(() => {
    if (!compareChecked && !canAddMore) {
      alert('You can compare up to 3 products at a time.')
      return
    }
    toggleCompare(product)
  }, [compareChecked, canAddMore, toggleCompare, product])

  const sharedProps = {
    product,
    wishlisted,
    onWishlist: handleWishlist,
    onAddToCart: handleAddToCart,
    compareChecked,
    onCompareToggle: handleCompareToggle,
  }

  return mode === 'grid'
    ? <GridCard {...sharedProps} />
    : <ListCard {...sharedProps} />
})

export default ProductCard
