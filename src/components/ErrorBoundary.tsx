import { Component, type ErrorInfo, type ReactNode } from 'react'
import { RefreshCcw } from 'lucide-react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('CreatorBoost AI crashed:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-6 text-center">
          <h2 className="font-display text-2xl font-semibold">Something broke on our end</h2>
          <p className="text-base-400 max-w-sm">
            The page hit an unexpected error. Your saved history is untouched — reloading usually fixes it.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 rounded-full btn-gradient px-5 py-2.5 text-sm"
          >
            <RefreshCcw size={16} /> Reload page
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
