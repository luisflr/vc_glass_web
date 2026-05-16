import { PROYECTOS, type Proyecto } from '../data';
import { useReveal } from '../hooks/useReveal';

function GalItem({ p }: { p: Proyecto }) {
  return (
    <a
      href="#contacto"
      className={`group relative overflow-hidden rounded-2xl border border-line cursor-pointer bg-bg-card isolate aspect-[5/4] lg:aspect-auto col-span-12 ${p.span} ${p.rows}`}
    >
      <img
        src={p.img}
        alt={p.alt}
        className="w-full h-full object-cover transition-all duration-[1400ms] ease-smooth group-hover:scale-[1.08]"
        style={{ filter: 'brightness(.85) saturate(.95)' }}
      />
      <div
        className="absolute inset-0 z-[2] flex flex-col justify-end p-6 opacity-0 translate-y-4 transition-all duration-500 ease-smooth group-hover:opacity-100 group-hover:translate-y-0"
        style={{
          background: 'linear-gradient(180deg, transparent 50%, rgba(10,14,15,.95) 100%)',
        }}
      >
        <span className="text-[0.7rem] tracking-[0.2em] uppercase text-teal mb-2">{p.cat}</span>
        <h4 className="font-display font-normal text-[1.25rem] tracking-[-0.015em]">{p.titulo}</h4>
      </div>
    </a>
  );
}

export default function Proyectos() {
  const headRef = useReveal<HTMLDivElement>();
  const gridRef = useReveal<HTMLDivElement>();

  return (
    <section id="proyectos" className="py-28 pad-x bg-bg-deep">
      <div className="shell">
        <div ref={headRef} className="reveal flex flex-wrap justify-between items-end mb-14 gap-8">
          <div>
            <span className="eyebrow">Proyectos</span>
            <h2 className="section-title">
              Una selección de <em>obras recientes</em>.
            </h2>
          </div>
          <p className="section-lead">
            Residencial, corporativo y comercial. Cada instalación cuenta una historia distinta de
            espacio y luz.
          </p>
        </div>

        <div
          ref={gridRef}
          className="reveal-stagger grid grid-cols-12 gap-5 lg:auto-rows-[140px]"
        >
          {PROYECTOS.map((p, i) => (
            <GalItem key={i} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
