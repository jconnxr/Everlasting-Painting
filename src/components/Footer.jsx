import { Link } from 'react-router-dom'
import { PHONE_DISPLAY, PHONE_SMS, PHONE_TEL, HOURS } from '../data/contact.js'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
]

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-red text-cream">
      <div className="container-site grid gap-10 py-12 md:grid-cols-3">
        <div>
          <img
            src="/logo.png"
            alt="Everlasting Paint & Remodeling"
            className="h-24 w-auto rounded-lg bg-white object-contain"
          />
          <p className="mt-4 text-sm text-cream/80">
            Painting &amp; Remodeling — Edmond Area
          </p>
          <p className="mt-2 text-sm text-cream/80">
            Founded in 2023. Proudly serving the Edmond area and Oklahoma City metro.
          </p>
        </div>

        <div>
          <p className="font-display font-semibold text-yellow">Quick Links</p>
          <ul className="mt-3 space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-cream/80 transition-colors hover:text-yellow-light"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display font-semibold text-yellow">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-cream/80">
            <li>
              <a href={PHONE_TEL} className="transition-colors hover:text-yellow-light">
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={PHONE_SMS} className="transition-colors hover:text-yellow-light">
                Text us
              </a>
            </li>
            <li>{HOURS}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-site py-4">
          <p className="text-xs text-cream/75">
            &copy; {year === 2023 ? '2023' : `2023–${year}`} Everlasting Paint &amp; Remodeling LLC.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
