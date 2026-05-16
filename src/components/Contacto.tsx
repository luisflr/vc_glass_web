import { useState, type FormEvent, type ChangeEvent } from 'react';
import { ArrowRight, Clock, Mail, Pin, Whatsapp } from './icons';
import { CONTACT, waLink } from '../data';
import { useReveal } from '../hooks/useReveal';

type FormState = {
  nombre: string;
  telefono: string;
  email: string;
  servicio: string;
  mensaje: string;
};

const INITIAL: FormState = {
  nombre: '',
  telefono: '',
  email: '',
  servicio: '',
  mensaje: '',
};

const SERVICIOS_OPCIONES = [
  'Mamparas de baño',
  'Barandas de vidrio',
  'Espejos personalizados',
  'Ventanas de aluminio',
  'Vidrio templado · proyecto',
  'Otro',
];

export default function Contacto() {
  const [data, setData] = useState<FormState>(INITIAL);

  const headRef = useReveal<HTMLDivElement>();
  const cardRef = useReveal<HTMLElement>();
  const formRef = useReveal<HTMLFormElement>();

  const onChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const lines = [
      'Hola GlassPeru 👋',
      '',
      `Mi nombre: ${data.nombre}`,
      `Teléfono: ${data.telefono}`,
      `Correo: ${data.email}`,
      `Servicio: ${data.servicio}`,
      '',
      data.mensaje,
    ];
    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  const fieldClasses =
    'w-full px-[1.1rem] py-4 bg-bg-elev border border-line rounded-xl text-ink font-sans text-[0.95rem] transition-all duration-300 ease-smooth focus:outline-none focus:border-teal focus:bg-bg-card focus:ring-4 focus:ring-teal/10';

  const labelClasses =
    'block text-[0.72rem] tracking-[0.18em] uppercase text-ink-soft mb-[0.6rem] font-semibold';

  return (
    <section id="contacto" className="py-28 pad-x bg-bg-deep">
      <div className="shell">
        <div
          ref={headRef}
          className="reveal grid grid-cols-1 lg:grid-cols-2 gap-16 items-end mb-12"
        >
          <div>
            <span className="eyebrow">Contacto</span>
            <h2 className="section-title">
              Cuéntanos sobre tu <em>proyecto</em>.
            </h2>
          </div>
          <p className="section-lead">
            Estamos a un mensaje de distancia. Respondemos rápido, asesoramos con honestidad y
            cotizamos con detalle.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20">
          {/* Info card */}
          <aside
            ref={cardRef}
            className="reveal relative overflow-hidden p-10 border border-line rounded-3xl"
            style={{
              background: 'linear-gradient(160deg, #131b1d 0%, #0e1416 100%)',
            }}
          >
            <div
              className="absolute -top-1/2 -right-[30%] w-[300px] h-[300px] pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(45,212,197,.15) 0%, transparent 70%)',
              }}
            />
            <h3 className="relative font-display font-normal text-[1.75rem] tracking-[-0.02em] mb-3">
              Hablemos directamente
            </h3>
            <p className="relative text-ink-mute mb-8">
              Atendemos consultas en horario corrido. WhatsApp suele ser la vía más ágil para
              iniciar.
            </p>

            {/* Methods */}
            <a
              href={waLink('Hola GlassPeru')}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 py-5 border-t border-line transition-all duration-[350ms] ease-smooth hover:pl-2"
            >
              <span className="w-11 h-11 rounded-full bg-bg-card border border-line grid place-items-center flex-shrink-0 transition-all duration-[350ms] ease-smooth text-teal group-hover:bg-teal group-hover:text-bg-deep">
                <Whatsapp className="w-5 h-5" />
              </span>
              <div>
                <span className="text-[0.7rem] tracking-[0.2em] uppercase text-ink-soft">
                  WhatsApp
                </span>
                <span className="block mt-1 text-base font-medium text-ink">{CONTACT.phone}</span>
              </div>
            </a>

            <a
              href={`mailto:${CONTACT.email}`}
              className="group flex items-center gap-4 py-5 border-t border-line transition-all duration-[350ms] ease-smooth hover:pl-2"
            >
              <span className="w-11 h-11 rounded-full bg-bg-card border border-line grid place-items-center flex-shrink-0 transition-all duration-[350ms] ease-smooth text-teal group-hover:bg-teal group-hover:text-bg-deep">
                <Mail className="w-5 h-5" />
              </span>
              <div>
                <span className="text-[0.7rem] tracking-[0.2em] uppercase text-ink-soft">
                  Correo
                </span>
                <span className="block mt-1 text-base font-medium text-ink">{CONTACT.email}</span>
              </div>
            </a>

            <div className="flex items-center gap-4 py-5 border-t border-line">
              <span className="w-11 h-11 rounded-full bg-bg-card border border-line grid place-items-center flex-shrink-0 text-teal">
                <Pin className="w-5 h-5" />
              </span>
              <div>
                <span className="text-[0.7rem] tracking-[0.2em] uppercase text-ink-soft">
                  Cobertura
                </span>
                <span className="block mt-1 text-base font-medium text-ink">
                  Lima &amp; principales ciudades del Perú
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 py-5 border-t border-b border-line">
              <span className="w-11 h-11 rounded-full bg-bg-card border border-line grid place-items-center flex-shrink-0 text-teal">
                <Clock className="w-5 h-5" />
              </span>
              <div>
                <span className="text-[0.7rem] tracking-[0.2em] uppercase text-ink-soft">
                  Horario
                </span>
                <span className="block mt-1 text-base font-medium text-ink">
                  Lun a Sáb · 8:00 a.m. — 7:00 p.m.
                </span>
              </div>
            </div>
          </aside>

          {/* Form */}
          <form ref={formRef} onSubmit={onSubmit} className="reveal flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="nombre" className={labelClasses}>Nombre completo</label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  required
                  value={data.nombre}
                  onChange={onChange}
                  placeholder="Cómo te llamas"
                  className={fieldClasses}
                />
              </div>
              <div>
                <label htmlFor="telefono" className={labelClasses}>Teléfono</label>
                <input
                  id="telefono"
                  name="telefono"
                  type="tel"
                  required
                  value={data.telefono}
                  onChange={onChange}
                  placeholder="+51 ..."
                  className={fieldClasses}
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className={labelClasses}>Correo electrónico</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={data.email}
                onChange={onChange}
                placeholder="tu@correo.com"
                className={fieldClasses}
              />
            </div>

            <div>
              <label htmlFor="servicio" className={labelClasses}>Servicio de interés</label>
              <select
                id="servicio"
                name="servicio"
                required
                value={data.servicio}
                onChange={onChange}
                className={fieldClasses}
              >
                <option value="">Selecciona una opción</option>
                {SERVICIOS_OPCIONES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="mensaje" className={labelClasses}>
                Cuéntanos sobre tu proyecto
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                required
                value={data.mensaje}
                onChange={onChange}
                placeholder="Medidas aproximadas, ubicación, tiempos..."
                className={`${fieldClasses} min-h-[130px] resize-y`}
              />
            </div>

            <button
              type="submit"
              className="self-start mt-2 px-8 py-[1.1rem] bg-teal text-bg-deep rounded-full font-semibold tracking-[0.04em] text-[0.9rem] inline-flex items-center justify-center gap-[0.65rem] transition-all duration-[350ms] ease-smooth hover:bg-teal-bright hover:-translate-y-0.5"
              style={{ boxShadow: '0 10px 40px -10px rgba(45,212,197,0.25)' }}
            >
              Enviar solicitud
              <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
