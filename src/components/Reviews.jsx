import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

function Stars({ count }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-[#C9A84C] text-sm">★</span>
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section
      id="resenas"
      className="py-24 lg:py-32 bg-[#141414]"
    >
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
              Lo que dicen
            </span>
            <span className="block h-px w-8 bg-[#C9A84C]" />
          </div>
          <h2 className="font-heading font-black text-4xl sm:text-5xl text-[#F5F0E8] mb-4">
            Clientes que Regresan
          </h2>
          <p className="font-body text-[#9E9E9E] max-w-xl mx-auto">
            La mejor recomendación viene de quienes ya vivieron la experiencia BS.
          </p>
        </motion.div>

        {/* Reviews grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative bg-[#0A0A0A] border border-[#3D3020] p-8 group hover:border-[#C9A84C]/40 transition-colors duration-300"
            >
              {/* Large quote mark */}
              <div className="absolute top-4 right-6 font-heading text-7xl text-[#C9A84C]/10 leading-none select-none pointer-events-none">
                "
              </div>

              <Stars count={review.stars} />

              <blockquote className="font-body text-[#9E9E9E] leading-relaxed mt-4 mb-6 italic relative z-10">
                "{review.text}"
              </blockquote>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#C9A84C] flex items-center justify-center flex-shrink-0">
                  <span className="font-heading font-black text-sm text-[#0A0A0A]">
                    {review.name[0]}
                  </span>
                </div>
                <div>
                  <div className="font-heading text-sm font-bold text-[#F5F0E8]">{review.name}</div>
                  <div className="font-body text-xs text-[#9E9E9E]">Cliente verificado · Google</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google rating badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex items-center justify-center gap-4 mt-12"
        >
          <div className="flex gap-1">
            {[1,2,3,4,5].map(i => <span key={i} className="text-[#C9A84C] text-xl">★</span>)}
          </div>
          <span className="font-heading font-black text-3xl text-[#F5F0E8]">5.0</span>
          <div className="text-left">
            <div className="font-body text-sm text-[#9E9E9E]">en Google Reviews</div>
            <div className="font-body text-xs text-[#9E9E9E]">100% de reseñas positivas</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
