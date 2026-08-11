/**
 * Spinner — Reusable loading spinner component.
 * Used as the Suspense fallback while lazy-loaded pages are loading.
 */
export default function Spinner({ message = 'Loading...' }) {
  return (
    <div className="min-h-screen bg-bg-light flex flex-col items-center justify-center gap-4">
      <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      <p className="text-text-muted text-sm font-medium">{message}</p>
    </div>
  )
}
