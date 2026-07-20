export function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex items-center gap-3 text-base-400">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral-500 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-coral-500" />
        </span>
        <span className="font-mono text-xs uppercase tracking-widest">Loading</span>
      </div>
    </div>
  )
}
