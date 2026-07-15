import { motion } from 'framer-motion'
import { icons } from 'lucide-react'

function ServiceCard({ service }) {
  const Icon = icons[service.icon]

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="rounded-xl bg-white p-6 shadow-md"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red">
        {Icon && <Icon size={24} className="text-yellow" />}
      </div>
      <h3 className="mt-4 text-lg">{service.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate">{service.description}</p>
    </motion.div>
  )
}

export default ServiceCard
