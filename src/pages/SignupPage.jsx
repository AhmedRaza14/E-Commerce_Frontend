import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Eye, EyeOff, User, Mail, Lock, Check, ShoppingBag } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import AuthSuccessToast from '../components/AuthSuccessToast'

export default function SignupPage() {
  const { registerUser, login } = useAuth()
  const navigate = useNavigate()

  // Form fields
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [successToastMsg, setSuccessToastMsg] = useState('')
  const [loading, setLoading] = useState(false)

  // Show/Hide password toggles
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  // Validation errors
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    form: ''
  })

  const triggerSuccessAndRedirect = (userName) => {
    const displayName = userName || 'User'
    setSuccessToastMsg(`🎉 Account Created! Welcome, ${displayName}!`)
    setTimeout(() => {
      navigate('/')
    }, 2000)
  }

  const validateField = (fieldName, value) => {
    let error = ''
    if (!value.trim()) {
      error = `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`
    } else if (fieldName === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(value)) {
        error = 'Please enter a valid email address'
      }
    } else if (fieldName === 'password') {
      if (value.length < 6) {
        error = 'Password must be at least 6 characters long'
      }
    } else if (fieldName === 'confirmPassword') {
      if (value !== password) {
        error = 'Confirm Password must match Password'
      }
    }
    return error
  }

  const handleInputChange = (field, val, setter) => {
    setter(val)
    setErrors(prev => ({
      ...prev,
      [field]: '',
      form: ''
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const nameErr = validateField('name', name)
    const emailErr = validateField('email', email)
    const passwordErr = validateField('password', password)
    const confirmErr = validateField('confirmPassword', confirmPassword)

    if (nameErr || emailErr || passwordErr || confirmErr) {
      setErrors({
        name: nameErr,
        email: emailErr,
        password: passwordErr,
        confirmPassword: confirmErr,
        form: ''
      })
      return
    }

    setLoading(true)
    setErrors(prev => ({ ...prev, form: '' }))
    const res = await registerUser(name, email, password)
    setLoading(false)

    if (res.success) {
      triggerSuccessAndRedirect(name)
    } else {
      setErrors(prev => ({ ...prev, form: res.message }))
    }
  }

  const handleGoogleSignup = async () => {
    setLoading(true)
    const res = await login('john@example.com', 'password123')
    setLoading(false)
    if (res.success) triggerSuccessAndRedirect('John Doe')
  }

  const handleFacebookLogin = async () => {
    setLoading(true)
    const res = await login('john@example.com', 'password123')
    setLoading(false)
    if (res.success) triggerSuccessAndRedirect('John Doe')
  }

  return (
    <div className="flex flex-col min-h-screen bg-bg-light">
      <AuthSuccessToast message={successToastMsg} />
      <Navbar />

      <main className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl border border-border-col shadow-card">
          <div className="text-center">
            <div className="inline-flex items-center justify-center bg-primary-light p-3 rounded-2xl mb-4 text-primary">
              <ShoppingBag size={32} />
            </div>
            <h2 className="text-3xl font-bold text-text-primary tracking-tight">Create an account</h2>
            <p className="mt-2 text-sm text-text-secondary">
              Sign up to get started with your shopping experience.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {errors.form && (
              <div className="bg-red-50 border-l-4 border-danger p-4 rounded-r-lg text-sm text-danger animate-fade-in">
                {errors.form}
              </div>
            )}

            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-text-secondary mb-1">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted">
                  <User size={18} />
                </div>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => handleInputChange('name', e.target.value, setName)}
                  className={`w-full pl-10 pr-4 py-2.5 bg-white border ${
                    errors.name ? 'border-danger focus:ring-red-100' : 'border-border-col focus:ring-blue-100'
                  } rounded-lg text-text-primary placeholder-text-muted outline-none focus:border-primary focus:ring-4 transition-all`}
                  placeholder="John Doe"
                />
              </div>
              {errors.name && (
                <p className="mt-1 text-xs text-danger font-medium animate-slide-up">{errors.name}</p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-1">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted">
                  <Mail size={18} />
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => handleInputChange('email', e.target.value, setEmail)}
                  className={`w-full pl-10 pr-4 py-2.5 bg-white border ${
                    errors.email ? 'border-danger focus:ring-red-100' : 'border-border-col focus:ring-blue-100'
                  } rounded-lg text-text-primary placeholder-text-muted outline-none focus:border-primary focus:ring-4 transition-all`}
                  placeholder="example@email.com"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-danger font-medium animate-slide-up">{errors.email}</p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-text-secondary mb-1">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted">
                  <Lock size={18} />
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => handleInputChange('password', e.target.value, setPassword)}
                  className={`w-full pl-10 pr-10 py-2.5 bg-white border ${
                    errors.password ? 'border-danger focus:ring-red-100' : 'border-border-col focus:ring-blue-100'
                  } rounded-lg text-text-primary placeholder-text-muted outline-none focus:border-primary focus:ring-4 transition-all`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-text-muted hover:text-text-secondary focus:outline-none"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-danger font-medium animate-slide-up">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password Field */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-text-secondary mb-1">
                Confirm Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted">
                  <Lock size={18} />
                </div>
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => handleInputChange('confirmPassword', e.target.value, setConfirmPassword)}
                  className={`w-full pl-10 pr-10 py-2.5 bg-white border ${
                    errors.confirmPassword ? 'border-danger focus:ring-red-100' : 'border-border-col focus:ring-blue-100'
                  } rounded-lg text-text-primary placeholder-text-muted outline-none focus:border-primary focus:ring-4 transition-all`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-text-muted hover:text-text-secondary focus:outline-none"
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-danger font-medium animate-slide-up">{errors.confirmPassword}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary-dark text-white font-medium py-3 rounded-lg shadow-sm hover:shadow transition-all focus:ring-4 focus:ring-blue-100 outline-none mt-2 disabled:opacity-50"
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border-col"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-text-muted font-medium">Or signup with</span>
            </div>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={handleGoogleSignup}
              className="w-full flex items-center justify-center gap-3 bg-white hover:bg-bg-light border border-border-col text-text-primary font-medium py-2.5 rounded-lg transition-colors focus:ring-4 focus:ring-blue-100 outline-none text-sm"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span>Login with Google</span>
            </button>

            <button
              type="button"
              onClick={handleFacebookLogin}
              className="w-full flex items-center justify-center gap-3 bg-white hover:bg-bg-light border border-border-col text-text-primary font-medium py-2.5 rounded-lg transition-colors focus:ring-4 focus:ring-blue-100 outline-none text-sm"
            >
              <svg className="w-5 h-5 fill-current text-[#1877F2]" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
              </svg>
              <span>Login with Facebook</span>
            </button>
          </div>

          <p className="text-center text-sm text-text-secondary mt-4">
            Already have an account?{' '}
            <Link to="/login" className="text-primary hover:underline font-medium">
              Log in
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  )
}
