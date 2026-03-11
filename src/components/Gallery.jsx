import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function Gallery() {
  const images = siteConfig.images.gallery

  return (
    <section className="py-24 lg:py-32 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="block h-px w-8 bg-[#C9A84C]" />
            <span className="font-body text-xs tracking-[0.4em] uppercase text-[#C9A84C]">
              Nuestro trabajo
            </span>
            <span className="block h-px w-8 bg-[#C9A84C]" />
          </div>
          <h2 className="font-heading font-black text-4xl sm:text-5xl text-[#F5F0E8] mb-4">
            Galería
          </h2>
          <p className="font-body text-[#9E9E9E] max-w-xl mx-auto">
            Cada corte cuenta una historia. Descubre algunos de los trabajos que nos enorgullecen.
          </p>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
          {images.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative overflow-hidden group ${i === 0 || i === 5 ? 'lg:col-span-1 aspect-square' : 'aspect-square'}`}
            >
              <img
                src={src}
                alt={`BS Barbershop trabajo ${i + 1}`}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[#C9A84C]/0 group-hover:bg-[#C9A84C]/10 transition-all duration-500" />
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#C9A84C]/40 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
