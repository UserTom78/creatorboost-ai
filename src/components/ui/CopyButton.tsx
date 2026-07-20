import { Check, Copy } from 'lucide-react'
import { useClipboard } from '@/hooks/useClipboard'

export function CopyButton({ text, id }: { text: string; id: string }) {
  const { copy, copiedId } = useClipboard()
  const copied = copiedId === id

  return (
    <button
      onClick={() => copy(text, id)}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
        copied
          ? 'bg-coral-500/15 text-coral-600 dark:text-coral-300'
          : 'bg-base-100 dark:bg-base-700 text-base-600 dark:text-base-200 hover:bg-base-200 dark:hover:bg-base-600'
      }`}
      aria-label="Copy to clipboard"
    >
      {copied ? <Check size={14} /> : <Copy size={14} />}
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}
