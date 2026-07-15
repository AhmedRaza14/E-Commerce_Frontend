import { CheckCircle, XCircle } from 'lucide-react'
import { useEffect } from 'react'

// Toast notification component that shows when items are added to cart
// and disappears when the cart page is viewed
export default function ToastNotification({ message, type = 'success', autoDismiss = 3000 }) {
  useEffect(() => {
    // Auto-dismiss after specified time
    const timer = setTimeout(() => {
      window.dispatchEvent(new CustomEvent('cart-notification-viewed'))
    }, autoDismiss)

    return () => clearTimeout(timer)
  }, [autoDismiss])

  const styles = {
    success: 'bg-success text-white border-success',
    error: 'bg-error text-white border-error',
  }

  const icons = {
    success: <CheckCircle size={20} className="mr-2" />,
    error: <XCircle size={20} className="mr-2" />,
  }

  return (
    <div
      className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 px-6 py-3 rounded-lg shadow-lg border ${styles[type]} transition-all duration-300 transform`}
    >
      {icons[type]}
      <span className="font-medium">{message}</span>
    </div>
  )
}