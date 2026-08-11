import { useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, BarChart2, Trophy, TrendingDown, Star, Package, X } from 'lucide-react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { useCompare } from './CompareContext'
import { img, formatPrice } from '../../utils/helpers'

/**
 * ComparePage — Side-by-side product comparison table.
 *
 * FIX: Removed useEffect cleanup for clearComparison because React StrictMode
 * (used in development) runs effects TWICE (mount → cleanup → mount). This was
 * immediately clearing the comparison on first render, making the page always
 * show "No products selected."
 *
 * Instead, we clear on explicit "Back to Products" or "Clear" button clicks.
 *
 * Features:
 * - Visual winner highlight: best price (green ✓), best rating (gold ★)
 * - Loser gets a subtle red background for quick visual diff
 * - Comparison badge shows difference vs best product
 */
export default function ComparePage() {
  const { selectedProducts, clearComparison } = useCompare()
  const navigate = useNavigate()
  const isEmpty = selectedProducts.length === 0

  const handleBackToProducts = useCallback(() => {
    // Clear comparison when user intentionally leaves compare page
    clearComparison()
    navigate('/products')
  }, [clearComparison, navigate])

  const handleClearAll = useCallback(() => {
    clearComparison()
  }, [clearComparison])

  // ── Compute winners for each metric ──────────────────────────────────────

  /** ID of the product with the LOWEST price (best deal) */
  const bestPriceId = selectedProducts.length > 0
    ? selectedProducts.reduce((best, p) => p.price < best.price ? p : best).id
    : null

  /** ID of the product with the HIGHEST rating */
  const bestRatingId = selectedProducts.length > 0
    ? selectedProducts.reduce((best, p) => (p.rating || 0) > (best.rating || 0) ? p : best).id
    : null

  /** ID of the product with the HIGHEST stock */
  const bestStockId = selectedProducts.length > 0
    ? selectedProducts.reduce((best, p) => (p.stock || 0) > (best.stock || 0) ? p : best).id
    : null

  return (
    <div className="min-h-screen bg-bg-light">
      <Navbar />

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-3 text-sm text-text-muted">
        <Link to="/" className="hover:text-primary">Home</Link>
        <span className="mx-1">›</span>
        <Link to="/products" className="hover:text-primary">Products</Link>
        <span className="mx-1">›</span>
        <span className="text-text-primary">Compare</span>
      </div>

      <main className="max-w-7xl mx-auto px-4 pb-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <BarChart2 size={20} className="text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-text-primary">Compare Products</h1>
              <p className="text-sm text-text-muted">
                {selectedProducts.length} product{selectedProducts.length !== 1 ? 's' : ''} selected
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {!isEmpty && (
              <button
                onClick={handleClearAll}
                className="text-sm text-danger border border-danger/30 px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors flex items-center gap-1"
              >
                <X size={14} /> Clear All
              </button>
            )}
            <button
              onClick={handleBackToProducts}
              className="flex items-center gap-2 text-sm text-primary hover:underline"
            >
              <ArrowLeft size={14} />
              Back to Products
            </button>
          </div>
        </div>

        {/* Legend */}
        {!isEmpty && (
          <div className="flex flex-wrap items-center gap-4 mb-4 text-xs text-text-muted bg-white rounded-xl border border-border-col px-4 py-3">
            <span className="font-medium text-text-primary">Legend:</span>
            <span className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded bg-green-100 border border-green-300 inline-block" />
              Best value / winner
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded bg-red-50 border border-red-200 inline-block" />
              Not the best
            </span>
            <span className="flex items-center gap-1.5 ml-auto">
              <Trophy size={14} className="text-yellow-500" /> = Best overall in that category
            </span>
          </div>
        )}

        {isEmpty ? (
          /* Empty state */
          <div className="bg-white rounded-2xl border border-border-col p-16 text-center">
            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-5">
              <BarChart2 size={36} className="text-blue-200" />
            </div>
            <h2 className="text-xl font-bold text-text-primary mb-2">No products selected</h2>
            <p className="text-text-muted text-sm mb-6 max-w-sm mx-auto">
              Go back to the products page and check the <strong>"Compare"</strong> checkbox
              on up to 3 product cards to see them side by side.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-border-col overflow-x-auto shadow-sm">
            <table className="w-full min-w-[500px]">
              {/* ── Column headers ── */}
              <thead>
                <tr className="border-b border-border-col bg-gray-50">
                  <th className="w-40 text-left px-5 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">
                    Feature
                  </th>
                  {selectedProducts.map((product) => (
                    <th key={product.id} className="px-5 py-4 text-center border-l border-border-col">
                      <div className="flex flex-col items-center gap-2">
                        {/* Product image */}
                        <div className="w-16 h-16 bg-bg-light rounded-xl overflow-hidden flex items-center justify-center border border-border-col">
                          <img
                            src={img(product.image)}
                            alt={product.name}
                            loading="lazy"
                            className="object-contain w-full h-full p-1.5"
                            onError={(e) => { e.target.src = 'https://placehold.co/64x64/f7f7f7/999?text=Img' }}
                          />
                        </div>
                        {/* Product name */}
                        <Link
                          to={`/products/${product.id}`}
                          className="text-xs font-semibold text-text-primary hover:text-primary transition-colors line-clamp-2 max-w-[120px]"
                        >
                          {product.name}
                        </Link>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {/* ── PRICE ROW ── */}
                <CompareRow
                  label="Price"
                  icon={<TrendingDown size={14} className="text-green-600" />}
                  products={selectedProducts}
                  bestId={bestPriceId}
                  render={(product) => (
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-xl font-bold text-text-primary">
                        {formatPrice(product.price)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-xs text-text-muted line-through">
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                      {product.id === bestPriceId && (
                        <WinnerBadge label="Best Price" />
                      )}
                      {product.id !== bestPriceId && selectedProducts.length > 1 && (
                        <PriceDiff
                          diff={product.price - Math.min(...selectedProducts.map(p => p.price))}
                        />
                      )}
                    </div>
                  )}
                />

                {/* ── RATING ROW ── */}
                <CompareRow
                  label="Rating"
                  icon={<Star size={14} className="text-yellow-500" />}
                  products={selectedProducts}
                  bestId={bestRatingId}
                  render={(product) => (
                    <div className="flex flex-col items-center gap-1">
                      <div className="flex items-center gap-1">
                        <span className="text-2xl font-bold text-text-primary">
                          {product.rating || '—'}
                        </span>
                        <span className="text-xs text-text-muted">/10</span>
                      </div>
                      {/* Visual star bar */}
                      <RatingBar rating={product.rating || 0} />
                      {product.id === bestRatingId && (
                        <WinnerBadge label="Top Rated" icon="★" />
                      )}
                    </div>
                  )}
                />

                {/* ── CATEGORY ROW ── */}
                <CompareRow
                  label="Category"
                  products={selectedProducts}
                  bestId={null}
                  render={(product) => (
                    <span className="inline-block bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full">
                      {product.category || '—'}
                    </span>
                  )}
                />

                {/* ── STOCK ROW ── */}
                <CompareRow
                  label="Stock"
                  icon={<Package size={14} className="text-blue-500" />}
                  products={selectedProducts}
                  bestId={bestStockId}
                  render={(product) => (
                    <div className="flex flex-col items-center gap-1">
                      <span className={`text-lg font-bold ${
                        !product.stock || product.stock === 0
                          ? 'text-danger'
                          : product.stock < 10
                          ? 'text-yellow-600'
                          : 'text-success'
                      }`}>
                        {product.stock !== undefined ? product.stock : '—'}
                      </span>
                      <span className="text-xs text-text-muted">
                        {product.stock > 0 ? 'in stock' : 'out of stock'}
                      </span>
                      {product.id === bestStockId && product.stock > 0 && (
                        <WinnerBadge label="Best Stock" />
                      )}
                    </div>
                  )}
                />

                {/* ── DESCRIPTION ROW ── */}
                <CompareRow
                  label="Description"
                  products={selectedProducts}
                  bestId={null}
                  render={(product) => (
                    <p className="text-xs text-text-secondary text-left leading-relaxed line-clamp-4 max-w-[180px] mx-auto">
                      {product.description || '—'}
                    </p>
                  )}
                />

                {/* ── ACTION ROW ── */}
                <tr className="border-t-2 border-border-col bg-gray-50/50">
                  <td className="px-5 py-4 text-xs font-bold text-text-muted uppercase">Actions</td>
                  {selectedProducts.map((product) => (
                    <td key={product.id} className="px-5 py-4 text-center border-l border-border-col">
                      <Link
                        to={`/products/${product.id}`}
                        className="inline-block w-full bg-primary text-white text-xs py-2.5 rounded-lg font-medium hover:bg-primary-dark transition-colors"
                      >
                        View Details
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

// ── Helper sub-components ─────────────────────────────────────────────────

/**
 * CompareRow — A single row in the comparison table.
 * Highlights the winner column in green and losers in light red.
 */
function CompareRow({ label, icon, products, bestId, render }) {
  return (
    <tr className="border-b border-border-col last:border-0">
      {/* Feature label cell */}
      <td className="px-5 py-4 bg-gray-50/60">
        <div className="flex items-center gap-1.5">
          {icon}
          <span className="text-sm font-semibold text-text-secondary">{label}</span>
        </div>
      </td>

      {/* Product value cells */}
      {products.map((product) => {
        const isWinner = bestId && product.id === bestId
        const isLoser  = bestId && product.id !== bestId && products.length > 1

        return (
          <td
            key={product.id}
            className={`px-5 py-4 text-center border-l border-border-col transition-colors ${
              isWinner
                ? 'bg-green-50 border-green-100'
                : isLoser
                ? 'bg-red-50/40'
                : ''
            }`}
          >
            {render(product)}
          </td>
        )
      })}
    </tr>
  )
}

/** Green badge for the winning product in a category */
function WinnerBadge({ label, icon = '✓' }) {
  return (
    <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
      <Trophy size={9} />
      {label}
    </span>
  )
}

/** Shows how much MORE expensive a product is vs the best price */
function PriceDiff({ diff }) {
  if (diff <= 0) return null
  return (
    <span className="text-[10px] text-red-500 font-medium">
      +{formatPrice(diff)} more
    </span>
  )
}

/** Visual 5-star bar for rating */
function RatingBar({ rating, maxRating = 10 }) {
  const pct = Math.round((rating / maxRating) * 100)
  return (
    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
      <div
        className={`h-full rounded-full transition-all ${
          pct >= 80 ? 'bg-green-500' : pct >= 60 ? 'bg-yellow-400' : 'bg-red-400'
        }`}
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}
