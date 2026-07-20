import { useState } from 'react'
import { Moon, Sun, Download, Upload, Trash2, User, AlertTriangle } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { useAuth } from '@/contexts/AuthContext'
import { useHistory } from '@/hooks/useHistory'
import { useToast } from '@/contexts/ToastContext'
import { storage } from '@/services/storage'

export default function Settings() {
  const { theme, setTheme } = useTheme()
  const { user } = useAuth()
  const { history, clearHistory } = useHistory()
  const { showToast } = useToast()
  const [confirmClear, setConfirmClear] = useState(false)

  async function handleExport() {
    const data = await storage.exportData()
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `creatorboost-data-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    showToast('Data exported', 'success')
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
        await storage.importData(JSON.parse(text))
        showToast('Data imported', 'success')
        window.location.reload()
      } catch {
        showToast('That file could not be imported', 'error')
      }
    }
    input.click()
  }

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-10 md:py-14">
      <h1 className="font-display text-3xl font-semibold tracking-tight mb-8">Settings</h1>

      <section className="card p-6 mb-6">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-base-400 mb-4 flex items-center gap-2">
          <User size={15} /> Account
        </h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">{user.displayName}</p>
            <p className="text-xs text-base-400 mt-0.5">
              Plan: {user.plan === 'free' ? 'Free (Guest)' : 'Pro'}
            </p>
          </div>
          <span className="text-xs font-mono text-base-400 bg-base-100 dark:bg-base-800 rounded-full px-3 py-1.5">
            id: {user.id}
          </span>
        </div>
        <p className="text-xs text-base-400 mt-4 leading-relaxed">
          You're browsing as a guest — no sign-up required. Sign-in via a real provider (Firebase, Supabase, etc.)
          can be added later without changing this screen.
        </p>
      </section>

      <section className="card p-6 mb-6">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-base-400 mb-4">
          Appearance
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setTheme('light')}
            className={`flex-1 flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
              theme === 'light' ? 'border-coral-500 text-coral-500' : 'border-base-200 dark:border-base-700'
            }`}
          >
            <Sun size={16} /> Light
          </button>
          <button
            onClick={() => setTheme('dark')}
            className={`flex-1 flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
              theme === 'dark' ? 'border-coral-500 text-coral-500' : 'border-base-200 dark:border-base-700'
            }`}
          >
            <Moon size={16} /> Dark
          </button>
        </div>
      </section>

      <section className="card p-6">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-base-400 mb-4">
          Your data
        </h2>
        <p className="text-sm text-base-400 mb-4">
          {history.length} saved generation{history.length === 1 ? '' : 's'} stored locally on this device.
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          <button
            onClick={handleImportClick}
            className="inline-flex items-center gap-1.5 text-sm font-medium rounded-full border border-base-200 dark:border-base-700 px-4 py-2.5 hover:border-coral-500"
          >
            <Upload size={14} /> Import JSON
          </button>
          <button
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 text-sm font-medium rounded-full border border-base-200 dark:border-base-700 px-4 py-2.5 hover:border-coral-500"
          >
            <Download size={14} /> Export JSON
          </button>
        </div>

        <div className="pt-4 border-t border-base-200 dark:border-base-700">
          {confirmClear ? (
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <AlertTriangle size={16} className="text-red-500 shrink-0" />
              <span>Delete everything stored on this device? This can't be undone.</span>
              <button
                onClick={async () => {
                  await clearHistory()
                  setConfirmClear(false)
                  showToast('All local data cleared', 'info')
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
            <button
              onClick={() => setConfirmClear(true)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-red-500 hover:underline"
            >
              <Trash2 size={14} /> Clear all local data
            </button>
          )}
        </div>
      </section>
    </div>
  )
}
