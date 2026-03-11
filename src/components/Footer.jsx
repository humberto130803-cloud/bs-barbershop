import siteConfig from '../siteConfig'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#0A0A0A] border-t border-[#3D3020]">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="font-heading text-3xl font-black text-[#C9A84C] tracking-widest mb-1">BS</div>
            <div className="font-body text-xs tracking-[0.3em] uppercase text-[#9E9E9E] mb-6">Barbershop · Panamá</div>
            <p className="font-body text-sm text-[#9E9E9E] leading-relaxed mb-6 max-w-xs">
              El arte del corte personalizado. Belmis y Samuel, dos maestros barberos comprometidos con tu mejor versión.
            </p>
            <a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#C9A84C] text-[#0A0A0A] font-heading font-bold text-xs tracking-widest uppercase px-6 py-3 hover:bg-[#E4C97A] transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp
            </a>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-bold text-sm tracking-[0.2em] uppercase text-[#C9A84C] mb-6">
              Servicios
            </h4>
            <ul className="space-y-3">
              {siteConfig.services.map((s) => (
                <li key={s.name}>
                  <span className="font-body text-sm text-[#9E9E9E] hover:text-[#F5F0E8] transition-colors cursor-default">
                    {s.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-heading font-bold text-sm tracking-[0.2em] uppercase text-[#C9A84C] mb-6">
              Horario
            </h4>
            <div className="space-y-2">
              {siteConfig.hours.map((h) => (
                <div key={h.day} className="flex justify-between gap-4">
                  <span className="font-body text-sm text-[#9E9E9E]">{h.day}</span>
                  <span className="font-body text-sm text-[#9E9E9E]">{h.hours}</span>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <div className="font-body text-xs text-[#9E9E9E] leading-relaxed">
                📍 Panamá
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#3D3020]">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-[#9E9E9E] text-center sm:text-left">
            © {year} BS Barbershop. Todos los derechos reservados.
          </p>
          <p className="font-body text-xs text-[#9E9E9E] text-center sm:text-right">
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C9A84C] hover:text-[#E4C97A] transition-colors"
            >
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
