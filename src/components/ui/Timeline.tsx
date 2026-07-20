interface TimelineProps {
  steps: string[]
  activeIndex?: number
  ambient?: boolean
  className?: string
}

/**
 * The app's signature element: a video-editor-style timeline scrubber.
 * Chapter markers double as the content pipeline (Idea -> Title -> ... ->
 * Publish), so the "numbered sequence" here encodes something real: the
 * order a creator actually works in.
 */
export function Timeline({ steps, activeIndex = -1, ambient = false, className = '' }: TimelineProps) {
  const progressPct = activeIndex >= 0 ? ((activeIndex + 1) / steps.length) * 100 : 0

  return (
    <div className={`w-full ${className}`}>
      <div className="relative h-2 rounded-full bg-base-200 dark:bg-base-700 overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 bg-gradient-record rounded-full transition-all duration-700 ease-out"
          style={{ width: ambient ? '100%' : `${progressPct}%`, opacity: ambient ? 0.35 : 1 }}
        />
        {ambient && (
          <div className="absolute inset-y-0 w-8 bg-white/60 dark:bg-white/40 blur-sm animate-playhead" />
        )}
      </div>
      <div className="mt-3 flex justify-between">
        {steps.map((step, i) => {
          const isActive = i === activeIndex
          const isPast = i < activeIndex
          return (
            <div key={step} className="flex flex-col items-center gap-1.5" style={{ width: `${100 / steps.length}%` }}>
              <span
                className={`h-2 w-2 rounded-full transition-colors ${
                  isActive
                    ? 'bg-coral-500 ring-4 ring-coral-500/20'
                    : isPast
                      ? 'bg-violet-500'
                      : 'bg-base-300 dark:bg-base-600'
                }`}
              />
              <span
                className={`text-[10px] sm:text-xs text-center leading-tight ${
                  isActive ? 'text-base-900 dark:text-white font-medium' : 'text-base-400'
                }`}
              >
                {step}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
