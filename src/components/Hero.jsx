import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${siteConfig.images.hero})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/70 via-[#0A0A0A]/50 to-[#0A0A0A]" />

      {/* Gold grain texture overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Pre-headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <span className="block h-px w-12 bg-[#C9A84C]" />
          <span className="font-body text-xs tracking-[0.4em] uppercase text-[#C9A84C]">
            Barbería Premium · Panamá
          </span>
          <span className="block h-px w-12 bg-[#C9A84C]" />
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-heading font-black text-5xl sm:text-7xl lg:text-8xl text-[#F5F0E8] leading-none mb-6"
        >
          El corte
          <br />
          <span className="text-[#C9A84C]">que te</span>
          <br />
          define
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="font-body text-base sm:text-lg text-[#9E9E9E] max-w-xl mx-auto mb-12 leading-relaxed"
        >
          Belmis y Samuel llevan años perfeccionando el arte del corte personalizado.
          <br className="hidden sm:block" />
          Aquí no hay turnos genéricos — hay estilo con nombre propio.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-[#C9A84C] text-[#0A0A0A] font-heading font-bold text-sm tracking-[0.2em] uppercase px-10 py-4 hover:bg-[#E4C97A] transition-all duration-300 hover:scale-105"
          >
            Reserva Tu Turno
          </a>
          <a
            href="#servicios"
            className="w-full sm:w-auto border border-[#C9A84C]/50 text-[#C9A84C] font-heading font-semibold text-sm tracking-[0.2em] uppercase px-10 py-4 hover:border-[#C9A84C] hover:bg-[#C9A84C]/10 transition-all duration-300"
          >
            Ver Servicios
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-body text-xs tracking-[0.3em] uppercase text-[#9E9E9E]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-8 bg-gradient-to-b from-[#C9A84C] to-transparent"
        />
      </motion.div>
    </section>
  )
}
