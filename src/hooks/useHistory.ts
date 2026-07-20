import { useCallback, useEffect, useState } from 'react'
import { storage } from '@/services/storage'
import type { GenerationRecord } from '@/types/content'

export function useHistory() {
  const [history, setHistory] = useState<GenerationRecord[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    storage.getHistory().then((h) => {
      setHistory(h)
      setLoading(false)
    })
  }, [])

  const addRecord = useCallback(async (record: GenerationRecord) => {
    const next = await storage.addRecord(record)
    setHistory(next)
  }, [])

  const toggleFavorite = useCallback(async (id: string) => {
    const next = await storage.toggleFavorite(id)
    setHistory(next)
  }, [])

  const deleteRecord = useCallback(async (id: string) => {
    const next = await storage.deleteRecord(id)
    setHistory(next)
  }, [])

  const clearHistory = useCallback(async () => {
    await storage.clearHistory()
    setHistory([])
  }, [])

  return { history, loading, addRecord, toggleFavorite, deleteRecord, clearHistory }
}
