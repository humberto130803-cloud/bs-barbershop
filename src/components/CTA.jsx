import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function CTA() {
  return (
    <section
      className="relative py-32 lg:py-40 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${siteConfig.images.cta})` }}
      />
      <div className="absolute inset-0 bg-[#0A0A0A]/85" />

      {/* Gold border lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className="block h-px w-12 bg-[#C9A84C]" />
            <span className="font-body text-xs tracking-[0.4em] uppercase text-[#C9A84C]">
              Tu momento es ahora
            </span>
            <span className="block h-px w-12 bg-[#C9A84C]" />
          </div>

          <h2 className="font-heading font-black text-4xl sm:text-6xl lg:text-7xl text-[#F5F0E8] leading-none mb-6">
            Tu próximo corte
            <br />
            <span className="text-[#C9A84C]">te está esperando</span>
          </h2>

          <p className="font-body text-[#9E9E9E] text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
            No esperes más. Agenda tu turno con Samuel o Belmis y descubre por qué nuestros clientes regresan por años.
          </p>

          <motion.a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-4 bg-[#C9A84C] text-[#0A0A0A] font-heading font-black text-base tracking-[0.2em] uppercase px-14 py-5 hover:bg-[#E4C97A] transition-colors duration-300"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current flex-shrink-0">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Reservar por WhatsApp
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
