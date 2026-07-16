import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { icons } from 'lucide-react'
import {
  Phone,
  MessageCircle,
  Mail,
  Camera,
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  CalendarClock,
} from 'lucide-react'
import services from '../data/services.js'

// FILLER — wire up real submission (e.g. Formspree/EmailJS/backend endpoint).
// FILLER — once Jorge's own Calendly account is connected, swap the final
// "request a time" step for a live Calendly time-slot picker embedded here.

const STEPS = ['Project', 'Timeline & Budget', 'Your Info', 'Review']

const TIMELINE_OPTIONS = [
  { id: 'asap', label: 'ASAP', description: 'Ready to start right away' },
  { id: '2weeks', label: 'Within 2 weeks', description: 'Somewhat soon' },
  { id: '1-3months', label: '1–3 months', description: 'Planning ahead' },
  { id: 'exploring', label: 'Just exploring', description: 'No rush yet' },
]

const BUDGET_OPTIONS = [
  { id: 'under-2500', label: 'Under $2,500' },
  { id: '2500-7500', label: '$2,500 – $7,500' },
  { id: '7500-20000', label: '$7,500 – $20,000' },
  { id: '20000-plus', label: '$20,000+' },
  { id: 'not-sure', label: 'Not sure yet' },
]

const CONTACT_METHOD_OPTIONS = [
  { id: 'call', label: 'Call me', icon: Phone },
  { id: 'text', label: 'Text me', icon: MessageCircle },
  { id: 'email', label: 'Email me', icon: Mail },
]

const BEST_TIME_OPTIONS = [
  { id: 'morning', label: 'Morning' },
  { id: 'afternoon', label: 'Afternoon' },
  { id: 'evening', label: 'Evening' },
  { id: 'anytime', label: 'Anytime' },
]

const initialForm = {
  serviceIds: [],
  scopeNote: '',
  timeline: '',
  budget: '',
  name: '',
  phone: '',
  email: '',
  contactMethod: 'call',
  bestTime: 'anytime',
  details: '',
  photos: [],
}

const inputClasses =
  'w-full rounded-md border border-slate/30 bg-white px-4 py-3 text-base text-charcoal placeholder:text-slate/60 outline-none transition-colors focus:border-red focus:ring-2 focus:ring-red/15'

