import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import siteConfig from '../siteConfig'

function FAQItem({ item, index, isOpen, onToggle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="border-b border-[#3D3020] last:border-0"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-6 text-left group"
      >
        <span className={`font-heading font-semibold text-base sm:text-lg transition-colors duration-300 ${isOpen ? 'text-[#C9A84C]' : 'text-[#F5F0E8] group-hover:text-[#C9A84C]'}`}>
          {item.q}
        </span>
        <span className={`flex-shrink-0 ml-4 w-6 h-6 border border-[#C9A84C]/40 flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-[#C9A84C] rotate-45 border-[#C9A84C]' : 'group-hover:border-[#C9A84C]'}`}>
          <span className={`font-body font-light text-lg leading-none transition-colors ${isOpen ? 'text-[#0A0A0A]' : 'text-[#C9A84C]'}`}>
            +
          </span>
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="font-body text-[#9E9E9E] leading-relaxed pb-6 pr-10">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className="py-24 lg:py-32 bg-[#0A0A0A]">
      <div className="max-w-3xl mx-auto px-6">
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
              Preguntas frecuentes
            </span>
            <span className="block h-px w-8 bg-[#C9A84C]" />
          </div>
          <h2 className="font-heading font-black text-4xl sm:text-5xl text-[#F5F0E8] mb-4">
            ¿Tienes dudas?
          </h2>
          <p className="font-body text-[#9E9E9E]">
            Resolvemos las preguntas más comunes. Para todo lo demás, escríbenos al WhatsApp.
          </p>
        </motion.div>

        {/* FAQ list */}
        <div className="border-t border-[#3D3020]">
          {siteConfig.faq.map((item, i) => (
            <FAQItem
              key={i}
              item={item}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
