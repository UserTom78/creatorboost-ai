import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, WifiOff, ShieldCheck, Zap, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { Timeline } from '@/components/ui/Timeline'
import { ToolCard } from '@/components/ui/ToolCard'
import { CORE_TOOLS } from '@/constants/tools'

const PIPELINE_STEPS = ['Idea', 'Title', 'Description', 'Hashtags', 'Script', 'Publish']

const BENEFITS = [
  {
    icon: Zap,
    title: 'From blank page to upload-ready',
    body: 'Type one line about your video and get titles, a description, hashtags and a script draft in under a minute.'
  },
  {
    icon: WifiOff,
    title: 'Works without an account',
    body: 'Nothing to sign up for. Everything generates in your browser and saves to your device, even offline.'
  },
  {
    icon: ShieldCheck,
    title: 'Your drafts stay yours',
    body: 'History and favorites live in local storage on your device — never uploaded anywhere unless you export them.'
  }
]

const TESTIMONIALS = [
  {
    quote: 'I used to spend twenty minutes staring at the title field. Now I have six options before my coffee is ready.',
    name: 'Priya R.',
    role: 'Tech review channel, 40K subs'
  },
  {
    quote: 'The hashtag sets alone saved me from re-typing the same tags on every Shorts upload.',
    name: 'Marcus D.',
    role: 'Gaming Shorts creator'
  },
  {
    quote: "It's the first tool like this that didn't ask me to make an account before I could even try it.",
    name: 'Aiko T.',
    role: 'Cooking & lifestyle vlogger'
  }
]

const FAQ = [
  {
    q: 'Do I need to create an account?',
    a: "No. CreatorBoost AI works fully in guest mode — open the app and start generating. If you clear your browser data your local history clears with it, so export anything you want to keep."
  },
  {
    q: 'Where is my generated content stored?',
    a: 'In your browser\u2019s local storage, on your device only. Nothing is uploaded to a server. You can export your full history and favorites as a JSON file at any time from Settings.'
  },
  {
    q: 'Does it work offline?',
    a: "Yes. CreatorBoost AI is installable as a PWA and the generators run entirely client-side, so titles, descriptions, hashtags and scripts all work without a connection."
  },
  {
    q: 'Is there a paid plan?',
    a: 'Not yet. The free, guest version is fully usable today. A subscription tier with higher usage limits and more tools is architected for a future release — see Pricing for what\u2019s planned.'
  }
]

export default function Landing() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-record-soft pointer-events-none" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-16 pb-20 md:pt-24 md:pb-28 relative">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-base-900/5 dark:bg-white/5 px-3 py-1 text-xs font-mono uppercase tracking-widest text-coral-600 dark:text-coral-400">
              <span className="h-1.5 w-1.5 rounded-full bg-coral-500 animate-pulse" /> Now recording ideas
            </span>
            <h1 className="mt-5 font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.05]">
              Everything you write before you hit <span className="text-coral-500">publish.</span>
            </h1>
            <p className="mt-5 text-base-500 text-lg leading-relaxed max-w-xl">
              Titles, descriptions, hashtags and scripts, generated from one line about your video.
              No account, no upload, no waiting on quota — it runs right in your browser.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-full btn-gradient px-6 py-3.5 text-sm font-medium"
              >
                Start creating, free <ArrowRight size={16} />
              </Link>
              <Link
                to="/features"
                className="inline-flex items-center gap-2 rounded-full border border-base-300 dark:border-base-600 px-6 py-3.5 text-sm font-medium hover:border-coral-500 transition-colors"
              >
                See every tool
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-16 card p-6 sm:p-8"
          >
            <p className="text-xs font-mono uppercase tracking-widest text-base-400 mb-5">
              Your upload pipeline
            </p>
            <Timeline steps={PIPELINE_STEPS} ambient />
          </motion.div>
        </div>
      </section>

      {/* Tool showcase */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-20">
        <div className="flex items-end justify-between mb-8 flex-wrap gap-3">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
              Four tools, working today
            </h2>
            <p className="text-base-400 mt-2 max-w-lg">
              Twelve more are on the roadmap — the architecture is already built for them.
            </p>
          </div>
          <Link to="/features" className="text-sm font-medium text-coral-600 dark:text-coral-400 hover:underline">
            View the full toolkit →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_TOOLS.filter((t) => t.available).map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-20 border-t border-base-200 dark:border-base-700">
        <div className="grid gap-8 md:grid-cols-3">
          {BENEFITS.map((b) => (
            <div key={b.title}>
              <div className="inline-flex rounded-xl bg-coral-500/10 text-coral-500 p-3 mb-4">
                <b.icon size={20} />
              </div>
              <h3 className="font-display font-semibold text-lg">{b.title}</h3>
              <p className="text-base-400 mt-2 leading-relaxed text-sm">{b.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-20 border-t border-base-200 dark:border-base-700">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight mb-8">
          Creators using it in production
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="card p-6 flex flex-col justify-between">
              <p className="text-sm leading-relaxed text-base-600 dark:text-base-200">"{t.quote}"</p>
              <div className="mt-5 text-sm">
                <p className="font-medium">{t.name}</p>
                <p className="text-base-400">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-base-400 mt-4">Illustrative examples — swap in real creator feedback as it comes in.</p>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 py-16 md:py-20 border-t border-base-200 dark:border-base-700">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight mb-8">
          Frequently asked
        </h2>
        <div className="space-y-2">
          {FAQ.map((item) => (
            <FaqItem key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-24 border-t border-base-200 dark:border-base-700">
        <div className="card p-8 md:p-12 text-center bg-gradient-record-soft">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
            Free today. Built to grow with you.
          </h2>
          <p className="text-base-400 mt-3 max-w-lg mx-auto">
            Guest mode has no paywall. See what a future Pro plan is expected to unlock.
          </p>
          <Link
            to="/pricing"
            className="mt-6 inline-flex items-center gap-2 rounded-full btn-gradient px-6 py-3 text-sm font-medium"
          >
            View pricing <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="card overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-5 py-4 text-left"
        aria-expanded={open}
      >
        <span className="font-medium text-sm sm:text-base">{q}</span>
        <ChevronDown size={18} className={`text-base-400 transition-transform shrink-0 ml-3 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <p className="px-5 pb-4 text-sm text-base-400 leading-relaxed">{a}</p>}
    </div>
  )
}
