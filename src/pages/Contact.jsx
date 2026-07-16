import { motion } from 'framer-motion'
import { Phone, MapPin, Clock, MessageCircle } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import BookingWizard from '../components/BookingWizard.jsx'
import {
  CONTACT_NOTE,
  HOURS,
  PHONE_DISPLAY,
  PHONE_SMS,
  PHONE_TEL,
} from '../data/contact.js'

const CONTACT_ITEMS = [
  {
    icon: Phone,
    label: 'Call',
    value: PHONE_DISPLAY,
    href: PHONE_TEL,
  },
  {
    icon: MessageCircle,
    label: 'Text',
    value: PHONE_DISPLAY,
    href: PHONE_SMS,
  },
  {
    icon: MapPin,
    label: 'Service Area',
    value: 'Proudly serving the OKC Metro',
  },
  {
    icon: Clock,
    label: 'Hours',
    value: HOURS,
  },
]

function ContactInfo() {
  return (
    <div className="flex h-full flex-col gap-6">
      <div className="rounded-xl bg-white p-5 shadow-md sm:p-8">
        <h2 className="text-xl">Contact Information</h2>
        <p className="mt-2 text-sm text-slate">{CONTACT_NOTE}</p>
        <ul className="mt-6 space-y-5">
          {CONTACT_ITEMS.map((item) => (
            <li key={item.label} className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red">
                <item.icon size={18} className="text-yellow" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-charcoal">{item.label}</p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="break-words text-sm text-slate transition-colors hover:text-red"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-sm text-slate">{item.value}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex min-h-40 flex-1 items-center justify-center rounded-xl bg-slate/15 p-8 text-center sm:p-10">
        <p className="text-sm font-medium text-slate">
          Map placeholder — embed Google Map once address is finalized
        </p>
      </div>
    </div>
  )
}

function Contact() {
  return (
    <div>
      {/* Page header band */}
      <section className="bg-red py-12 sm:py-20">
        <div className="container-site">
          <SectionHeading
            dark
            eyebrow="Contact"
            title="Book Your Free Estimate"
            subtitle="Tell us a bit about your project and how you'd like to be reached — it only takes a minute, and we'll follow up personally."
          />
        </div>
      </section>

      <section className="py-10 sm:py-20">
        <div className="container-site grid items-start gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="min-w-0"
          >
            <BookingWizard />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
            className="h-full min-w-0"
          >
            <ContactInfo />
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Contact
