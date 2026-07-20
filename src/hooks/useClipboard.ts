import { useState, useCallback } from 'react'
import { useToast } from '@/contexts/ToastContext'

export function useClipboard() {
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const { showToast } = useToast()

  const copy = useCallback(
    async (text: string, id: string) => {
      try {
        await navigator.clipboard.writeText(text)
        setCopiedId(id)
        showToast('Copied to clipboard', 'success')
        setTimeout(() => setCopiedId((current) => (current === id ? null : current)), 1800)
      } catch {
        showToast('Could not copy — select and copy manually', 'error')
      }
    },
    [showToast]
  )

  return { copy, copiedId }
}
