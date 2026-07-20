export default function Privacy() {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-14 md:py-20">
      <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-2">Privacy Policy</h1>
      <p className="text-sm text-base-400 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

      <div className="space-y-6 text-base-500 dark:text-base-300 leading-relaxed text-sm">
        <section>
          <h2 className="font-display text-lg font-semibold text-base-900 dark:text-white mb-2">
            What we store
          </h2>
          <p>
            CreatorBoost AI runs entirely in your browser. Generated titles, descriptions, hashtags, scripts,
            your favorites, and your theme preference are stored using your browser's local storage, on your
            own device. None of this is transmitted to, or stored on, any server we operate.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg font-semibold text-base-900 dark:text-white mb-2">
            Guest identifiers
          </h2>
          <p>
            A random guest ID is generated and stored locally so the app can recognize repeat visits on the
            same device and browser. This ID is not linked to any personal information and is not sent
            anywhere.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg font-semibold text-base-900 dark:text-white mb-2">
            Your control over your data
          </h2>
          <p>
            You can export your full history and favorites as a JSON file, import a previous export, or
            permanently clear all local data at any time from Settings. Clearing your browser's site data will
            also remove everything.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg font-semibold text-base-900 dark:text-white mb-2">
            Future changes
          </h2>
          <p>
            If an optional account system, cloud sync, or a connected AI provider is introduced later, this
            page will be updated to describe exactly what data leaves your device and why, before that feature
            is enabled.
          </p>
        </section>
      </div>
    </div>
  )
}
