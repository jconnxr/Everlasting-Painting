import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
]

function desktopLinkClass({ isActive }) {
  return [
    'relative py-1 text-sm font-medium transition-colors hover:text-yellow-light',
    isActive
      ? 'text-yellow after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-yellow'
      : 'text-cream',
  ].join(' ')
}

function mobileLinkClass({ isActive }) {
  return [
    'block py-3 text-2xl font-display font-semibold transition-colors',
    isActive ? 'text-yellow' : 'text-cream hover:text-yellow-light',
  ].join(' ')
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-red text-cream shadow-md pt-[env(safe-area-inset-top)]">
      <div className="container-site flex h-14 items-center justify-between gap-3 sm:h-16">
        <Link
          to="/"
          onClick={closeMenu}
          className="min-w-0 shrink transition-opacity hover:opacity-90"
        >
          <img
            src="/logo.png"
            alt="Everlasting Paint & Remodeling"
            className="h-11 w-auto rounded-md bg-white object-contain sm:h-12"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} className={desktopLinkClass} end={link.to === '/'}>
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="rounded-md bg-yellow px-4 py-2 text-sm font-semibold text-charcoal transition-colors hover:bg-yellow-light"
          >
            Get a Free Quote
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="rounded-md p-2 text-cream transition-colors hover:text-yellow lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            key={location.pathname}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden bg-red lg:hidden"
          >
            <div className="container-site flex flex-col pb-6 pt-2">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={mobileLinkClass}
                  end={link.to === '/'}
                  onClick={closeMenu}
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                onClick={closeMenu}
                className="mt-4 rounded-md bg-yellow px-4 py-3 text-center font-semibold text-charcoal transition-colors hover:bg-yellow-light"
              >
                Get a Free Quote
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
