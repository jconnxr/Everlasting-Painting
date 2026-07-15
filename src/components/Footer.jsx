import { Link } from 'react-router-dom'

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
          <p className="font-display text-lg font-bold">
            Everlasting <span className="text-yellow">Paint &amp; Remodeling</span>
          </p>
          <p className="mt-2 text-sm text-cream/80">
            Painting &amp; Remodeling — OKC Metro
          </p>
          <p className="mt-4 text-sm text-cream/80">
            Proudly serving the Oklahoma City metro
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
          {/* [FILLER — replace with real contact info] */}
          <ul className="mt-3 space-y-2 text-sm text-cream/80">
            <li>
              <a href="tel:+14055550123" className="transition-colors hover:text-yellow-light">
                (405) 555-0123
              </a>
            </li>
            <li>
              <a
                href="mailto:info@everlastingpaintok.com"
                className="transition-colors hover:text-yellow-light"
              >
                info@everlastingpaintok.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-site py-4">
          <p className="text-xs text-cream/75">
            &copy; {year} Everlasting Paint &amp; Remodeling LLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
