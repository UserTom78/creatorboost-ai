import { useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useMutation } from '@tanstack/react-query'
import { Star, Trash2, Wand2 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import * as Icons from 'lucide-react'
import { getTool } from '@/constants/tools'
import { aiProvider } from '@/services/aiProvider'
import { useHistory } from '@/hooks/useHistory'
import { useToast } from '@/contexts/ToastContext'
import { Button } from '@/components/ui/Button'
import { CopyButton } from '@/components/ui/CopyButton'
import { ResultSkeletons } from '@/components/ui/Skeleton'
import { makeId } from '@/services/generators/shared'
import type { GeneratedItem, GenerationRecord } from '@/types/content'

const formSchema = z.object({
  input: z
    .string()
    .trim()
    .min(2, 'Give it at least a couple words to work with.')
    .max(200, 'Keep it under 200 characters — a topic, not a script.')
})
type FormValues = z.infer<typeof formSchema>

export default function ToolPage() {
  const { toolId } = useParams<{ toolId: string }>()
  const tool = getTool(toolId ?? '')
  const { addRecord, toggleFavorite } = useHistory()
  const { showToast } = useToast()
  const [items, setItems] = useState<GeneratedItem[] | null>(null)
  const [lastInput, setLastInput] = useState('')
  const [lastRecordId, setLastRecordId] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<FormValues>({ resolver: zodResolver(formSchema) })

  const mutation = useMutation({
    mutationFn: async (input: string) => {
      if (!tool) throw new Error('Unknown tool')
      return aiProvider.generate(tool.id, input)
    },
    onSuccess: async (result, input) => {
      setItems(result)
      setLastInput(input)
      const record: GenerationRecord = {
        id: makeId(),
        toolId: tool!.id,
        input,
        createdAt: new Date().toISOString(),
        items: result,
        favorite: false
      }
      setLastRecordId(record.id)
      await addRecord(record)
    },
    onError: () => {
      showToast('Generation failed — try again in a moment.', 'error')
    }
  })

  if (!tool) return <Navigate to="/dashboard" replace />

  if (!tool.available) {
    return (
      <div className="mx-auto max-w-2xl px-4 sm:px-6 py-20 text-center">
        <h1 className="font-display text-2xl font-semibold">{tool.name} is coming soon</h1>
        <p className="text-base-400 mt-3">
          The tool is registered in the app's architecture but doesn't have a generator wired up yet.
        </p>
      </div>
    )
  }

  const Icon = (Icons as unknown as Record<string, LucideIcon>)[tool.icon] ?? Icons.Sparkles

  const onSubmit = (values: FormValues) => mutation.mutate(values.input)

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10 md:py-14">
      <div className="flex items-center gap-3 mb-2">
        <div className={`rounded-xl p-2.5 ${tool.accent === 'coral' ? 'bg-coral-500/10 text-coral-500' : 'bg-violet-500/10 text-violet-500'}`}>
          <Icon size={20} />
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">{tool.name}</h1>
      </div>
      <p className="text-base-400 mb-8">{tool.description}</p>

      <form onSubmit={handleSubmit(onSubmit)} className="card p-5 sm:p-6 mb-8">
        <label htmlFor="input" className="block text-sm font-medium mb-2">
          What's the video about?
        </label>
        <textarea
          id="input"
          rows={3}
          placeholder="e.g. beginner budget home gym setup"
          className="w-full rounded-xl border border-base-200 dark:border-base-700 bg-transparent px-4 py-3 text-sm resize-none focus:border-coral-500 outline-none"
          {...register('input')}
        />
        {errors.input && <p className="text-xs text-red-500 mt-1.5">{errors.input.message}</p>}
        <div className="flex justify-end mt-4">
          <Button type="submit" loading={mutation.isPending}>
            <Wand2 size={16} /> Generate
          </Button>
        </div>
      </form>

      {mutation.isPending && <ResultSkeletons count={tool.id === 'hashtags' ? 4 : 3} />}

      {!mutation.isPending && items && (
        <div className="grid gap-3">
          {items.map((item) => (
            <ResultCard
              key={item.id}
              item={item}
              onFavorite={async () => {
                if (lastRecordId) {
                  await toggleFavorite(lastRecordId)
                  showToast('Saved to favorites', 'success')
                }
              }}
            />
          ))}
          <button
            onClick={() => mutation.mutate(lastInput)}
            className="text-sm font-medium text-base-500 hover:text-coral-500 self-start mt-1 inline-flex items-center gap-1.5"
          >
            <Wand2 size={14} /> Regenerate
          </button>
        </div>
      )}

      {!mutation.isPending && !items && (
        <div className="text-center py-16 text-base-400">
          <Trash2 size={24} className="mx-auto mb-3 opacity-40" />
          <p className="text-sm">Results will appear here — nothing generated yet.</p>
        </div>
      )}
    </div>
  )
}

function ResultCard({
  item,
  onFavorite
}: {
  item: GeneratedItem
  onFavorite: () => void
}) {
  const [saved, setSaved] = useState(false)
  return (
    <div className="card p-4 sm:p-5">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-mono uppercase tracking-widest text-base-400">{item.label}</span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setSaved((s) => !s)
              onFavorite()
            }}
            aria-label="Save to favorites"
            className={saved ? 'text-coral-500' : 'text-base-300 hover:text-coral-500'}
          >
            <Star size={16} fill={saved ? 'currentColor' : 'none'} />
          </button>
          <CopyButton text={item.text} id={item.id} />
        </div>
      </div>
      <p className="text-sm leading-relaxed whitespace-pre-wrap">{item.text}</p>
    </div>
  )
}
