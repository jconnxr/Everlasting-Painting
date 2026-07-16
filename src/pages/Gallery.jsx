// NOTE: real photos should be dropped into public/gallery/ and the paths in
// src/data/gallery.js updated to match — the grid, filter, and before/after
// toggle logic below is built to just work once real image paths are swapped in.
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeftRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import galleryItems from '../data/gallery.js'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'interior-painting', label: 'Interior Painting' },
  { id: 'exterior-painting', label: 'Exterior Painting' },
  { id: 'cabinets', label: 'Cabinets' },
  { id: 'remodel', label: 'Remodels' },
]

const gridStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const itemFadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
}

function GalleryCard({ item }) {
  const hasBefore = Boolean(item.beforeImage && item.beforeImage !== item.afterImage)
  const [showBefore, setShowBefore] = useState(false)
  const image = hasBefore && showBefore ? item.beforeImage : item.afterImage

  return (
    <motion.div variants={itemFadeUp} className="overflow-hidden rounded-xl bg-white shadow-md">
      <div className="relative aspect-[4/3] bg-red/10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={image}
            src={image}
            alt={hasBefore ? `${showBefore ? 'Before' : 'After'} — ${item.caption}` : item.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>

        {hasBefore && (
          <>
            <span className="absolute left-3 top-3 rounded-full bg-charcoal/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-cream">
              {showBefore ? 'Before' : 'After'}
            </span>

            <button
              type="button"
              onClick={() => setShowBefore((value) => !value)}
              aria-label={showBefore ? 'Show after photo' : 'Show before photo'}
              className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-yellow px-3 py-2 text-xs font-semibold text-charcoal shadow-md transition-colors hover:bg-yellow-light"
            >
              <ArrowLeftRight size={14} />
              {showBefore ? 'After' : 'Before'}
            </button>
          </>
        )}
      </div>
      <p className="p-4 text-sm font-medium text-charcoal">{item.caption}</p>
    </motion.div>
  )
}

function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all')

  const visibleItems =
    activeFilter === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter)

  return (
    <div>
      {/* Page header band */}
      <section className="bg-red py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            dark
            eyebrow="Gallery"
            title="Our Work"
            subtitle="Before-and-after transformations from real projects across the Oklahoma City metro."
          />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-site">
          {/* Filter bar */}
          <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-wrap sm:justify-center sm:gap-3 sm:overflow-visible [&::-webkit-scrollbar]:hidden">
            {FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors sm:px-5 sm:text-sm ${
                  activeFilter === filter.id
                    ? 'bg-yellow text-charcoal'
                    : 'border border-red/40 text-red hover:border-red hover:bg-red/5'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Gallery grid — re-keyed by filter so items stagger in on each change */}
          <motion.div
            key={activeFilter}
            initial="hidden"
            animate="visible"
            variants={gridStagger}
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visibleItems.map((item) => (
              <GalleryCard key={item.id} item={item} />
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Gallery
