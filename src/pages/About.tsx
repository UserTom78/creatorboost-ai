export default function About() {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-14 md:py-20">
      <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-6">About CreatorBoost AI</h1>
      <div className="space-y-4 text-base-500 dark:text-base-300 leading-relaxed">
        <p>
          CreatorBoost AI exists to remove the slowest part of publishing a video: everything that comes after
          the edit is done and before the upload button. Titles, descriptions, tags, and scripts all have to
          exist somewhere, and staring at an empty text field is not where a creator's time is best spent.
        </p>
        <p>
          The app runs entirely in your browser. There's no account wall, no file upload, and no server storing
          your drafts — your history and favorites live in local storage on your own device, and you can export
          or clear them at any time from Settings.
        </p>
        <p>
          It's built to grow: the tool catalog, authentication layer, and billing model are all designed as
          swappable modules, so new AI providers, a real sign-in flow, or a subscription tier can be added
          later without reshaping the app around them.
        </p>
      </div>
    </div>
  )
}
