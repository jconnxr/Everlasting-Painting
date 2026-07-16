import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, MapPin, Clock, CheckCircle, MessageCircle } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import services from '../data/services.js'
import {
  CONTACT_NOTE,
  HOURS,
  PHONE_DISPLAY,
  PHONE_SMS,
  PHONE_TEL,
} from '../data/contact.js'

const inputClasses =
  'w-full rounded-md border border-slate/30 bg-white px-4 py-3 text-sm text-charcoal placeholder:text-slate/60 outline-none transition-colors focus:border-red focus:ring-2 focus:ring-red/15'

function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  // FILLER — wire up real form submission (e.g. Formspree/EmailJS/backend endpoint) later
  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-xl bg-white p-10 text-center shadow-md">
        <CheckCircle size={48} className="text-red" />
        <h2 className="mt-4 text-2xl">Thanks for reaching out!</h2>
        <p className="mt-2 text-slate">
          We&apos;ve received your request and will get back to you within one business day
          with your free quote.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl bg-white p-6 shadow-md sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-charcoal">
            Name *
          </label>
          <input id="name" name="name" type="text" required placeholder="Your name" className={inputClasses} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-charcoal">
            Email *
          </label>
          <input id="email" name="email" type="email" required placeholder="you@example.com" className={inputClasses} />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-charcoal">
            Phone
          </label>
          <input id="phone" name="phone" type="tel" placeholder="(405) 600-2603" className={inputClasses} />
        </div>
        <div>
          <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-charcoal">
            Service Interested In *
          </label>
          <select id="service" name="service" required defaultValue="" className={inputClasses}>
            <option value="" disabled>
              Select a service
            </option>
            {services.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="Other">Other / Not sure</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="details" className="mb-1.5 block text-sm font-medium text-charcoal">
            Project Details *
          </label>
          <textarea
            id="details"
            name="details"
            required
            rows={5}
            placeholder="Tell us about your project — rooms, square footage, timeline, anything helpful."
            className={inputClasses}
          />
        </div>
      </div>
      <button
        type="submit"
        className="mt-6 w-full rounded-md bg-yellow px-6 py-3.5 font-semibold text-charcoal transition-colors hover:bg-yellow-light"
      >
        Request My Free Quote
      </button>
    </form>
  )
}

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
      <div className="rounded-xl bg-white p-6 shadow-md sm:p-8">
        <h2 className="text-xl">Contact Information</h2>
        <p className="mt-2 text-sm text-slate">{CONTACT_NOTE}</p>
        <ul className="mt-6 space-y-5">
          {CONTACT_ITEMS.map((item) => (
            <li key={item.label} className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red">
                <item.icon size={18} className="text-yellow" />
              </div>
              <div>
                <p className="text-sm font-semibold text-charcoal">{item.label}</p>
                {item.href ? (
                  <a href={item.href} className="text-sm text-slate transition-colors hover:text-red">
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

      <div className="flex flex-1 items-center justify-center rounded-xl bg-slate/15 p-10 text-center">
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
      <section className="bg-red py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            dark
            eyebrow="Contact"
            title="Get a Free Quote"
            subtitle="Call, text, or fill out the form below — we'll get back to you with a free, no-obligation estimate."
          />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-site grid items-start gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <ContactForm />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
            className="h-full"
          >
            <ContactInfo />
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Contact
