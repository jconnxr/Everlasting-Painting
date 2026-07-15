import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShieldCheck, ClipboardList, MapPin, Award, Star } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import CTABand from '../components/CTABand.jsx'
import services from '../data/services.js'
import galleryItems from '../data/gallery.js'
import testimonials from '../data/testimonials.js'

const heroStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

function Reveal({ children, className }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={fadeUp}
    >
      {children}
    </motion.div>
  )
}

const FEATURES = [
  {
    icon: ShieldCheck,
    label: 'Licensed & Insured',
    description: 'Fully licensed and insured for your peace of mind.',
  },
  {
    icon: ClipboardList,
    label: 'Free Estimates',
    description: 'Clear, no-obligation quotes before any work begins.',
  },
  {
    icon: MapPin,
    label: 'OKC Metro Local',
    description: 'A local crew that shows up on time, every time.',
  },
  {
    icon: Award,
    label: 'Quality Craftsmanship',
    description: 'Detailed prep and clean finishes that last for years.',
  },
]

function Home() {
  const featuredWork = galleryItems.slice(0, 4)

  return (
    <div>
      {/* 1. Hero */}
      {/* FILLER — replace with real job-site photo as the hero background image */}
      <section className="relative flex min-h-[calc(100svh-4rem)] items-center bg-gradient-to-br from-red via-red to-[#7d1414]">
        <div className="container-site py-24">
          <motion.div
            className="max-w-2xl"
            initial="hidden"
            animate="visible"
            variants={heroStagger}
          >
            <motion.h1 variants={fadeUp} className="text-4xl text-cream sm:text-5xl lg:text-6xl">
              Trusted Painting &amp; Remodeling in{' '}
              <span className="text-yellow">OKC Metro</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-6 text-lg text-cream/85">
              From a fresh coat of paint to a full home renovation, Everlasting Paint &amp;
              Remodeling delivers quality craftsmanship, honest pricing, and a crew that
              treats your home like their own.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="rounded-md bg-yellow px-6 py-3 font-semibold text-charcoal transition-colors hover:bg-yellow-light"
              >
                Get a Free Quote
              </Link>
              <Link
                to="/gallery"
                className="rounded-md border-2 border-cream/70 px-6 py-3 font-semibold text-cream transition-colors hover:border-cream hover:bg-cream/10"
              >
                See Our Work
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. Services preview */}
      <section className="py-20 sm:py-24">
        <div className="container-site">
          <Reveal>
            <SectionHeading
              eyebrow="What we do"
              title="Our Services"
              subtitle="Interior and exterior painting, remodeling, and everything in between — handled by one dependable local crew."
            />
          </Reveal>
          <Reveal className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </Reveal>
          <Reveal className="mt-12 text-center">
            <Link
              to="/services"
              className="font-semibold text-red underline-offset-4 transition-colors hover:text-red-light hover:underline"
            >
              View All Services →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 3. Featured Work preview */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-site">
          <Reveal>
            <SectionHeading
              eyebrow="Recent projects"
              title="Featured Work"
              subtitle="A look at some of our recent transformations around the Oklahoma City metro."
            />
          </Reveal>
          <Reveal className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredWork.map((item) => (
              <Link
                key={item.id}
                to="/gallery"
                className="group relative block aspect-[4/3] overflow-hidden rounded-xl bg-red/10"
              >
                <img
                  src={item.afterImage}
                  alt={item.caption}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="text-sm font-medium text-cream">{item.caption}</p>
                </div>
              </Link>
            ))}
          </Reveal>
          <Reveal className="mt-12 text-center">
            <Link
              to="/gallery"
              className="inline-block rounded-md bg-red px-6 py-3 font-semibold text-cream transition-colors hover:bg-red-light"
            >
              See Full Gallery
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 4. Why Everlasting */}
      <section className="py-20 sm:py-24">
        <div className="container-site">
          <Reveal>
            <SectionHeading
              eyebrow="Why choose us"
              title="Why Everlasting"
            />
          </Reveal>
          <Reveal className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature) => (
              <div key={feature.label} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red">
                  <feature.icon size={26} className="text-yellow" />
                </div>
                <h3 className="mt-4 text-base">{feature.label}</h3>
                <p className="mt-2 text-sm text-slate">{feature.description}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 5. Testimonials */}
      <section className="bg-red py-20 sm:py-24">
        <div className="container-site">
          <Reveal>
            <SectionHeading dark eyebrow="Testimonials" title="What Homeowners Are Saying" />
          </Reveal>
          <Reveal className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="rounded-xl bg-cream p-6 shadow-md">
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={18} className="fill-yellow text-yellow" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-charcoal">
                  “{testimonial.quote}”
                </p>
                <p className="mt-4 text-sm font-semibold text-red">
                  {testimonial.name}
                  <span className="ml-2 font-normal text-slate">{testimonial.location}</span>
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 6. Final CTA band */}
      <CTABand />
    </div>
  )
}

export default Home
