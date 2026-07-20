import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md px-4 sm:px-6 py-24 text-center">
      <div className="inline-flex rounded-2xl bg-coral-500/10 text-coral-500 p-4 mb-6">
        <Compass size={28} />
      </div>
      <h1 className="font-display text-3xl font-semibold tracking-tight mb-2">Page not found</h1>
      <p className="text-base-400 mb-8">
        Whatever you were looking for isn't at this address. Let's get you back to something useful.
      </p>
      <Link to="/dashboard" className="inline-flex items-center gap-2 rounded-full btn-gradient px-6 py-3 text-sm font-medium">
        Go to Dashboard
      </Link>
    </div>
  )
}
