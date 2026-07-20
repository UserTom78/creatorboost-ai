import { Link } from 'react-router-dom'
import * as Icons from 'lucide-react'
import { Lock, type LucideIcon } from 'lucide-react'
import type { ToolDefinition } from '@/types/content'

export function ToolCard({ tool }: { tool: ToolDefinition }) {
  const Icon = (Icons as unknown as Record<string, LucideIcon>)[tool.icon] ?? Icons.Sparkles
  const accentBg = tool.accent === 'coral' ? 'bg-coral-500/10 text-coral-500' : 'bg-violet-500/10 text-violet-500'

  const content = (
    <div className="card p-5 h-full flex flex-col gap-3 transition-transform hover:-translate-y-0.5 hover:shadow-glow group">
      <div className="flex items-start justify-between">
        <div className={`rounded-xl p-2.5 ${accentBg}`}>
          <Icon size={20} />
        </div>
        {!tool.available && (
          <span className="flex items-center gap-1 text-[10px] uppercase tracking-wide text-base-400 bg-base-100 dark:bg-base-700 rounded-full px-2 py-1">
            <Lock size={10} /> Soon
          </span>
        )}
      </div>
      <div>
        <h3 className="font-display font-semibold text-base-900 dark:text-white">{tool.name}</h3>
        <p className="text-sm text-base-400 mt-1 leading-relaxed">{tool.description}</p>
      </div>
    </div>
  )

  if (!tool.available) {
    return <div className="opacity-60 cursor-not-allowed">{content}</div>
  }

  return (
    <Link to={`/tools/${tool.id}`} className="block h-full">
      {content}
    </Link>
  )
}
