import { useState, useMemo, useCallback } from 'react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import { LayoutGrid, List, SlidersHorizontal, ChevronLeft, ChevronRight, X, Search, Loader2, AlertTriangle, RefreshCw, BarChart2 } from 'lucide-react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import FilterSidebar from '../../components/FilterSidebar'
import ProductCard from './ProductCard'
import { sidebarCategories } from '../../data/products'
import { API_URL } from '../../config/api'
import { useFetch } from '../../shared/hooks/useFetch'
import { useDebounce } from '../../shared/hooks/useDebounce'
import { useCompare } from './CompareContext'

// ── Active filter chip ─────────────────────────────────────────────────────
function FilterChip({ label, onRemove }) {
  return (
    <span className="inline-flex items-center gap-1 border border-border-col rounded px-2 py-0.5 text-sm text-text-secondary bg-white">
      {label}
      <button onClick={onRemove} className="text-text-muted hover:text-danger ml-0.5">
        <X size={12} />
      </button>
    </span>
  )
}

// ── Pagination ─────────────────────────────────────────────────────────────
function Pagination({ currentPage, totalPages, onChange }) {
  return (
    <div className="flex items-center justify-end gap-1 mt-6">
      <span className="text-sm text-text-muted mr-2">
        Show
        <select className="border border-border-col rounded px-2 py-1 text-sm ml-1 mr-1 bg-white">
          <option>10</option>
          <option>20</option>
          <option>50</option>
        </select>
      </span>
      <button
        onClick={() => onChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="p-1 border border-border-col rounded hover:bg-bg-light disabled:opacity-40"
      >
        <ChevronLeft size={14} />
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={`w-8 h-8 rounded border text-sm font-medium transition-colors ${
            p === currentPage
              ? 'bg-primary text-white border-primary'
              : 'border-border-col text-text-secondary hover:bg-bg-light'
          }`}
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => onChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="p-1 border border-border-col rounded hover:bg-bg-light disabled:opacity-40"
      >
        <ChevronRight size={14} />
      </button>
    </div>
  )
}

// ── Floating Compare Bar ───────────────────────────────────────────────────
function CompareBar({ count, onGoCompare }) {
  if (count < 2) return null
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-primary text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-4 animate-bounce-in">
      <BarChart2 size={18} />
      <span className="text-sm font-medium">{count} products selected for comparison</span>
      <button
        onClick={onGoCompare}
        className="bg-white text-primary text-xs font-semibold px-4 py-1.5 rounded-full hover:bg-gray-100 transition-colors"
      >
        Compare Now
      </button>
    </div>
  )
}

