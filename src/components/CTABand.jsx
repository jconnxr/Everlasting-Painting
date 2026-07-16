import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MessageCircle, Phone } from 'lucide-react'
import { PHONE_DISPLAY, PHONE_SMS, PHONE_TEL } from '../data/contact.js'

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
            <h2 className="text-2xl text-charcoal sm:text-3xl">Ready to Start Your Project?</h2>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <a
                href={PHONE_TEL}
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-charcoal/80 transition-colors hover:text-charcoal"
              >
                <Phone size={18} />
                {PHONE_DISPLAY}
              </a>
              <a
                href={PHONE_SMS}
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-charcoal/80 transition-colors hover:text-charcoal"
              >
                <MessageCircle size={18} />
                Text us
              </a>
            </div>
          </div>
          <Link
            to="/contact"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-red px-8 py-4 font-semibold text-cream shadow-md transition-colors hover:bg-red-light sm:w-auto"
          >
            Get a Free Quote
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default CTABand
