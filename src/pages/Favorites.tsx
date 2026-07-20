import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'
import { useHistory } from '@/hooks/useHistory'
import { getTool } from '@/constants/tools'
import { CopyButton } from '@/components/ui/CopyButton'

export default function Favorites() {
  const { history, loading, toggleFavorite } = useHistory()
  const favorites = history.filter((h) => h.favorite)

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10 md:py-14">
      <h1 className="font-display text-3xl font-semibold tracking-tight mb-6">Favorites</h1>

      {loading ? (
        <p className="text-sm text-base-400">Loading...</p>
      ) : favorites.length === 0 ? (
        <div className="text-center py-20 text-base-400">
          <Star size={24} className="mx-auto mb-3 opacity-40" />
          <p className="text-sm">Nothing starred yet.</p>
          <Link to="/dashboard" className="text-coral-500 text-sm font-medium hover:underline mt-2 inline-block">
            Generate something to favorite →
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {favorites.map((r) => (
            <div key={r.id} className="card p-5">
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">{r.input}</p>
                  <p className="text-xs text-base-400">{getTool(r.toolId)?.name ?? r.toolId}</p>
                </div>
                <button
                  onClick={() => toggleFavorite(r.id)}
                  aria-label="Remove from favorites"
                  className="text-coral-500 p-2 shrink-0"
                >
                  <Star size={16} fill="currentColor" />
                </button>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {r.items.slice(0, 4).map((item) => (
                  <div key={item.id} className="rounded-lg bg-base-50 dark:bg-base-900/60 p-3 flex items-start justify-between gap-2">
                    <p className="text-xs text-base-500 dark:text-base-300 line-clamp-2">{item.text}</p>
                    <CopyButton text={item.text} id={item.id} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
