import { BrandMark } from './icons';
import { CONTACT, waLink } from '../data';

const COLS = [
  {
    title: 'Servicios',
    links: [
      ['Mamparas de baño', '#servicios'],
      ['Barandas de vidrio', '#servicios'],
      ['Espejos a medida', '#servicios'],
      ['Ventanas de aluminio', '#servicios'],
    ],
  },
  {
    title: 'Empresa',
    links: [
      ['Por qué GlassPeru', '#porque'],
      ['Proyectos', '#proyectos'],
      ['Contacto', '#contacto'],
    ],
  },
] as const;

export default function Footer() {
  return (
    <footer className="pt-16 pb-8 pad-x bg-bg-night border-t border-line">
      <div className="shell grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-10 mb-12">
        <div>
          <a href="#" className="flex items-center gap-[0.7rem] font-display font-medium text-[1.35rem] tracking-[-0.02em] mb-4">
            <span className="w-[34px] h-[34px] grid place-items-center" aria-hidden="true">
              <BrandMark className="w-full h-full" />
            </span>
            <span>
              Glass<span className="text-teal">Peru</span>
            </span>
          </a>
          <p className="text-ink-mute text-[0.92rem] max-w-[36ch] leading-[1.6]">
            Soluciones premium en vidrio y aluminio para proyectos residenciales, comerciales y
            arquitectónicos en todo el Perú.
          </p>
        </div>

        {COLS.map((col) => (
          <div key={col.title}>
            <h5 className="text-[0.7rem] tracking-[0.22em] uppercase text-ink-soft mb-5 font-semibold">
              {col.title}
            </h5>
            <ul className="flex flex-col gap-3 list-none">
              {col.links.map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-ink-mute text-[0.92rem] hover:text-teal transition-colors duration-300 ease-smooth"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h5 className="text-[0.7rem] tracking-[0.22em] uppercase text-ink-soft mb-5 font-semibold">
            Contacto
          </h5>
          <ul className="flex flex-col gap-3 list-none">
            <li>
              <a
                href={waLink('Hola GlassPeru')}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-mute text-[0.92rem] hover:text-teal transition-colors duration-300 ease-smooth"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href={`mailto:${CONTACT.email}`}
                className="text-ink-mute text-[0.92rem] hover:text-teal transition-colors duration-300 ease-smooth"
              >
                {CONTACT.email}
              </a>
            </li>
            <li>
              <span className="text-ink-mute text-[0.92rem]">Lima · Perú</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="shell pt-8 border-t border-line flex flex-col md:flex-row justify-between items-center gap-4 text-[0.82rem] text-ink-soft">
        <span>© {new Date().getFullYear()} GlassPeru. Todos los derechos reservados.</span>
        <span>Vidrio · Aluminio · Diseño arquitectónico</span>
      </div>
    </footer>
  );
}
