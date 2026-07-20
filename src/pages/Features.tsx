import { CORE_TOOLS, EXTRA_TOOLS } from '@/constants/tools'
import { ToolCard } from '@/components/ui/ToolCard'

export default function Features() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-20">
      <div className="max-w-2xl mb-12">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">The full toolkit</h1>
        <p className="text-base-400 mt-3 leading-relaxed">
          Six core tools cover everything on the upload screen. Ten more are scaffolded in the app's
          architecture and roll out as generators are written for them — no UI rework required.
        </p>
      </div>

      <h2 className="font-display text-xl font-semibold mb-4">Core tools</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-14">
        {CORE_TOOLS.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>

      <h2 className="font-display text-xl font-semibold mb-4">Extra tools on the roadmap</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {EXTRA_TOOLS.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    </div>
  )
}
