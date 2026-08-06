import { CheckCircle2 } from 'lucide-react'

export default function AuthSuccessToast({ message }) {
  if (!message) return null

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-success text-white px-6 py-3.5 rounded-xl shadow-2xl border border-green-600 animate-bounce">
      <CheckCircle2 size={24} className="shrink-0 text-white" />
      <span className="font-semibold text-sm tracking-wide">{message}</span>
    </div>
  )
}
