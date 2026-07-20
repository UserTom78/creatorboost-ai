import { Link } from 'react-router-dom'
import { Play } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-base-200 dark:border-base-700 mt-24 pb-24 md:pb-0">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 grid gap-10 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-display font-semibold">
            <span className="grid place-items-center h-7 w-7 rounded-lg bg-gradient-record text-white">
              <Play size={14} fill="currentColor" />
            </span>
            CreatorBoost AI
          </div>
          <p className="text-sm text-base-400 mt-3 leading-relaxed">
            Everything you write before you hit publish — generated in seconds, saved on your device.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wide text-base-400 mb-3">Product</h4>
          <ul className="space-y-2 text-sm text-base-500">
            <li><Link to="/dashboard" className="hover:text-coral-500">Dashboard</Link></li>
            <li><Link to="/pricing" className="hover:text-coral-500">Pricing</Link></li>
            <li><Link to="/tools/titles" className="hover:text-coral-500">Title Generator</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wide text-base-400 mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-base-500">
            <li><Link to="/about" className="hover:text-coral-500">About</Link></li>
            <li><Link to="/contact" className="hover:text-coral-500">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wide text-base-400 mb-3">Legal</h4>
          <ul className="space-y-2 text-sm text-base-500">
            <li><Link to="/privacy" className="hover:text-coral-500">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-coral-500">Terms</Link></li>
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-6 border-t border-base-200 dark:border-base-700 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-base-400">© {new Date().getFullYear()} CreatorBoost AI. All content stays on your device.</p>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex items-center gap-2"
          aria-label="Newsletter signup"
        >
          <input
            type="email"
            placeholder="you@example.com"
            className="text-sm rounded-full border border-base-200 dark:border-base-700 bg-transparent px-3.5 py-2 focus:border-coral-500 outline-none"
          />
          <button type="submit" className="text-sm rounded-full btn-gradient px-4 py-2">
            Notify me
          </button>
        </form>
      </div>
    </footer>
  )
}
