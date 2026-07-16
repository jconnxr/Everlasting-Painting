import { motion } from 'framer-motion'
import { icons } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import CTABand from '../components/CTABand.jsx'
import services from '../data/services.js'

function ServiceRow({ service, index }) {
  const Icon = icons[service.icon]
  const imageOnLeft = index % 2 === 1

  return (
    <motion.div
      initial={{ opacity: 0, x: imageOnLeft ? 48 : -48 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
    >
      <div className={imageOnLeft ? 'lg:order-2' : ''}>
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red">
          {Icon && <Icon size={26} className="text-yellow" />}
        </div>
        <h2 className="mt-5 text-2xl sm:text-3xl">{service.title}</h2>
        <p className="mt-4 leading-relaxed text-slate">{service.description}</p>
      </div>

      <div
        className={`overflow-hidden rounded-xl bg-red/10 shadow-md ${
          imageOnLeft ? 'lg:order-1' : ''
        }`}
      >
        <img
          src={service.image}
          alt={service.imageAlt}
          className="aspect-[4/3] h-full w-full object-cover"
          loading="lazy"
        />
      </div>
    </motion.div>
  )
}

function Services() {
  return (
    <div>
      {/* Page header band */}
      <section className="bg-red py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            dark
            eyebrow="What we do"
            title="Our Services"
            subtitle="Expert painting inside and out, plus full-service renovation — one crew handling your project from prep to final walkthrough."
          />
        </div>
      </section>

      {/* Full services list */}
      <section className="py-20 sm:py-24">
        <div className="container-site space-y-20 sm:space-y-24">
          {services.map((service, index) => (
            <ServiceRow key={service.id} service={service} index={index} />
          ))}
        </div>
      </section>

      <CTABand />
    </div>
  )
}

export default Services
