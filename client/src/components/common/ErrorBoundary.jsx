import { Component } from 'react'
import { Link } from 'react-router-dom'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
          <div className="text-center animate-fade-in">
            <span className="text-6xl mb-4 block">💥</span>
            <h1 className="text-3xl font-bold mb-2">Something went wrong</h1>
            <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md">
              An unexpected error occurred. Please try again.
            </p>
            <Link
              to="/"
              onClick={() => this.setState({ hasError: false })}
              className="btn-primary"
            >
              Go Home
            </Link>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
