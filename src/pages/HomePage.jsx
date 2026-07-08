import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Send } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SalesSection from '../components/SalesSection'
import BlockItemsGroup from '../components/BlockItemsGroup'
import BlockItemsGroup2 from '../components/BlockItemsGroup2'
import SectionService from '../components/SectionService'
import Newsletter from '../components/Newsletter'
import ProductCard from '../components/ProductCard'
import {
  heroCategories, dealProducts, homeOutdoorCategories,
  electronicsCategories, recommendedProducts, suppliersRegion,
  initialCartItems, featuredProducts,
} from '../data/products'
import { img, formatPrice } from '../utils/helpers'
import Flag from "react-world-flags";
import SectionCountry from '../components/SectionCountry'

const getFlagEmoji = (countryCode) =>
  countryCode
    .toUpperCase()
    .replace(/./g, char =>
      String.fromCodePoint(127397 + char.charCodeAt())
    );

// ── Promo Banner ─────────────────────────────────────────────────────────────


// ── Section Header ────────────────────────────────────────────────────────────
function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-bold text-lg text-text-primary">{title}</h2>
        {subtitle && <p className="text-sm text-text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

// ── Home Page ─────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [cartCount] = useState(initialCartItems.length)

  // Week 02: featured products loaded into local component state from
  // src/data/products.json (via products.js). Rendered below as a
  // dedicated "Featured Products" section with real Add to Cart buttons.
  const [featured] = useState(featuredProducts)

  return (
    <div className="min-h-screen bg-bg-light">
      <Navbar cartCount={cartCount} />

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-8">

        {/* ── Hero Section ── */}
        <section className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Category sidebar — hidden on mobile */}
          <aside className="hidden lg:block bg-white rounded border border-border-col py-3">
            <ul>
              {heroCategories.map((cat) => (
                <li key={cat}>
                  <Link
                    to="/products"
                    className="flex items-center justify-between px-4 py-2.5 text-sm text-text-secondary transition-colors hover:bg-primary-light hover:text-primary"
                  >
                    {cat}
                    {cat !== 'More category' && <span className="text-text-muted text-xs">›</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>

          {/* Center: hero banner */}
          <div className="lg:col-span-2 rounded overflow-hidden relative bg-teal-100 min-h-[220px] flex items-end">
            <img
              src={img('hero-banner.jpg')}
              alt="Latest trending Electronic items"
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => { e.target.style.display = 'none' }}
            />
            <div className="relative z-10 p-6">
              <p className="text-sm text-text-primary font-medium">Latest trending</p>
              <h1 className="text-2xl font-bold text-text-primary leading-tight mt-1">
                Electronic items
              </h1>
              <button className="mt-3 bg-white border border-border-col text-text-primary text-sm px-4 py-2 rounded hover:bg-bg-light transition-colors">
                Learn more
              </button>
            </div>
          </div>

          {/* Right: user + promo cards */}
          <div className="flex flex-col gap-3">
            {/* User card */}
            <div className="bg-primary rounded p-4 text-white text-sm">
              <div className="flex items-center gap-2 mb-3">
  <img
    src={img("pic1.jpg")}
    alt="User"
    className="w-10 h-10 rounded-full object-cover border border-white"
    onError={(e) => {
      e.target.src = "https://placehold.co/40x40";
    }}
  />

  <div>
    <div className="font-medium">Hi, user</div>
    <div className="text-xs opacity-80">let's get started</div>
  </div>
</div>
              <div className="flex gap-2">
                <button className="flex-1 bg-white text-primary text-xs font-semibold py-1.5 rounded hover:opacity-90">
                  Join now
                </button>
                <button className="flex-1 border border-white text-white text-xs font-semibold py-1.5 rounded hover:bg-white/10">
                  Log in
                </button>
              </div>
            </div>
            {/* $10 off card */}
            <div className="bg-orange-400 rounded p-3 text-white text-sm">
              <div className="font-semibold text-sm leading-snug">
                Get US $10 off<br />with a new supplier
              </div>
            </div>
            {/* Send quotes card */}
            <div className="bg-teal-500 rounded p-3 text-white text-sm flex-1">
              <div className="font-semibold text-sm leading-snug">
                Send quotes with<br />supplier preferences
              </div>
            </div>
          </div>
        </section>

        {/* ── Deals and Offers ── */}
        <SalesSection />

        {/* ── Home and Outdoor ── */}
       <BlockItemsGroup interiorProducts={homeOutdoorCategories} />
        {/* ── Consumer Electronics ── */}
        <BlockItemsGroup2 techProducts={electronicsCategories} />

        {/* ── Send Inquiry Banner ── */}
        <section className="relative overflow-hidden rounded-xl min-h-[420px]">

  {/* Background Image */}
  {/* <img
    src={img("inquiry-bg.jpg")}
    alt=""
    className="absolute inset-0 w-full h-full object-cover"
  /> */}

  <img
        className="absolute inset-0 w-full h-full object-cover scale-x-[-1]"
        src={img("inc.png")}
        alt=""
      />

  {/* Blue Overlay */}
  <div className="absolute inset-0 bg-gradient-to-r from-[#2C7CF1]/90 via-[#2C7CF1]/75 to-[#00B5FF]/30" />

  <div className="relative grid lg:grid-cols-2 gap-6 p-8">

    {/* Left */}
    <div className="text-white flex flex-col justify-center">
      <h2 className="text-4xl font-bold leading-tight max-w-md">
        An easy way to send requests to all suppliers
      </h2>

      <p className="mt-5 max-w-md text-white/90 leading-7">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit,
        sed do eiusmod tempor incididunt.
      </p>
    </div>

    {/* Right Card */}
    <div className="bg-white rounded-xl shadow-2xl p-6 max-w-lg ml-auto w-full">

      <h3 className="font-bold text-xl mb-4">
        Send quote to suppliers
      </h3>

      <input
        placeholder="What item you need?"
        className="w-full border rounded-lg px-4 py-3 mb-4 outline-none focus:ring-2 focus:ring-blue-500"
      />

      <textarea
        rows="3"
        placeholder="Type more details"
        className="w-full border rounded-lg px-4 py-3 mb-4 resize-none outline-none focus:ring-2 focus:ring-blue-500"
      />

      <div className="flex gap-3 mb-5">

        <input
          placeholder="Quantity"
          className="flex-1 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select className="w-28 border rounded-lg px-3 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-500">
          <option>Pcs</option>
          <option>Kg</option>
          <option>Box</option>
        </select>

      </div>

      <button className="bg-[#127FFF] hover:bg-[#0067FF] text-white rounded-lg px-7 py-3 font-medium flex items-center gap-2 transition">
        <Send size={18} />
        Send inquiry
      </button>

    </div>

  </div>
</section>

        {/* ── Featured Products (Week 02: from products.json via useState) ── */}
        <section>
          <SectionHeader title="Featured products" subtitle="Fresh picks, straight from our catalog" />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} mode="grid" />
            ))}
          </div>
        </section>

        {/* ── Recommended Items ── */}
        <section>
          <SectionHeader title="Recommended items" />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {recommendedProducts.map((p) => (
              <Link
                key={p.id}
                to={`/products/${p.id}`}
                className="product-card overflow-hidden group text-center p-3"
              >
                <div className="w-full aspect-square bg-bg-light rounded mb-2 flex items-center justify-center overflow-hidden">
                  <img
                    src={img(p.image)}
                    alt={p.name}
                    className="object-contain w-full h-full p-2 group-hover:scale-105 transition-transform"
                    onError={(e) => { e.target.src = `https://placehold.co/200x200/f7f7f7/999?text=Image` }}
                  />
                </div>
                <p className="font-semibold text-sm text-text-primary">{formatPrice(p.price)}</p>
                <p className="text-xs text-text-muted mt-0.5 line-clamp-2">{p.name}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Our Extra Services ── */}
        <SectionService />

        {/* ── Suppliers by Region ── */}
        <SectionCountry />

        {/* ── Promo Banner ── */}
        
      </main>
<Newsletter />
      <Footer />
    </div>
  )
}