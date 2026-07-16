function SectionHeading({ eyebrow, title, subtitle, dark = false }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow && (
        <p
          className={`text-sm font-semibold uppercase tracking-widest ${
            dark ? 'text-yellow' : 'text-red-light'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2 className={`mt-2 text-2xl sm:text-4xl ${dark ? 'text-cream' : ''}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 text-sm sm:mt-4 sm:text-base ${dark ? 'text-cream/85' : 'text-slate'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