// ── Product Listing Page ───────────────────────────────────────────────────
export default function ProductListingPage() {
  const [searchParams] = useSearchParams()
  const initialQuery = searchParams.get('q') || ''
  const { compareCount } = useCompare()
  const navigate = useNavigate()

  // Raw search input — debounced below before use in filter
  const [searchTerm, setSearchTerm] = useState(initialQuery)

  /**
   * useDebounce: Only recalculate filtered list after user stops typing for 400ms.
   * Without this, the filter runs on every single keystroke.
   */
  const debouncedSearch = useDebounce(searchTerm, 400)

  const [categoryFilter, setCategoryFilter] = useState('All')
  const [viewMode, setViewMode]           = useState('grid')
  const [sortBy, setSortBy]               = useState('featured')
  const [verifiedOnly, setVerifiedOnly]   = useState(false)
  const [currentPage, setCurrentPage]     = useState(1)
  const [showMobileFilter, setShowMobileFilter] = useState(false)

  const [filters, setFilters] = useState({
    brands: [],
    features: [],
    categories: [],
    ratings: [],
    condition: 'Any',
    price: { min: 0, max: 999999 },
  })

  const ITEMS_PER_PAGE = 9

  /**
   * useFetch: Replaces manual fetch + loading + error state boilerplate.
   * Provides data, loading, error, and a refetch() function for retries.
   */
  const { data: productsList, loading, error, refetch } = useFetch(`${API_URL}/products`)
  const products = productsList || []

  /**
   * useMemo: Memoize the filtered/searched product list.
   * Only recalculates when debouncedSearch, products, categoryFilter, filters,
   * or sortBy actually change. Prevents wasted computation on unrelated re-renders.
   */
  const filtered = useMemo(() => {
    let list = [...products]

    // Use debouncedSearch (not raw searchTerm) to avoid filtering on every keystroke
    if (debouncedSearch.trim()) {
      const q = debouncedSearch.trim().toLowerCase()
      list = list.filter((p) => p.name.toLowerCase().includes(q))
    }
    if (categoryFilter !== 'All') {
      list = list.filter((p) => p.category === categoryFilter)
    }
    if (filters.brands.length)
      list = list.filter((p) => p.brand && filters.brands.includes(p.brand))
    if (filters.categories.length)
      list = list.filter((p) => filters.categories.includes(p.category))

    list = list.filter(
      (p) => p.price >= filters.price.min && p.price <= filters.price.max
    )

    switch (sortBy) {
      case 'price-asc':  list.sort((a, b) => a.price - b.price);  break
      case 'price-desc': list.sort((a, b) => b.price - a.price);  break
      case 'rating':     list.sort((a, b) => (b.rating || 0) - (a.rating || 0)); break
      default: break
    }

    return list
  }, [products, debouncedSearch, categoryFilter, filters, sortBy])

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE))
  const paginated  = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)

  // Active filter chips
  const activeChips = [
    ...filters.brands.map((b)    => ({ label: b,    key: 'brands',     val: b })),
    ...filters.features.map((f)  => ({ label: f,    key: 'features',   val: f })),
    ...filters.categories.map((c)=> ({ label: c,    key: 'categories', val: c })),
  ]

  /**
   * useCallback: Memoize these handlers so they don't recreate on every render,
   * which would cause child components wrapped in React.memo to re-render unnecessarily.
   */
  const removeChip = useCallback(({ key, val }) => {
    setFilters((prev) => ({ ...prev, [key]: prev[key].filter((v) => v !== val) }))
  }, [])

  const clearAll = useCallback(() => {
    setFilters({ brands: [], features: [], categories: [], ratings: [], condition: 'Any', price: { min: 0, max: 999999 } })
    setSearchTerm('')
    setCategoryFilter('All')
  }, [])

  const handleGoCompare = useCallback(() => {
    // Use React Router navigate — not window.location.hash
    // (HashRouter already manages the # prefix internally)
    navigate('/compare')
  }, [navigate])

  return (
    <div className="min-h-screen bg-bg-light">
      <Navbar />

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-3 text-sm text-text-muted">
        <Link to="/" className="hover:text-primary">Home</Link>
        <span className="mx-1">›</span>
        <span className="text-text-primary">Mobile accessory</span>
      </div>

      <main className="max-w-7xl mx-auto px-4 pb-10">
        <div className="flex gap-5">
          {/* ── Sidebar (desktop) ── */}
          <div className="hidden md:block w-60 flex-shrink-0">
            <FilterSidebar filters={filters} onChange={setFilters} />
          </div>

          {/* ── Mobile filter drawer ── */}
          {showMobileFilter && (
            <div className="fixed inset-0 z-50 flex md:hidden">
              <div className="bg-black/40 flex-1" onClick={() => setShowMobileFilter(false)} />
              <div className="w-72 bg-white overflow-y-auto p-4">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-semibold">Filters</span>
                  <button onClick={() => setShowMobileFilter(false)}><X size={18} /></button>
                </div>
                <FilterSidebar filters={filters} onChange={setFilters} />
              </div>
            </div>
          )}

          {/* ── Main content ── */}
          <div className="flex-1 min-w-0">
            {/* Search bar + Category dropdown */}
            <div className="bg-white rounded border border-border-col p-3 flex flex-col sm:flex-row gap-3 mb-4">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1) }}
                  placeholder="Search products by name..."
                  className="w-full border border-border-col rounded pl-9 pr-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/40"
                />
                {/* Visual indicator that search is debounced */}
                {searchTerm !== debouncedSearch && (
                  <span className="absolute right-3 top-1/2 -translate-y-1/2">
                    <Loader2 size={14} className="animate-spin text-text-muted" />
                  </span>
                )}
              </div>
              <select
                value={categoryFilter}
                onChange={(e) => { setCategoryFilter(e.target.value); setCurrentPage(1) }}
                className="border border-border-col rounded px-3 py-2 text-sm bg-white outline-none sm:w-56"
              >
                <option value="All">All categories</option>
                {sidebarCategories.map((cat) => (
                  <option key={cat.name} value={cat.name}>{cat.name}</option>
                ))}
              </select>
            </div>

            {/* Toolbar */}
            <div className="bg-white rounded border border-border-col p-3 flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
              <div className="flex items-center gap-3 flex-1">
                <span className="text-sm text-text-muted">
                  <strong className="text-text-primary">{filtered.length}</strong> items
                  {categoryFilter !== 'All' && <> in <strong className="text-text-primary">{categoryFilter}</strong></>}
                </span>
                <label className="flex items-center gap-1.5 text-sm text-text-secondary cursor-pointer ml-auto sm:ml-0">
                  <input
                    type="checkbox"
                    checked={verifiedOnly}
                    onChange={(e) => setVerifiedOnly(e.target.checked)}
                    className="accent-primary"
                  />
                  Verified only
                </label>
              </div>
              <div className="flex items-center gap-3">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-border-col rounded px-3 py-1.5 text-sm bg-white outline-none"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Best Rating</option>
                </select>

                {/* Grid/List toggle */}
                <div className="flex border border-border-col rounded overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-1.5 ${viewMode === 'grid' ? 'bg-primary text-white' : 'text-text-muted hover:bg-bg-light'}`}
                    aria-label="Grid view"
                  >
                    <LayoutGrid size={16} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-1.5 ${viewMode === 'list' ? 'bg-primary text-white' : 'text-text-muted hover:bg-bg-light'}`}
                    aria-label="List view"
                  >
                    <List size={16} />
                  </button>
                </div>

                {/* Mobile filter button */}
                <button
                  className="md:hidden flex items-center gap-1 text-sm text-text-secondary border border-border-col rounded px-3 py-1.5"
                  onClick={() => setShowMobileFilter(true)}
                >
                  <SlidersHorizontal size={14} /> Filter
                </button>
              </div>
            </div>

            {/* Active filter chips */}
            {activeChips.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {activeChips.map((chip, i) => (
                  <FilterChip key={i} label={chip.label} onRemove={() => removeChip(chip)} />
                ))}
                <button onClick={clearAll} className="text-sm text-primary hover:underline">
                  Clear all filter
                </button>
              </div>
            )}

            {/* Products / Loading / Error */}
            {loading ? (
              <div className="bg-white rounded border border-border-col p-16 flex flex-col items-center justify-center text-center">
                <Loader2 size={36} className="animate-spin text-primary mb-3" />
                <p className="text-text-primary font-medium">Fetching products from server...</p>
                <p className="text-sm text-text-muted mt-1">Please wait a moment while data is loading.</p>
              </div>
            ) : error ? (
              <div className="bg-red-50 border border-red-200 rounded p-8 text-center text-red-700">
                <AlertTriangle size={36} className="mx-auto mb-2 text-danger" />
                <h3 className="font-bold text-lg mb-1">Failed to Load Products</h3>
                <p className="text-sm max-w-md mx-auto mb-4">{error}</p>
                <button
                  onClick={refetch}
                  className="inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded text-sm font-medium hover:bg-primary/90 transition-colors"
                >
                  <RefreshCw size={14} /> Retry Connection
                </button>
              </div>
            ) : paginated.length === 0 ? (
              <div className="bg-white rounded border border-border-col p-12 text-center text-text-muted">
                <p className="text-lg mb-1">No products found</p>
                <p className="text-sm">Try adjusting your filters or search query</p>
                <button onClick={clearAll} className="btn-primary mt-4">Clear all filters</button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {paginated.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    mode="grid"
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {paginated.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    mode="list"
                  />
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onChange={(p) => { setCurrentPage(p); window.scrollTo(0, 0) }}
              />
            )}
          </div>
        </div>
      </main>

      {/* Floating compare bar — appears when 2+ products selected */}
      <CompareBar count={compareCount} onGoCompare={handleGoCompare} />

      <Footer />
    </div>
  )
}
