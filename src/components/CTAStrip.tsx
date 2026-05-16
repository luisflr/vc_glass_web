import { Mail, Whatsapp } from './icons';
import { CONTACT, waLink } from '../data';
import { useReveal } from '../hooks/useReveal';

export default function CTAStrip() {
  const headlineRef = useReveal<HTMLHeadingElement>();
  const sideRef = useReveal<HTMLDivElement>();

  return (
    <section
      className="relative pad-x py-24 bg-bg-night border-t border-b border-line overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 20% 50%, rgba(45,212,197,.12) 0%, transparent 50%), radial-gradient(ellipse at 80% 50%, rgba(15,168,154,.08) 0%, transparent 50%)',
        }}
      />

      <div className="relative shell grid lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-16 items-center">
        <h2
          ref={headlineRef}
          className="reveal font-display font-light leading-none tracking-[-0.03em]"
          style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
        >
          ¿Listo para llevar tu espacio al{' '}
          <em className="not-italic font-normal text-teal" style={{ fontStyle: 'italic' }}>
            siguiente nivel
          </em>
          ?
        </h2>

        <div ref={sideRef} className="reveal flex flex-col gap-4">
          <p className="text-ink-mute leading-[1.6]">
            Conversemos sobre tu proyecto. Asesoría sin costo, visita técnica y propuesta detallada
            en menos de 48 horas.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={waLink('Hola GlassPeru, me interesa cotizar')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <Whatsapp className="w-4 h-4" />
              Cotizar por WhatsApp
            </a>
            <a href={`mailto:${CONTACT.email}`} className="btn btn-ghost">
              <Mail className="w-4 h-4" />
              Escríbenos un correo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
