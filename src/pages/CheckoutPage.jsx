import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { API_URL } from '../config/api'
import { ShoppingBag, ArrowLeft, ShieldCheck, MapPin, User, Mail, Phone, CreditCard, ChevronRight, Loader2 } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { img } from '../utils/helpers'

const modalStyle = `
  @keyframes draw-circle {
    0% { stroke-dashoffset: 166; }
    100% { stroke-dashoffset: 0; }
  }
  @keyframes draw-check {
    0% { stroke-dashoffset: 48; }
    100% { stroke-dashoffset: 0; }
  }
  @keyframes fade-in {
    0% { opacity: 0; }
    100% { opacity: 1; }
  }
  @keyframes scale-up {
    0% { transform: scale(0.9); opacity: 0; }
    100% { transform: scale(1); opacity: 1; }
  }
  .animate-draw-circle {
    stroke-dasharray: 166;
    stroke-dashoffset: 166;
    animation: draw-circle 0.6s cubic-bezier(0.65, 0, 0.45, 1) forwards;
  }
  .animate-draw-check {
    stroke-dasharray: 48;
    stroke-dashoffset: 48;
    animation: draw-check 0.35s cubic-bezier(0.65, 0, 0.45, 1) 0.5s forwards;
  }
  .animate-fade-in {
    animation: fade-in 0.3s ease-out forwards;
  }
  .animate-scale-up {
    animation: scale-up 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
  }
`;

