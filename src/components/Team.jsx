import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function Team() {
  return (
    <section
      id="equipo"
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
              Quiénes somos
            </span>
            <span className="block h-px w-8 bg-[#C9A84C]" />
          </div>
          <h2 className="font-heading font-black text-4xl sm:text-5xl text-[#F5F0E8] mb-4">
            Los Maestros Detrás de BS
          </h2>
          <p className="font-body text-[#9E9E9E] max-w-xl mx-auto">
            Dos barberos, un mismo compromiso: encontrar el estilo que te define y hacerlo realidad.
          </p>
        </motion.div>

        {/* Team cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {siteConfig.team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group relative overflow-hidden"
            >
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent" />

                {/* Initial letter decoration */}
                <div className="absolute top-6 right-6 w-14 h-14 border border-[#C9A84C]/60 flex items-center justify-center">
                  <span className="font-heading text-2xl font-black text-[#C9A84C]">
                    {member.name[0]}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-[#0A0A0A] to-transparent">
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-6 h-px bg-[#C9A84C]" />
                  <span className="font-body text-xs tracking-[0.3em] uppercase text-[#C9A84C]">
                    {member.role}
                  </span>
                </div>
                <h3 className="font-heading font-black text-3xl text-[#F5F0E8] mb-3">
                  {member.name}
                </h3>
                <p className="font-body text-sm text-[#9E9E9E] leading-relaxed">
                  {member.specialty}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="font-body text-sm text-[#9E9E9E] italic">
            Las siglas <strong className="text-[#C9A84C] not-italic">BS</strong> representan lo que somos:
            <strong className="text-[#F5F0E8] not-italic"> Belmis y Samuel</strong> — un equipo, una visión.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
