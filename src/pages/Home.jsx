import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShieldCheck, ClipboardList, MapPin, Award, Star } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import CTABand from '../components/CTABand.jsx'
import PhotoMarquee from '../components/PhotoMarquee.jsx'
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

// Photo marquee pulls the after-shot from every gallery item — real jobs, not filler.
const marqueeImages = galleryItems.map((item) => ({ src: item.afterImage, alt: item.caption }))

// Hand-picked spread of 8 jobs across categories for the bento showcase grid.
const BENTO_IDS = [1, 9, 4, 12, 2, 14, 7, 3]
const bentoWork = BENTO_IDS.map((id) => galleryItems.find((item) => item.id === id)).filter(
  Boolean,
)

// Matches bentoWork by index — first tile is the large 2x2 feature.
const BENTO_SPANS = [
  'sm:col-span-2 sm:row-span-2',
  '',
  '',
  '',
  '',
  'sm:col-span-2',
  '',
  '',
]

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
  return (
    <div>
      {/* 1. Hero — real job-site photo background */}
      <section className="relative flex min-h-[calc(100svh-3.5rem)] items-center overflow-hidden sm:min-h-[calc(100svh-4rem)]">
        <img
          src="/gallery/exterior-modern-1.jpg"
          alt="Recently completed exterior repaint of a modern OKC-metro home"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/70 to-charcoal/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
        <div className="container-site relative py-16 sm:py-24">
          <motion.div
            className="max-w-2xl"
            initial="hidden"
            animate="visible"
            variants={heroStagger}
          >
            <motion.h1 variants={fadeUp} className="text-3xl leading-tight text-cream sm:text-5xl lg:text-6xl">
              Trusted Painting &amp; Remodeling in{' '}
              <span className="text-yellow">The Edmond Area</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-5 text-base text-cream/85 sm:mt-6 sm:text-lg">
              From a fresh coat of paint to a full home renovation, Everlasting Paint &amp;
              Remodeling delivers quality craftsmanship, honest pricing, and a crew that
              treats your home like their own.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4">
              <Link
                to="/contact"
                className="inline-flex min-h-12 items-center justify-center rounded-md bg-yellow px-6 py-3 text-center font-semibold text-charcoal transition-colors hover:bg-yellow-light"
              >
                Get a Free Quote
              </Link>
              <Link
                to="/gallery"
                className="inline-flex min-h-12 items-center justify-center rounded-md border-2 border-cream/70 px-6 py-3 text-center font-semibold text-cream transition-colors hover:border-cream hover:bg-cream/10"
              >
                See Our Work
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. Photo marquee — every recent job, scrolling by, right under the hero */}
      <PhotoMarquee images={marqueeImages} />

      {/* 3. Featured Work — bento showcase grid */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-site">
          <Reveal>
            <SectionHeading
              eyebrow="Recent projects"
              title="Featured Work"
              subtitle="A look at some of our recent transformations around the Oklahoma City metro."
            />
          </Reveal>
          <Reveal className="mt-12 grid grid-cols-2 auto-rows-[110px] gap-3 sm:auto-rows-[160px] sm:grid-cols-4 sm:gap-4 lg:auto-rows-[190px]">
            {bentoWork.map((item, index) => (
              <Link
                key={item.id}
                to="/gallery"
                className={`group relative block overflow-hidden rounded-xl bg-red/10 ${BENTO_SPANS[index] ?? ''}`}
              >
                <img
                  src={item.afterImage}
                  alt={item.caption}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-charcoal/85 via-charcoal/10 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:p-4">
                  <p className="text-xs font-medium text-cream sm:text-sm">{item.caption}</p>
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

      {/* 4. Services preview */}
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

      {/* 5. Why Everlasting */}
      <section className="py-20 sm:py-24">
        <div className="container-site">
          <Reveal>
            <SectionHeading
              eyebrow="Why choose us"
              title="Why Everlasting"
              subtitle="Founded in 2023 — a local crew built on quality craftsmanship, honest pricing, and homes treated like our own."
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

      {/* 6. Testimonials */}
      <section className="bg-red py-20 sm:py-24">
        <div className="container-site">
          <Reveal>
            <SectionHeading dark eyebrow="Testimonials" title="What Homeowners Are Saying" />
          </Reveal>
          <Reveal className="mx-auto mt-12 grid max-w-2xl gap-6 lg:max-w-none lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="rounded-xl bg-cream p-6 shadow-md sm:p-8">
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={18} className="fill-yellow text-yellow" />
                  ))}
                </div>
                <p className="mt-4 text-base leading-relaxed text-charcoal">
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

      {/* 7. Final CTA band */}
      <CTABand />
    </div>
  )
}

export default Home
