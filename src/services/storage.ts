import type { ExportedData, GenerationRecord } from '@/types/content'

/**
 * Storage abstraction.
 *
 * Today this is backed by localStorage (synchronous, simple, fine for
 * plain-text generations). If usage outgrows localStorage's ~5MB limit,
 * swap the implementation for an IndexedDB-backed one (e.g. via `idb`)
 * without changing any calling code, since every method here is already
 * async-shaped.
 */

const KEYS = {
  history: 'cb_history_v1',
  theme: 'cb_theme_v1',
  onboarded: 'cb_onboarded_v1'
} as const

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function writeJSON<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (err) {
    // Quota exceeded or storage disabled (private browsing). Fail soft.
    console.warn(`[storage] could not persist "${key}"`, err)
  }
}

export const storage = {
  async getHistory(): Promise<GenerationRecord[]> {
    return readJSON<GenerationRecord[]>(KEYS.history, [])
  },

  async addRecord(record: GenerationRecord): Promise<GenerationRecord[]> {
    const history = await storage.getHistory()
    const next = [record, ...history].slice(0, 500) // cap local history
    writeJSON(KEYS.history, next)
    return next
  },

  async toggleFavorite(id: string): Promise<GenerationRecord[]> {
    const history = await storage.getHistory()
    const next = history.map((r) => (r.id === id ? { ...r, favorite: !r.favorite } : r))
    writeJSON(KEYS.history, next)
    return next
  },

  async deleteRecord(id: string): Promise<GenerationRecord[]> {
    const history = await storage.getHistory()
    const next = history.filter((r) => r.id !== id)
    writeJSON(KEYS.history, next)
    return next
  },

  async clearHistory(): Promise<void> {
    writeJSON(KEYS.history, [])
  },

  async exportData(): Promise<ExportedData> {
    const history = await storage.getHistory()
    return { version: 1, exportedAt: new Date().toISOString(), history }
  },

  async importData(data: ExportedData): Promise<GenerationRecord[]> {
    const existing = await storage.getHistory()
    const existingIds = new Set(existing.map((r) => r.id))
    const merged = [...data.history.filter((r) => !existingIds.has(r.id)), ...existing]
    writeJSON(KEYS.history, merged)
    return merged
  },

  getTheme(): 'light' | 'dark' | null {
    return readJSON<'light' | 'dark' | null>(KEYS.theme, null)
  },

  setTheme(theme: 'light' | 'dark'): void {
    writeJSON(KEYS.theme, theme)
  },

  hasOnboarded(): boolean {
    return readJSON<boolean>(KEYS.onboarded, false)
  },

  setOnboarded(): void {
    writeJSON(KEYS.onboarded, true)
  }
}
