import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function About() {
  return (
    <section
      id="nosotros"
      className="relative py-24 lg:py-32 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${siteConfig.images.about})` }}
      />
      <div className="absolute inset-0 bg-[#0A0A0A]/88" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Story */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="block h-px w-8 bg-[#C9A84C]" />
              <span className="font-body text-xs tracking-[0.4em] uppercase text-[#C9A84C]">
                Nuestra Historia
              </span>
            </div>

            <h2 className="font-heading font-black text-4xl sm:text-5xl text-[#F5F0E8] leading-tight mb-6">
              Más que una barbería.
              <br />
              <span className="text-[#C9A84C]">Una tradición.</span>
            </h2>

            <p className="font-body text-[#9E9E9E] leading-relaxed mb-6">
              BS Barbershop nació de la pasión de dos maestros barberos — <strong className="text-[#F5F0E8]">Belmis</strong> y{' '}
              <strong className="text-[#F5F0E8]">Samuel</strong> — que decidieron crear un espacio donde cada cliente
              se sienta escuchado y transformado.
            </p>

            <p className="font-body text-[#9E9E9E] leading-relaxed mb-6">
              Aquí no existe el corte genérico. Cada visita comienza con una conversación: ¿quién eres?,
              ¿cómo es tu cabello?, ¿qué vida llevas? El resultado es un estilo diseñado exclusivamente
              para ti.
            </p>

            <p className="font-body text-[#9E9E9E] leading-relaxed mb-10">
              Nuestros clientes regresan por años — no sólo por el corte, sino por el ambiente,
              la confianza y el orgullo artesanal que ponemos en cada trabajo.
            </p>

            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="font-heading text-3xl font-black text-[#C9A84C]">4+</div>
                <div className="font-body text-xs tracking-[0.2em] uppercase text-[#9E9E9E]">Años</div>
              </div>
              <div className="w-px h-12 bg-[#3D3020]" />
              <div className="text-center">
                <div className="font-heading text-3xl font-black text-[#C9A84C]">100%</div>
                <div className="font-body text-xs tracking-[0.2em] uppercase text-[#9E9E9E]">Satisfacción</div>
              </div>
              <div className="w-px h-12 bg-[#3D3020]" />
              <div className="text-center">
                <div className="font-heading text-3xl font-black text-[#C9A84C]">2</div>
                <div className="font-body text-xs tracking-[0.2em] uppercase text-[#9E9E9E]">Maestros</div>
              </div>
            </div>
          </motion.div>

          {/* Right: Visual element */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Decorative frame */}
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-[#C9A84C]" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-[#C9A84C]" />
              <div className="bg-[#141414] border border-[#3D3020] p-8 lg:p-10">
                <blockquote className="font-heading text-xl lg:text-2xl text-[#F5F0E8] leading-relaxed italic mb-6">
                  "No sólo te cortamos el pelo. Te ayudamos a encontrar el estilo que mejor te sienta."
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px bg-[#C9A84C]" />
                  <span className="font-body text-xs tracking-[0.3em] uppercase text-[#C9A84C]">
                    Belmis & Samuel
                  </span>
                </div>

                {/* Values */}
                <div className="mt-8 grid grid-cols-2 gap-4">
                  {['Fidelidad', 'Especialización', 'Trato humano', 'Estilo propio'].map((v) => (
                    <div key={v} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] flex-shrink-0" />
                      <span className="font-body text-sm text-[#9E9E9E]">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
