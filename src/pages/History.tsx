import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Star, Trash2, Download, Upload, AlertTriangle } from 'lucide-react'
import { useHistory } from '@/hooks/useHistory'
import { useToast } from '@/contexts/ToastContext'
import { getTool } from '@/constants/tools'
import { storage } from '@/services/storage'
import { CopyButton } from '@/components/ui/CopyButton'

export default function HistoryPage() {
  const { history, loading, toggleFavorite, deleteRecord, clearHistory } = useHistory()
  const { showToast } = useToast()
  const [query, setQuery] = useState('')
  const [confirmClear, setConfirmClear] = useState(false)

  const filtered = useMemo(() => {
    if (!query.trim()) return history
    const q = query.toLowerCase()
    return history.filter(
      (r) => r.input.toLowerCase().includes(q) || (getTool(r.toolId)?.name ?? '').toLowerCase().includes(q)
    )
  }, [history, query])

  async function handleExport() {
    const data = await storage.exportData()
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `creatorboost-history-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    showToast('History exported', 'success')
  }

  function handleImportClick() {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'application/json'
    input.onchange = async () => {
      const file = input.files?.[0]
      if (!file) return
      try {
        const text = await file.text()
        const parsed = JSON.parse(text)
        await storage.importData(parsed)
        showToast('History imported', 'success')
        window.location.reload()
      } catch {
        showToast('That file could not be imported', 'error')
      }
    }
    input.click()
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10 md:py-14">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="font-display text-3xl font-semibold tracking-tight">History</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={handleImportClick}
            className="inline-flex items-center gap-1.5 text-sm font-medium rounded-full border border-base-200 dark:border-base-700 px-3.5 py-2 hover:border-coral-500"
          >
            <Upload size={14} /> Import
          </button>
          <button
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 text-sm font-medium rounded-full border border-base-200 dark:border-base-700 px-3.5 py-2 hover:border-coral-500"
          >
            <Download size={14} /> Export
          </button>
        </div>
      </div>

      <div className="relative mb-6">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-base-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search your history..."
          className="w-full rounded-full border border-base-200 dark:border-base-700 bg-transparent pl-11 pr-4 py-3 text-sm focus:border-coral-500 outline-none"
        />
      </div>

      {loading ? (
        <p className="text-sm text-base-400">Loading...</p>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 text-base-400">
          <p className="text-sm">
            {history.length === 0 ? 'No generations yet.' : 'Nothing matches your search.'}
          </p>
          {history.length === 0 && (
            <Link to="/dashboard" className="text-coral-500 text-sm font-medium hover:underline mt-2 inline-block">
              Go generate something →
            </Link>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((r) => (
            <div key={r.id} className="card p-5">
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">{r.input}</p>
                  <p className="text-xs text-base-400">
                    {getTool(r.toolId)?.name ?? r.toolId} · {new Date(r.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => toggleFavorite(r.id)}
                    aria-label="Toggle favorite"
                    className={r.favorite ? 'text-coral-500 p-2' : 'text-base-300 hover:text-coral-500 p-2'}
                  >
                    <Star size={16} fill={r.favorite ? 'currentColor' : 'none'} />
                  </button>
                  <button
                    onClick={() => deleteRecord(r.id)}
                    aria-label="Delete entry"
                    className="text-base-300 hover:text-red-500 p-2"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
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

          <div className="pt-6 border-t border-base-200 dark:border-base-700">
            {confirmClear ? (
              <div className="flex items-center gap-3 text-sm">
                <AlertTriangle size={16} className="text-red-500 shrink-0" />
                <span>Clear all {history.length} entries? This can't be undone.</span>
                <button
                  onClick={async () => {
                    await clearHistory()
                    setConfirmClear(false)
                    showToast('History cleared', 'info')
                  }}
                  className="font-medium text-red-500 hover:underline"
                >
                  Confirm
                </button>
                <button onClick={() => setConfirmClear(false)} className="text-base-400 hover:underline">
                  Cancel
                </button>
              </div>
            ) : (
              <button onClick={() => setConfirmClear(true)} className="text-sm text-red-500 hover:underline">
                Clear all history
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
