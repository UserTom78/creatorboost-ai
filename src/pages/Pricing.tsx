import { Link } from 'react-router-dom'
import { Check, Lock } from 'lucide-react'

const FREE_FEATURES = [
  'All 4 core generators (titles, descriptions, hashtags, scripts)',
  'Unlimited generations, run locally in your browser',
  'Local history, favorites and draft auto-save',
  'Import / export your data as JSON',
  'Dark mode & offline / PWA support'
]

const PRO_FEATURES = [
  'All 16 tools, including thumbnails, hooks and outlines',
  'Higher-quality generation via a connected AI provider',
  'Cross-device sync (once an auth provider is connected)',
  'Priority template updates',
  'Team / multi-channel workspaces'
]

export default function Pricing() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-14 md:py-20">
      <div className="text-center max-w-xl mx-auto mb-12">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">Simple, honest pricing</h1>
        <p className="text-base-400 mt-3">
          Free today, with the billing architecture already in place for a Pro tier later.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="card p-8">
          <p className="text-xs font-mono uppercase tracking-widest text-coral-500 mb-2">Available now</p>
          <h2 className="font-display text-2xl font-semibold">Free</h2>
          <p className="text-base-400 mt-1 mb-6">Guest mode, no account required.</p>
          <p className="font-display text-4xl font-semibold mb-6">
            $0<span className="text-base font-normal text-base-400">/forever</span>
          </p>
          <ul className="space-y-3 mb-8">
            {FREE_FEATURES.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-sm">
                <Check size={16} className="text-coral-500 mt-0.5 shrink-0" /> {f}
              </li>
            ))}
          </ul>
          <Link to="/dashboard" className="block text-center rounded-full btn-gradient px-5 py-3 text-sm font-medium">
            Start creating
          </Link>
        </div>

        <div className="card p-8 opacity-90 relative">
          <p className="text-xs font-mono uppercase tracking-widest text-violet-500 mb-2 flex items-center gap-1.5">
            <Lock size={12} /> Planned
          </p>
          <h2 className="font-display text-2xl font-semibold">Pro</h2>
          <p className="text-base-400 mt-1 mb-6">For creators who want the full tool set and sync.</p>
          <p className="font-display text-4xl font-semibold mb-6">
            —<span className="text-base font-normal text-base-400"> pricing TBD</span>
          </p>
          <ul className="space-y-3 mb-8">
            {PRO_FEATURES.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-sm text-base-500 dark:text-base-300">
                <Check size={16} className="text-violet-500 mt-0.5 shrink-0" /> {f}
              </li>
            ))}
          </ul>
          <button
            disabled
            className="block w-full text-center rounded-full border border-base-200 dark:border-base-700 px-5 py-3 text-sm font-medium text-base-400 cursor-not-allowed"
          >
            Not yet available
          </button>
        </div>
      </div>
    </div>
  )
}
