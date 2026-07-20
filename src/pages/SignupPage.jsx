import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Eye, EyeOff, User, Mail, Lock, Check, ShoppingBag } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function SignupPage() {
  const { registerUser } = useAuth()
  const navigate = useNavigate()

  // Form fields
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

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
  const [successMsg, setSuccessMsg] = useState('')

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
      if (value.length < 8) {
        error = 'Password must be at least 8 characters long'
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
      [field]: '', // Clear specific error when user starts typing/correcting
      form: ''
    }))
  }

  const handleSubmit = (e) => {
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

    const res = registerUser(name, email, password)
    if (res.success) {
      setSuccessMsg('Registration successful! Redirecting to login...')
      setTimeout(() => {
        navigate('/')
      }, 2000)
    } else {
      setErrors(prev => ({ ...prev, form: res.message }))
    }
  }

  const handleGoogleSignup = () => {
    // Mocks google signup and redirects
    sessionStorage.setItem('ecommerce-current-user', 'Google User')
    window.location.href = '#/'
    window.location.reload()
  }

  const handleFacebookLogin = () => {
    // Frontend mock login with Facebook
    sessionStorage.setItem('ecommerce-current-user', 'Facebook User')
    window.location.href = '#/'
    window.location.reload()
  }

  return (
    <div className="flex flex-col min-h-screen bg-bg-light">
     

      <main className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl border border-border-col shadow-card">
          <div className="text-center">
            <div className="inline-flex items-center justify-center bg-primary-light p-3 rounded-2xl mb-4 text-primary">
              <ShoppingBag size={32} />
            </div>
            <h2 className="text-3xl font-bold text-text-primary tracking-tight">Create Account</h2>
            <p className="mt-2 text-sm text-text-secondary">
              Join us to get exclusive offers and track your orders.
            </p>
          </div>

          {successMsg && (
            <div className="bg-green-50 border-l-4 border-success p-4 rounded-r-lg text-sm text-success flex items-center gap-2">
              <Check size={18} />
              <span>{successMsg}</span>
            </div>
          )}

          {errors.form && (
            <div className="bg-red-50 border-l-4 border-danger p-4 rounded-r-lg text-sm text-danger">
              {errors.form}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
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
                  className={`w-full pl-10 pr-4 py-2 bg-white border ${
                    errors.name ? 'border-danger focus:ring-red-100' : 'border-border-col focus:ring-blue-100'
                  } rounded-lg text-text-primary placeholder-text-muted outline-none focus:border-primary focus:ring-4 transition-all`}
                  placeholder="John Doe"
                />
              </div>
              {errors.name && (
                <p className="mt-1 text-xs text-danger font-medium">{errors.name}</p>
              )}
            </div>

            {/* Email Address */}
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
                  className={`w-full pl-10 pr-4 py-2 bg-white border ${
                    errors.email ? 'border-danger focus:ring-red-100' : 'border-border-col focus:ring-blue-100'
                  } rounded-lg text-text-primary placeholder-text-muted outline-none focus:border-primary focus:ring-4 transition-all`}
                  placeholder="example@email.com"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-danger font-medium">{errors.email}</p>
              )}
            </div>

            {/* Password */}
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
                  className={`w-full pl-10 pr-12 py-2 bg-white border ${
                    errors.password ? 'border-danger focus:ring-red-100' : 'border-border-col focus:ring-blue-100'
                  } rounded-lg text-text-primary placeholder-text-muted outline-none focus:border-primary focus:ring-4 transition-all`}
                  placeholder="At least 8 characters"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-text-muted hover:text-text-primary focus:outline-none"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-danger font-medium">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password */}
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
                  className={`w-full pl-10 pr-12 py-2 bg-white border ${
                    errors.confirmPassword ? 'border-danger focus:ring-red-100' : 'border-border-col focus:ring-blue-100'
                  } rounded-lg text-text-primary placeholder-text-muted outline-none focus:border-primary focus:ring-4 transition-all`}
                  placeholder="Re-enter password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-text-muted hover:text-text-primary focus:outline-none"
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-danger font-medium">{errors.confirmPassword}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-primary hover:bg-primary-dark text-white font-medium py-3 rounded-lg shadow-sm hover:shadow transition-all focus:ring-4 focus:ring-blue-100 outline-none mt-2"
            >
              Sign Up
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6 flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border-col"></div>
            </div>
            <span className="relative px-4 bg-white text-xs text-text-muted font-medium tracking-widest uppercase">
              OR
            </span>
          </div>

          {/* Secondary Buttons */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={handleGoogleSignup}
              className="w-full flex items-center justify-center gap-3 bg-white hover:bg-bg-light border border-border-col text-text-primary font-medium py-2.5 rounded-lg transition-colors focus:ring-4 focus:ring-gray-100 outline-none"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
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

      
    </div>
  )
}
