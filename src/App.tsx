import { useEffect } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Servicios from './components/Servicios';
import Porque from './components/Porque';
import Proyectos from './components/Proyectos';
import CTAStrip from './components/CTAStrip';
import Contacto from './components/Contacto';
import Footer from './components/Footer';
import WhatsappFloat from './components/WhatsappFloat';

export default function App() {
  // Smooth scroll con offset para el nav fijo
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const a = t.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute('href');
      if (!id || id.length <= 1) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const y = (target as HTMLElement).getBoundingClientRect().top + window.scrollY - 60;
      window.scrollTo({ top: y, behavior: 'smooth' });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <div className="grain-overlay relative">
      <Nav />
      <main>
        <Hero />
        <Servicios />
        <Porque />
        <Proyectos />
        <CTAStrip />
        <Contacto />
      </main>
      <Footer />
      <WhatsappFloat />
    </div>
  );
}
