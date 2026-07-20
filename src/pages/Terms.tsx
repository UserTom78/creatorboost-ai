export default function Terms() {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-14 md:py-20">
      <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-2">Terms of Service</h1>
      <p className="text-sm text-base-400 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

      <div className="space-y-6 text-base-500 dark:text-base-300 leading-relaxed text-sm">
        <section>
          <h2 className="font-display text-lg font-semibold text-base-900 dark:text-white mb-2">Using the app</h2>
          <p>
            CreatorBoost AI is provided free of charge in guest mode, as-is, without warranty of any kind.
            Generated content (titles, descriptions, hashtags, scripts, and thumbnail ideas) is produced by
            local templates and is meant as a starting draft — review and edit it before publishing.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg font-semibold text-base-900 dark:text-white mb-2">Your content</h2>
          <p>
            Anything you type into the app and anything it generates for you is yours to use, edit, and publish
            however you like. We claim no ownership over it.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg font-semibold text-base-900 dark:text-white mb-2">Acceptable use</h2>
          <p>
            Don't use the app to generate content intended to mislead viewers, infringe on others' rights, or
            violate YouTube's Community Guidelines or Terms of Service.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg font-semibold text-base-900 dark:text-white mb-2">Changes</h2>
          <p>
            These terms may be updated as new features (accounts, billing, connected AI providers) are added.
            Continued use of the app after an update means you accept the revised terms.
          </p>
        </section>
      </div>
    </div>
  )
}
