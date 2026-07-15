import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Phone } from 'lucide-react'

function CTABand() {
  return (
    <section className="bg-yellow py-16">
      <div className="container-site">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-left"
        >
          <div>
            <h2 className="text-3xl text-charcoal">Ready to Start Your Project?</h2>
            <a
              href="tel:+14055550123"
              className="mt-2 inline-flex items-center gap-2 font-semibold text-charcoal/80 transition-colors hover:text-charcoal"
            >
              <Phone size={18} />
              (405) 555-0123
            </a>
          </div>
          <Link
            to="/contact"
            className="rounded-md bg-red px-8 py-4 font-semibold text-cream shadow-md transition-colors hover:bg-red-light"
          >
            Get a Free Quote
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default CTABand
