import { ShieldAlert, LogIn, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function AuthRequiredModal({ isOpen, onClose, customMessage }) {
  const navigate = useNavigate()

  if (!isOpen) return null

  const handleLoginClick = () => {
    onClose()
    navigate('/login', {
      state: { message: customMessage || 'Please log in or register to add items to your cart.' }
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative overflow-hidden border border-border-col animate-scale-up text-center">
        {/* Accent Top Border */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-amber-500"></div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-text-muted hover:text-text-primary p-1 rounded-full hover:bg-bg-light transition-colors"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        {/* Icon */}
        <div className="inline-flex items-center justify-center bg-amber-100 text-amber-600 p-4 rounded-full mb-4 mt-2">
          <ShieldAlert size={36} />
        </div>

        {/* Heading */}
        <h3 className="text-2xl font-bold text-text-primary mb-2">Login Required</h3>

        {/* Message */}
        <p className="text-sm text-text-secondary mb-6 leading-relaxed">
          {customMessage || 'You need to be logged in to add products to your shopping cart and proceed with checkout.'}
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={onClose}
            className="w-full sm:w-1/2 py-2.5 px-4 rounded-lg border border-border-col text-text-secondary font-medium hover:bg-bg-light transition-colors outline-none"
          >
            Keep Browsing
          </button>
          <button
            onClick={handleLoginClick}
            className="w-full sm:w-1/2 py-2.5 px-4 rounded-lg bg-primary hover:bg-primary-dark text-white font-medium shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 outline-none"
          >
            <LogIn size={18} />
            <span>Login First</span>
          </button>
        </div>
      </div>
    </div>
  )
}
