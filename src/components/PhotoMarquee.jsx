import { motion } from 'framer-motion'

// Continuous auto-scrolling strip of job photos. Purely visual proof of
// volume of work — sits right under the hero so pictures load in immediately.
function PhotoMarquee({ images, duration = 42 }) {
  const loopImages = [...images, ...images]

  return (
    <div className="overflow-hidden bg-charcoal py-6">
      <motion.div
        className="flex w-max gap-4"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration, ease: 'linear', repeat: Infinity }}
      >
        {loopImages.map((img, index) => (
          <div
            key={`${img.src}-${index}`}
            className="h-36 w-52 flex-shrink-0 overflow-hidden rounded-lg sm:h-44 sm:w-64"
          >
            <img
              src={img.src}
              alt={img.alt}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export default PhotoMarquee
