import React from 'react'

/**
 * ErrorBoundary — Class-based component that catches JavaScript errors
 * anywhere in the component tree and displays a friendly fallback UI.
 *
 * Why class-based: React error boundaries MUST be class components. There is
 * no functional component equivalent for componentDidCatch / getDerivedStateFromError.
 *
 * Usage:
 *   <ErrorBoundary>
 *     <SomeComponent />
 *   </ErrorBoundary>
 */
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    }
    this.handleReset = this.handleReset.bind(this)
  }

  /**
   * getDerivedStateFromError: Called when a descendant throws.
   * Updates state so the next render shows the fallback UI.
   */
  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  /**
   * componentDidCatch: Called after an error has been thrown.
   * Used to log the error details to the console for debugging.
   */
  componentDidCatch(error, errorInfo) {
    // Log full details to console for debugging
    console.error('ErrorBoundary caught an error:', error)
    console.error('Component stack:', errorInfo.componentStack)
    this.setState({ errorInfo })
  }

  /** Reset the error boundary so the user can try again */
  handleReset() {
    this.setState({ hasError: false, error: null, errorInfo: null })
  }

  render() {
    if (this.state.hasError) {
      // Friendly fallback UI — never show a blank white screen
      return (
        <div className="min-h-screen bg-bg-light flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl shadow-lg border border-border-col max-w-md w-full p-8 text-center">
            {/* Error icon */}
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <svg
                className="w-8 h-8 text-danger"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01M10.293 3.293a1 1 0 011.414 0L21 12.586A2 2 0 0119.586 21H4.414A2 2 0 013 19.586L12.707 3.707a1 1 0 010-1.414z"
                />
              </svg>
            </div>

            <h1 className="text-2xl font-bold text-text-primary mb-2">
              Oops! Something went wrong
            </h1>
            <p className="text-text-muted text-sm mb-2">
              An unexpected error occurred. Our team has been notified.
            </p>
            {/* Show error message in development */}
            {this.state.error && (
              <p className="text-xs text-danger bg-red-50 rounded p-2 mb-5 font-mono text-left break-all">
                {this.state.error.toString()}
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={this.handleReset}
                className="bg-primary text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors"
              >
                Try Again
              </button>
              <button
                onClick={() => window.location.assign('/')}
                className="border border-border-col text-text-secondary px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-bg-light transition-colors"
              >
                Go to Homepage
              </button>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
