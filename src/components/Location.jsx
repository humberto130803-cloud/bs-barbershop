import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

const DAYS_ES = {
  Lunes: 'Lunes',
  Martes: 'Martes',
  Miércoles: 'Miércoles',
  Jueves: 'Jueves',
  Viernes: 'Viernes',
  Sábado: 'Sábado',
  Domingo: 'Domingo',
}

export default function Location() {
  return (
    <section
      id="contacto"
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
              Encuéntranos
            </span>
            <span className="block h-px w-8 bg-[#C9A84C]" />
          </div>
          <h2 className="font-heading font-black text-4xl sm:text-5xl text-[#F5F0E8] mb-4">
            Ubicación & Horarios
          </h2>
          <p className="font-body text-[#9E9E9E] max-w-xl mx-auto">
            Estamos en Panamá, esperándote. Contáctanos por WhatsApp para confirmar la dirección exacta y disponibilidad.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-heading font-bold text-xl text-[#C9A84C] mb-8 flex items-center gap-3">
              <span className="w-6 h-px bg-[#C9A84C]" />
              Horario de Atención
            </h3>
            <div className="space-y-3">
              {siteConfig.hours.map((item) => (
                <div
                  key={item.day}
                  className="flex items-center justify-between py-3 border-b border-[#3D3020] last:border-0"
                >
                  <span className="font-heading text-sm font-semibold text-[#F5F0E8]">
                    {item.day}
                  </span>
                  <span className="font-body text-sm text-[#9E9E9E]">
                    {item.hours}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 border border-[#C9A84C]/20 bg-[#C9A84C]/5">
              <p className="font-body text-sm text-[#9E9E9E]">
                Los horarios exactos se confirman pronto. Mientras tanto, escríbenos por WhatsApp para consultar disponibilidad en tiempo real.
              </p>
            </div>
          </motion.div>

          {/* Contact info + Map placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-heading font-bold text-xl text-[#C9A84C] mb-8 flex items-center gap-3">
              <span className="w-6 h-px bg-[#C9A84C]" />
              Contacto
            </h3>

            <div className="space-y-6">
              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-[#C9A84C]/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[#C9A84C] text-lg">📍</span>
                </div>
                <div>
                  <div className="font-heading text-sm font-bold text-[#F5F0E8] mb-1">Dirección</div>
                  <div className="font-body text-sm text-[#9E9E9E]">Panamá — dirección exacta por confirmar</div>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-[#C9A84C]/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[#C9A84C] text-lg">💬</span>
                </div>
                <div>
                  <div className="font-heading text-sm font-bold text-[#F5F0E8] mb-1">WhatsApp</div>
                  <a
                    href={siteConfig.business.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-sm text-[#C9A84C] hover:text-[#E4C97A] transition-colors"
                  >
                    Escríbenos ahora →
                  </a>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="mt-8 aspect-video bg-[#0A0A0A] border border-[#3D3020] flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-3">🗺️</div>
                <p className="font-body text-sm text-[#9E9E9E] mb-3">Mapa disponible próximamente</p>
                <a
                  href={siteConfig.business.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-xs text-[#C9A84C] hover:underline"
                >
                  Solicitar dirección por WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