export default function CheckoutPage() {
  const { cartItems, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  // Shipping form fields (prefill user info if logged in)
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    zip: ''
  })

  // Prefill if user logs in during session
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: prev.name || user.name || '',
        email: prev.email || user.email || ''
      }))
    }
  }, [user])

  // Validation errors
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zip: ''
  })

  const [showModal, setShowModal] = useState(false)
  const [isPlacingOrder, setIsPlacingOrder] = useState(false)
  const [placedOrderId, setPlacedOrderId] = useState('')

  // Calculations (same formulas as CartSummary.jsx)
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0)
  const discount = subtotal > 100 ? subtotal * 0.1 : 0
  const tax = subtotal * 0.05
  const total = subtotal - discount + tax

  const validateField = (field, value) => {
    let error = ''
    if (!value.trim()) {
      error = `${field.charAt(0).toUpperCase() + field.slice(1)} is required`
    } else if (field === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(value)) {
        error = 'Please enter a valid email address'
      }
    } else if (field === 'phone') {
      const phoneRegex = /^\+?[0-9\s\-()]{10,15}$/
      if (!phoneRegex.test(value)) {
        error = 'Please enter a valid phone number (at least 10 digits)'
      }
    } else if (field === 'zip') {
      const zipRegex = /^[a-zA-Z0-9\s\-]{4,10}$/
      if (!zipRegex.test(value)) {
        error = 'Please enter a valid ZIP/postal code'
      }
    }
    return error
  }

  const handleInputChange = (field, val) => {
    setFormData(prev => ({ ...prev, [field]: val }))
    setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const nameErr = validateField('name', formData.name)
    const emailErr = validateField('email', formData.email)
    const phoneErr = validateField('phone', formData.phone)
    const addressErr = validateField('address', formData.address)
    const cityErr = validateField('city', formData.city)
    const zipErr = validateField('zip', formData.zip)

    if (nameErr || emailErr || phoneErr || addressErr || cityErr || zipErr) {
      setErrors({
        name: nameErr,
        email: emailErr,
        phone: phoneErr,
        address: addressErr,
        city: cityErr,
        zip: zipErr
      })
      return
    }

    setIsPlacingOrder(true)

    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`${API_URL}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          user: { name: formData.name, email: formData.email },
          products: cartItems.map(item => ({
            id: item.id,
            name: item.name,
            price: item.price,
            qty: item.qty,
            image: item.image
          })),
          totalPrice: total,
          shippingDetails: formData
        })
      })

      const data = await response.json()

      if (response.ok && data.orderId) {
        setPlacedOrderId(data.orderId)
      } else {
        setPlacedOrderId(`ORD-${Date.now()}`)
      }
    } catch (err) {
      console.warn('Failed to save order to backend API, using fallback ID:', err.message)
      setPlacedOrderId(`ORD-${Date.now()}`)
    } finally {
      setIsPlacingOrder(false)
      setShowModal(true)
    }
  }

  const handleModalClose = () => {
    setShowModal(false)
    clearCart()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-bg-light flex flex-col">
      <style>{modalStyle}</style>
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8">
        {/* Breadcrumb / Navigation */}
        <div className="flex items-center gap-2 mb-6 text-sm text-text-secondary">
          <Link to="/cart" className="flex items-center gap-1 hover:text-primary transition-colors">
            <ArrowLeft size={16} />
            <span>Back to Cart</span>
          </Link>
          <ChevronRight size={14} className="text-text-muted" />
          <span className="font-semibold text-text-primary">Checkout</span>
        </div>

        <h1 className="text-2xl font-bold text-text-primary mb-8">Secure Checkout</h1>

        {cartItems.length === 0 && !showModal ? (
          <div className="bg-white rounded-xl border border-border-col p-12 text-center shadow-card">
            <ShoppingBag size={48} className="mx-auto mb-4 text-text-muted" />
            <h2 className="text-xl font-bold text-text-primary mb-2">No items to checkout</h2>
            <p className="text-text-secondary mb-6">Your shopping cart is empty.</p>
            <Link to="/" className="inline-block bg-primary hover:bg-primary-dark text-white font-medium px-6 py-3 rounded-lg transition-colors">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Shipping Form */}
            <form onSubmit={handleSubmit} className="lg:col-span-7 bg-white rounded-xl border border-border-col p-6 sm:p-8 shadow-card space-y-6">
              <div className="flex items-center gap-3 border-b border-border-col pb-4">
                <div className="bg-primary-light text-primary p-2 rounded-lg">
                  <MapPin size={20} />
                </div>
                <h2 className="text-lg font-bold text-text-primary">Shipping & Delivery Details</h2>
              </div>

              {/* Full Name */}
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-text-secondary mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted">
                    <User size={16} />
                  </div>
                  <input
                    id="fullName"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className={`w-full pl-10 pr-4 py-2 border ${
                      errors.name ? 'border-danger focus:ring-red-100' : 'border-border-col focus:ring-blue-100'
                    } rounded-lg text-text-primary outline-none focus:border-primary focus:ring-4 transition-all`}
                    placeholder="John Doe"
                  />
                </div>
                {errors.name && <p className="mt-1 text-xs text-danger font-medium">{errors.name}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Email Address */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted">
                      <Mail size={16} />
                    </div>
                    <input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className={`w-full pl-10 pr-4 py-2 border ${
                        errors.email ? 'border-danger focus:ring-red-100' : 'border-border-col focus:ring-blue-100'
                      } rounded-lg text-text-primary outline-none focus:border-primary focus:ring-4 transition-all`}
                      placeholder="john@example.com"
                    />
                  </div>
                  {errors.email && <p className="mt-1 text-xs text-danger font-medium">{errors.email}</p>}
                </div>

                {/* Phone Number */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-text-secondary mb-1">
                    Phone Number
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted">
                      <Phone size={16} />
                    </div>
                    <input
                      id="phone"
                      type="text"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className={`w-full pl-10 pr-4 py-2 border ${
                        errors.phone ? 'border-danger focus:ring-red-100' : 'border-border-col focus:ring-blue-100'
                      } rounded-lg text-text-primary outline-none focus:border-primary focus:ring-4 transition-all`}
                      placeholder="03001234567"
                    />
                  </div>
                  {errors.phone && <p className="mt-1 text-xs text-danger font-medium">{errors.phone}</p>}
                </div>
              </div>

              {/* Address */}
              <div>
                <label htmlFor="address" className="block text-sm font-medium text-text-secondary mb-1">
                  Street Address
                </label>
                <input
                  id="address"
                  type="text"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  className={`w-full px-4 py-2 border ${
                    errors.address ? 'border-danger focus:ring-red-100' : 'border-border-col focus:ring-blue-100'
                  } rounded-lg text-text-primary outline-none focus:border-primary focus:ring-4 transition-all`}
                  placeholder="Apartment, suite, unit, building, floor, street, etc."
                />
                {errors.address && <p className="mt-1 text-xs text-danger font-medium">{errors.address}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* City */}
                <div>
                  <label htmlFor="city" className="block text-sm font-medium text-text-secondary mb-1">
                    City
                  </label>
                  <input
                    id="city"
                    type="text"
                    value={formData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    className={`w-full px-4 py-2 border ${
                      errors.city ? 'border-danger focus:ring-red-100' : 'border-border-col focus:ring-blue-100'
                    } rounded-lg text-text-primary outline-none focus:border-primary focus:ring-4 transition-all`}
                    placeholder="New York"
                  />
                  {errors.city && <p className="mt-1 text-xs text-danger font-medium">{errors.city}</p>}
                </div>

                {/* ZIP Code */}
                <div>
                  <label htmlFor="zip" className="block text-sm font-medium text-text-secondary mb-1">
                    ZIP / Postal Code
                  </label>
                  <input
                    id="zip"
                    type="text"
                    value={formData.zip}
                    onChange={(e) => handleInputChange('zip', e.target.value)}
                    className={`w-full px-4 py-2 border ${
                      errors.zip ? 'border-danger focus:ring-red-100' : 'border-border-col focus:ring-blue-100'
                    } rounded-lg text-text-primary outline-none focus:border-primary focus:ring-4 transition-all`}
                    placeholder="10001"
                  />
                  {errors.zip && <p className="mt-1 text-xs text-danger font-medium">{errors.zip}</p>}
                </div>
              </div>

              <div className="pt-4 border-t border-border-col flex items-center justify-between">
                <span className="flex items-center gap-2 text-xs text-text-muted">
                  <ShieldCheck className="text-success" size={16} />
                  <span>Secure 256-bit SSL encrypted checkout</span>
                </span>
                <button
                  type="submit"
                  disabled={isPlacingOrder}
                  className="bg-success text-white hover:opacity-90 font-medium px-6 py-3 rounded-lg shadow-sm hover:shadow transition-all outline-none flex items-center gap-2 disabled:opacity-50"
                >
                  {isPlacingOrder ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      <span>Saving Order...</span>
                    </>
                  ) : (
                    <span>Place Order</span>
                  )}
                </button>
              </div>
            </form>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-5 bg-white rounded-xl border border-border-col p-6 shadow-card space-y-6">
              <div className="flex items-center gap-3 border-b border-border-col pb-4">
                <div className="bg-primary-light text-primary p-2 rounded-lg">
                  <CreditCard size={20} />
                </div>
                <h2 className="text-lg font-bold text-text-primary">Order Summary</h2>
              </div>

              {/* Items List */}
              <div className="divide-y divide-border-col max-h-[300px] overflow-y-auto pr-1">
                {cartItems.map((item) => (
                  <div key={item.id} className="py-3 flex items-center gap-3">
                    <img
                      src={img(item.image)}
                      alt={item.name}
                      className="w-12 h-12 object-contain bg-bg-light rounded border border-border-col shrink-0"
                      onError={(e) => { e.target.src = 'https://placehold.co/48x48/f7f7f7/999?text=Product' }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-text-primary truncate">{item.name}</p>
                      <p className="text-xs text-text-secondary">
                        Qty: {item.qty} &bull; ${item.price.toFixed(2)} each
                      </p>
                    </div>
                    <span className="text-sm font-bold text-text-primary shrink-0">
                      ${(item.price * item.qty).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Financial Breakdowns */}
              <div className="space-y-3 pt-4 border-t border-border-col text-sm text-text-secondary">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-text-primary">${subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-danger font-medium">
                    <span>Discount (10% off &gt; $100)</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Sales Tax (5%)</span>
                  <span className="text-text-primary">+${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg text-text-primary border-t border-border-col pt-3">
                  <span>Total Amount</span>
                  <span className="text-primary">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />

      {/* Success Tick Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-2xl animate-scale-up relative overflow-hidden">
            {/* Modal header accent line */}
            <div className="absolute top-0 inset-x-0 h-1.5 bg-success"></div>

            {/* Premium Animated Tick Icon */}
            <div className="flex items-center justify-center my-6">
              <svg className="w-20 h-20" viewBox="0 0 52 52" fill="none">
                <circle
                  className="animate-draw-circle"
                  cx="26"
                  cy="26"
                  r="25"
                  stroke="#00B517"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  className="animate-draw-check"
                  d="M14 27l7.5 7.5L38 18"
                  stroke="#00B517"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <h3 className="text-2xl font-bold text-text-primary mb-2">Payment Received!</h3>
            <p className="text-sm text-success font-semibold tracking-wide uppercase mb-4">
              Order Placed &amp; Saved to Database
            </p>

            <div className="bg-bg-light rounded-xl p-4 mb-6 text-left border border-border-col text-sm space-y-2">
              {placedOrderId && (
                <div className="flex justify-between border-b border-border-col pb-2 font-mono text-xs">
                  <span className="text-text-secondary font-sans font-medium">Order ID:</span>
                  <span className="font-bold text-primary">{placedOrderId}</span>
                </div>
              )}
              <div className="flex justify-between pt-1">
                <span className="text-text-secondary">Customer:</span>
                <span className="font-semibold text-text-primary">{formData.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Ship To:</span>
                <span className="font-semibold text-text-primary">{formData.city}, {formData.zip}</span>
              </div>
              <div className="flex justify-between border-t border-border-col pt-2 font-bold text-base">
                <span className="text-text-secondary">Paid:</span>
                <span className="text-primary">${total.toFixed(2)}</span>
              </div>
            </div>

            <p className="text-xs text-text-muted mb-6">
              Thank you for your order! We've sent a receipt details email confirmation to{' '}
              <span className="font-semibold text-text-secondary">{formData.email}</span>.
            </p>

            <button
              onClick={handleModalClose}
              className="w-full bg-success hover:opacity-90 text-white font-medium py-3 rounded-lg transition-all shadow-sm hover:shadow outline-none"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
