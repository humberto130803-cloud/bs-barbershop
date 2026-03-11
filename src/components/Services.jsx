import { motion } from 'framer-motion'
import { GiScissors, GiRazor, GiComb } from 'react-icons/gi'
import { FaChild } from 'react-icons/fa'
import { MdOutlineStyle } from 'react-icons/md'
import { BsScissors } from 'react-icons/bs'
import siteConfig from '../siteConfig'

const iconMap = {
  scissors: GiScissors,
  child: FaChild,
  fade: BsScissors,
  razor: GiRazor,
  comb: GiComb,
  mirror: MdOutlineStyle,
}

const GoldDivider = () => (
  <div className="flex items-center gap-4 my-12 lg:my-16">
    <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#3D3020]" />
    <div className="flex gap-1.5">
      <span className="w-1 h-1 bg-[#C9A84C] rotate-45 block" />
      <span className="w-1 h-1 bg-[#C9A84C] rotate-45 block" />
      <span className="w-1 h-1 bg-[#C9A84C] rotate-45 block" />
    </div>
    <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#3D3020]" />
  </div>
)

export default function Services() {
  return (
    <section
      id="servicios"
      className="relative py-24 lg:py-32 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Subtle background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: `url(${siteConfig.images.services})` }}
      />
      <div className="absolute inset-0 bg-[#0A0A0A]" style={{ mixBlendMode: 'multiply' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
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
              Lo que hacemos
            </span>
            <span className="block h-px w-8 bg-[#C9A84C]" />
          </div>
          <h2 className="font-heading font-black text-4xl sm:text-5xl text-[#F5F0E8] mb-4">
            Nuestros Servicios
          </h2>
          <p className="font-body text-[#9E9E9E] max-w-xl mx-auto">
            Cada servicio está pensado para destacar lo mejor de ti. Sin atajos, sin prisa — pura artesanía.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#3D3020]">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon] || GiScissors
            return (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-[#0A0A0A] p-8 lg:p-10 group hover:bg-[#141414] transition-colors duration-300"
              >
                <div className="w-12 h-12 border border-[#C9A84C]/30 flex items-center justify-center mb-6 group-hover:border-[#C9A84C] transition-colors duration-300">
                  <Icon className="w-6 h-6 text-[#C9A84C]" />
                </div>
                <h3 className="font-heading font-bold text-lg text-[#F5F0E8] mb-3 group-hover:text-[#C9A84C] transition-colors duration-300">
                  {service.name}
                </h3>
                <p className="font-body text-sm text-[#9E9E9E] leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        <GoldDivider />

        {/* CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="font-body text-[#9E9E9E] mb-6">
            ¿Listo para transformar tu look? Agenda tu cita ahora.
          </p>
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#C9A84C] text-[#0A0A0A] font-heading font-bold text-sm tracking-[0.2em] uppercase px-10 py-4 hover:bg-[#E4C97A] transition-all duration-300 hover:scale-105"
          >
            Agendar por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
