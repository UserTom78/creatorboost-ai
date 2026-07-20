import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X, Play } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/history', label: 'History' },
  { to: '/pricing', label: 'Pricing' }
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-50 glass">
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display font-semibold text-lg" onClick={() => setOpen(false)}>
          <span className="grid place-items-center h-8 w-8 rounded-lg bg-gradient-record text-white">
            <Play size={16} fill="currentColor" />
          </span>
          CreatorBoost <span className="text-coral-500">AI</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-base-900 text-white dark:bg-white dark:text-base-900'
                    : 'text-base-500 hover:text-base-900 dark:hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="grid place-items-center h-9 w-9 rounded-full text-base-500 hover:bg-base-100 dark:hover:bg-base-800 transition-colors"
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link
            to="/dashboard"
            className="hidden sm:inline-flex btn-gradient rounded-full px-4 py-2 text-sm"
          >
            Open Dashboard
          </Link>
          <button
            className="md:hidden grid place-items-center h-9 w-9 rounded-full text-base-500 hover:bg-base-100 dark:hover:bg-base-800"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-base-200 dark:border-base-700"
          >
            <div className="flex flex-col p-4 gap-1">
              {LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-sm font-medium ${
                      isActive ? 'bg-base-900 text-white dark:bg-white dark:text-base-900' : 'text-base-600 dark:text-base-300'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
