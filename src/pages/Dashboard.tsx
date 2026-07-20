import { Link } from 'react-router-dom'
import { Sparkles, Star, Clock, Gauge, ArrowRight, Lightbulb } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { useHistory } from '@/hooks/useHistory'
import { ToolCard } from '@/components/ui/ToolCard'
import { CORE_TOOLS, EXTRA_TOOLS, getTool } from '@/constants/tools'

const TIPS = [
  'Videos with a clear benefit in the first 3 words of the title outperform vague ones in click-through rate.',
  'Front-load your most important keywords in the first 2 lines of a description — that\u2019s all that shows before "more".',
  'Shorts hashtags work best at 3–5 tags, not 20. Relevance beats volume.',
  'Chapters in your description double as a mini-outline that helps viewers (and search) understand the video.'
]

export default function Dashboard() {
  const { user } = useAuth()
  const { history } = useHistory()

  const tip = TIPS[new Date().getDate() % TIPS.length]
  const recent = history.slice(0, 5)
  const favorites = history.filter((h) => h.favorite).slice(0, 4)

  const creditsUsed = history.length
  const creditsLimit = 100 // Placeholder for a future usage-limit architecture

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 md:py-14">
      {/* Welcome */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-sm text-base-400">Welcome back</p>
          <h1 className="font-display text-3xl font-semibold tracking-tight mt-1">{user.displayName}</h1>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-base-100 dark:bg-base-800 px-3 py-1.5 text-xs font-mono text-base-400">
          Guest Mode · saved on this device
        </span>
      </div>

      {/* Quick actions */}
      <section className="mb-12">
        <h2 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
          <Sparkles size={17} className="text-coral-500" /> Quick actions
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_TOOLS.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          {/* Recently generated */}
          <section className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-semibold flex items-center gap-2">
                <Clock size={17} className="text-violet-500" /> Recently generated
              </h2>
              <Link to="/history" className="text-xs font-medium text-coral-600 dark:text-coral-400 hover:underline">
                View all
              </Link>
            </div>
            {recent.length === 0 ? (
              <EmptyState
                message="Nothing generated yet. Run a tool above and it'll show up here."
                ctaTo="/tools/titles"
                ctaLabel="Generate your first title"
              />
            ) : (
              <ul className="divide-y divide-base-200 dark:divide-base-700">
                {recent.map((r) => (
                  <li key={r.id} className="py-3 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">{r.input || 'Untitled input'}</p>
                      <p className="text-xs text-base-400">
                        {getTool(r.toolId)?.name ?? r.toolId} · {new Date(r.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <Link
                      to={`/tools/${r.toolId}`}
                      className="shrink-0 text-xs font-medium text-base-500 hover:text-coral-500 inline-flex items-center gap-1"
                    >
                      Open <ArrowRight size={12} />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Favorite prompts */}
          <section className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-semibold flex items-center gap-2">
                <Star size={17} className="text-coral-500" /> Favorite prompts
              </h2>
              <Link to="/favorites" className="text-xs font-medium text-coral-600 dark:text-coral-400 hover:underline">
                View all
              </Link>
            </div>
            {favorites.length === 0 ? (
              <EmptyState message="Star a result and it'll be pinned here for quick reuse." />
            ) : (
              <ul className="divide-y divide-base-200 dark:divide-base-700">
                {favorites.map((r) => (
                  <li key={r.id} className="py-3">
                    <p className="text-sm font-medium truncate">{r.input || 'Untitled input'}</p>
                    <p className="text-xs text-base-400">{getTool(r.toolId)?.name ?? r.toolId}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Extra tools teaser */}
          <section>
            <h2 className="font-display text-lg font-semibold mb-4">More on the roadmap</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {EXTRA_TOOLS.slice(0, 3).map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          {/* AI credits placeholder */}
          <section className="card p-6">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-base-400 mb-4 flex items-center gap-2">
              <Gauge size={15} /> AI credits
            </h2>
            <div className="flex items-end justify-between mb-2">
              <span className="font-display text-3xl font-semibold">{creditsUsed}</span>
              <span className="text-sm text-base-400">/ {creditsLimit} this month</span>
            </div>
            <div className="h-2 rounded-full bg-base-200 dark:bg-base-700 overflow-hidden">
              <div
                className="h-full bg-gradient-record"
                style={{ width: `${Math.min(100, (creditsUsed / creditsLimit) * 100)}%` }}
              />
            </div>
            <p className="text-xs text-base-400 mt-3 leading-relaxed">
              Guest mode currently runs generation locally with no real limit — this meter previews the usage
              architecture a future paid tier will enforce server-side.
            </p>
          </section>

          {/* Statistics */}
          <section className="card p-6">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-base-400 mb-4">
              Statistics
            </h2>
            <dl className="grid grid-cols-2 gap-4">
              <Stat label="Total generations" value={history.length} />
              <Stat label="Favorites saved" value={history.filter((h) => h.favorite).length} />
              <Stat
                label="Titles made"
                value={history.filter((h) => h.toolId === 'titles').length}
              />
              <Stat
                label="Scripts made"
                value={history.filter((h) => h.toolId === 'scripts').length}
              />
            </dl>
          </section>

          {/* Trending tip */}
          <section className="card p-6 bg-gradient-record-soft">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-base-500 dark:text-base-300 mb-3 flex items-center gap-2">
              <Lightbulb size={15} /> Trending YouTube tip
            </h2>
            <p className="text-sm leading-relaxed">{tip}</p>
          </section>
        </div>
      </div>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <dt className="text-xs text-base-400">{label}</dt>
      <dd className="font-display text-2xl font-semibold mt-0.5">{value}</dd>
    </div>
  )
}

function EmptyState({
  message,
  ctaTo,
  ctaLabel
}: {
  message: string
  ctaTo?: string
  ctaLabel?: string
}) {
  return (
    <div className="text-center py-8">
      <p className="text-sm text-base-400 max-w-xs mx-auto">{message}</p>
      {ctaTo && ctaLabel && (
        <Link
          to={ctaTo}
          className="inline-flex items-center gap-1.5 mt-4 text-sm font-medium text-coral-600 dark:text-coral-400 hover:underline"
        >
          {ctaLabel} <ArrowRight size={14} />
        </Link>
      )}
    </div>
  )
}