function ChipButton({ active, onClick, children, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-lg border-2 px-4 py-3 text-left text-sm font-medium transition-colors ${
        active
          ? 'border-red bg-red/5 text-red'
          : 'border-slate/25 text-charcoal hover:border-red/40'
      } ${className}`}
    >
      {children}
    </button>
  )
}

function StepIndicator({ step }) {
  return (
    <div className="mb-6 sm:mb-8">
      <div className="flex items-center justify-between">
        {STEPS.map((label, index) => (
          <div key={label} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition-colors ${
                  index <= step ? 'bg-red text-cream' : 'bg-slate/15 text-slate'
                }`}
              >
                {index < step ? <CheckCircle size={16} /> : index + 1}
              </div>
              <span
                className={`hidden max-w-[4.5rem] text-center text-[11px] font-medium leading-tight sm:block ${
                  index <= step ? 'text-red' : 'text-slate'
                }`}
              >
                {label}
              </span>
            </div>
            {index < STEPS.length - 1 && (
              <div className="mx-1.5 h-0.5 flex-1 overflow-hidden rounded-full bg-slate/15 sm:mx-2">
                <motion.div
                  className="h-full bg-red"
                  initial={false}
                  animate={{ width: index < step ? '100%' : '0%' }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
      <p className="mt-3 text-center text-xs font-semibold uppercase tracking-wide text-red sm:hidden">
        Step {step + 1} of {STEPS.length} — {STEPS[step]}
      </p>
    </div>
  )
}

function BookingWizard() {
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  function update(patch) {
    setForm((current) => ({ ...current, ...patch }))
  }

  function toggleService(id) {
    setForm((current) => ({
      ...current,
      serviceIds: current.serviceIds.includes(id)
        ? current.serviceIds.filter((serviceId) => serviceId !== id)
        : [...current.serviceIds, id],
    }))
  }

  function handlePhotos(event) {
    const files = Array.from(event.target.files || [])
    setForm((current) => ({ ...current, photos: [...current.photos, ...files].slice(0, 4) }))
    event.target.value = ''
  }

  function removePhoto(index) {
    setForm((current) => ({
      ...current,
      photos: current.photos.filter((_, photoIndex) => photoIndex !== index),
    }))
  }

  const canProceed = [
    form.serviceIds.length > 0,
    true,
    form.name.trim() !== '' && (form.phone.trim() !== '' || form.email.trim() !== ''),
    true,
  ][step]

  function goNext() {
    if (!canProceed) return
    setDirection(1)
    setStep((current) => Math.min(current + 1, STEPS.length - 1))
  }

  function goBack() {
    setDirection(-1)
    setStep((current) => Math.max(current - 1, 0))
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!canProceed) return
    setSubmitted(true)
  }

  const selectedServiceNames = services
    .filter((service) => form.serviceIds.includes(service.id))
    .map((service) => service.title)

  if (submitted) {
    const methodVerb = { call: 'call', text: 'text', email: 'email' }[form.contactMethod]
    const timePhrase =
      form.bestTime !== 'anytime' ? ` in the ${form.bestTime}` : ' at a time that works'

    return (
      <div className="flex h-full flex-col items-center justify-center rounded-xl bg-white p-6 text-center shadow-md sm:p-10">
        <CheckCircle size={48} className="text-red" />
        <h2 className="mt-4 text-2xl">Thanks, {form.name.split(' ')[0] || 'there'}!</h2>
        <p className="mt-2 text-slate">
          We&apos;ve got your {selectedServiceNames.join(', ').toLowerCase() || 'project'}{' '}
          details. We&apos;ll {methodVerb} you{timePhrase} within one business day to line up
          your free estimate.
        </p>
        <div className="mt-6 flex items-start gap-2 rounded-lg bg-cream px-4 py-3 text-left text-xs text-slate sm:items-center sm:text-center">
          <CalendarClock size={16} className="mt-0.5 shrink-0 text-red sm:mt-0" />
          Prefer to pick your own time? Live self-scheduling is coming soon.
        </div>
      </div>
    )
  }

  const slideVariants = {
    enter: (dir) => ({ opacity: 0, x: dir > 0 ? 24 : -24 }),
    center: { opacity: 1, x: 0 },
    exit: (dir) => ({ opacity: 0, x: dir > 0 ? -24 : 24 }),
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl bg-white p-4 shadow-md sm:p-6 md:p-8"
    >
      <StepIndicator step={step} />

      <AnimatePresence mode="wait" custom={direction} initial={false}>
        <motion.div
          key={step}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.25, ease: 'easeOut' }}
        >
          {step === 0 && (
            <div>
              <h2 className="text-lg font-semibold text-charcoal">
                What do you need done?
              </h2>
              <p className="mt-1 text-sm text-slate">Pick everything that applies.</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {services.map((service) => {
                  const Icon = icons[service.icon]
                  const active = form.serviceIds.includes(service.id)
                  return (
                    <ChipButton
                      key={service.id}
                      active={active}
                      onClick={() => toggleService(service.id)}
                      className="flex items-center gap-3"
                    >
                      {Icon && (
                        <Icon
                          size={18}
                          className={active ? 'text-red' : 'text-slate'}
                        />
                      )}
                      {service.title}
                    </ChipButton>
                  )
                })}
              </div>
              <div className="mt-5">
                <label
                  htmlFor="scopeNote"
                  className="mb-1.5 block text-sm font-medium text-charcoal"
                >
                  Anything about the space? (optional)
                </label>
                <textarea
                  id="scopeNote"
                  rows={3}
                  placeholder="e.g. 3 bedrooms, two-story exterior, kitchen cabinets only…"
                  className={inputClasses}
                  value={form.scopeNote}
                  onChange={(event) => update({ scopeNote: event.target.value })}
                />
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <h2 className="text-lg font-semibold text-charcoal">
                When are you hoping to start?
              </h2>
              <p className="mt-1 text-sm text-slate">Both of these are optional.</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {TIMELINE_OPTIONS.map((option) => (
                  <ChipButton
                    key={option.id}
                    active={form.timeline === option.id}
                    onClick={() =>
                      update({ timeline: form.timeline === option.id ? '' : option.id })
                    }
                  >
                    <span className="block">{option.label}</span>
                    <span className="mt-0.5 block text-xs font-normal text-slate">
                      {option.description}
                    </span>
                  </ChipButton>
                ))}
              </div>

              <h3 className="mt-8 text-sm font-semibold text-charcoal">
                Rough budget range
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {BUDGET_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() =>
                      update({ budget: form.budget === option.id ? '' : option.id })
                    }
                    className={`rounded-full border-2 px-4 py-2 text-xs font-semibold transition-colors ${
                      form.budget === option.id
                        ? 'border-red bg-red text-cream'
                        : 'border-slate/25 text-charcoal hover:border-red/40'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-lg font-semibold text-charcoal">How should we reach you?</h2>
              <p className="mt-1 text-sm text-slate">
                Name and at least one way to contact you.
              </p>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-charcoal">
                    Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    className={inputClasses}
                    value={form.name}
                    onChange={(event) => update({ name: event.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-charcoal">
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="(405) 600-2603"
                    className={inputClasses}
                    value={form.phone}
                    onChange={(event) => update({ phone: event.target.value })}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-charcoal">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className={inputClasses}
                    value={form.email}
                    onChange={(event) => update({ email: event.target.value })}
                  />
                </div>
              </div>

              <h3 className="mt-8 text-sm font-semibold text-charcoal">Preferred contact</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {CONTACT_METHOD_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => update({ contactMethod: option.id })}
                    className={`inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 text-xs font-semibold transition-colors ${
                      form.contactMethod === option.id
                        ? 'border-red bg-red text-cream'
                        : 'border-slate/25 text-charcoal hover:border-red/40'
                    }`}
                  >
                    <option.icon size={14} />
                    {option.label}
                  </button>
                ))}
              </div>

              <h3 className="mt-6 text-sm font-semibold text-charcoal">Best time to reach you</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {BEST_TIME_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => update({ bestTime: option.id })}
                    className={`rounded-full border-2 px-4 py-2 text-xs font-semibold transition-colors ${
                      form.bestTime === option.id
                        ? 'border-red bg-red text-cream'
                        : 'border-slate/25 text-charcoal hover:border-red/40'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-lg font-semibold text-charcoal">Anything else?</h2>
              <p className="mt-1 text-sm text-slate">
                Add project details or a photo, then review below.
              </p>

              <div className="mt-5">
                <label htmlFor="details" className="mb-1.5 block text-sm font-medium text-charcoal">
                  Project details (optional)
                </label>
                <textarea
                  id="details"
                  rows={4}
                  placeholder="Anything that would help us prepare an accurate estimate."
                  className={inputClasses}
                  value={form.details}
                  onChange={(event) => update({ details: event.target.value })}
                />
              </div>

              <div className="mt-5">
                <span className="mb-1.5 block text-sm font-medium text-charcoal">
                  Photos of the space (optional)
                </span>
                <div className="flex flex-wrap gap-3">
                  {form.photos.map((photo, index) => (
                    <div
                      key={`${photo.name}-${index}`}
                      className="relative h-20 w-20 overflow-hidden rounded-lg border border-slate/25"
                    >
                      <img
                        src={URL.createObjectURL(photo)}
                        alt={`Upload ${index + 1}`}
                        className="h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removePhoto(index)}
                        aria-label="Remove photo"
                        className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-charcoal/70 text-cream"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                  {form.photos.length < 4 && (
                    <label
                      htmlFor="photos"
                      className="flex h-20 w-20 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-slate/30 text-slate transition-colors hover:border-red/40 hover:text-red"
                    >
                      <Camera size={18} />
                      <span className="text-[10px] font-medium">Add</span>
                      <input
                        id="photos"
                        type="file"
                        accept="image/*"
                        capture="environment"
                        multiple
                        className="hidden"
                        onChange={handlePhotos}
                      />
                    </label>
                  )}
                </div>
              </div>

              <div className="mt-8 rounded-lg bg-cream p-4">
                <h3 className="text-sm font-semibold text-charcoal">Quick review</h3>
                <dl className="mt-3 space-y-1.5 text-sm text-slate">
                  <div className="flex flex-wrap gap-x-1.5">
                    <dt className="font-medium text-charcoal">Project:</dt>
                    <dd>{selectedServiceNames.join(', ') || '—'}</dd>
                  </div>
                  <div className="flex flex-wrap gap-x-1.5">
                    <dt className="font-medium text-charcoal">Timeline:</dt>
                    <dd>
                      {TIMELINE_OPTIONS.find((option) => option.id === form.timeline)?.label ||
                        'Not specified'}
                    </dd>
                  </div>
                  <div className="flex flex-wrap gap-x-1.5">
                    <dt className="font-medium text-charcoal">Budget:</dt>
                    <dd>
                      {BUDGET_OPTIONS.find((option) => option.id === form.budget)?.label ||
                        'Not specified'}
                    </dd>
                  </div>
                  <div className="flex flex-wrap gap-x-1.5">
                    <dt className="font-medium text-charcoal">Contact:</dt>
                    <dd>
                      {form.name || '—'}
                      {form.phone && ` · ${form.phone}`}
                      {form.email && ` · ${form.email}`}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <button
          type="button"
          onClick={goBack}
          disabled={step === 0}
          className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-md px-4 py-3 text-sm font-semibold text-slate transition-colors hover:text-red disabled:pointer-events-none disabled:hidden sm:disabled:inline-flex sm:disabled:opacity-0"
        >
          <ChevronLeft size={16} />
          Back
        </button>

        {step < STEPS.length - 1 ? (
          <button
            type="button"
            onClick={goNext}
            disabled={!canProceed}
            className="inline-flex min-h-12 w-full items-center justify-center gap-1.5 rounded-md bg-yellow px-6 py-3 font-semibold text-charcoal transition-colors hover:bg-yellow-light disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
          >
            Next
            <ChevronRight size={16} />
          </button>
        ) : (
          <button
            type="submit"
            className="min-h-12 w-full rounded-md bg-yellow px-5 py-3 text-center font-semibold text-charcoal transition-colors hover:bg-yellow-light sm:w-auto sm:px-6"
          >
            <span className="sm:hidden">Request Free Estimate</span>
            <span className="hidden sm:inline">Request My Free Estimate</span>
          </button>
        )}
      </div>
    </form>
  )
}

export default BookingWizard
