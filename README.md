# GlassPeru — Landing Page

Landing premium en **React 18.2.0 + TypeScript + TailwindCSS 3.4.1**, build con **Vite 5**.

## 🚀 Comandos

```bash
npm install     # instalar dependencias
npm run dev     # servidor de desarrollo (http://localhost:5173)
npm run build   # build de producción → /dist
npm run preview # previsualizar build
```

## 📁 Estructura

```
src/
├── App.tsx                  # Raíz, ensambla todas las secciones + smooth scroll
├── main.tsx                 # Entry point React
├── index.css                # Tailwind + clases custom (.btn, .reveal, etc)
├── data.ts                  # Constantes tipadas (CONTACT, SERVICIOS, FEATURES, PROYECTOS)
├── hooks/
│   └── useReveal.ts         # IntersectionObserver para reveal-on-scroll
└── components/
    ├── icons.tsx            # SVG icons + BrandMark (logo)
    ├── Nav.tsx              # Nav fija con efecto scroll
    ├── Hero.tsx             # Hero con bg cinemático y animación staggered
    ├── Servicios.tsx        # Grid editorial 12 columnas asimétrico
    ├── Porque.tsx           # Split visual sticky + lista de features
    ├── Proyectos.tsx        # Galería masonry con hover overlay
    ├── CTAStrip.tsx         # CTA con gradient mesh
    ├── Contacto.tsx         # Form que redirige a WhatsApp con mensaje pre-armado
    ├── Footer.tsx           # Footer multicol
    └── WhatsappFloat.tsx    # Botón sticky con pulse animation
```

## ⚙️ Personalización

Edita **`src/data.ts`** para cambiar:

- `CONTACT.whatsapp` — número (sin `+`, ej: `51999999999`)
- `CONTACT.email` — correo de contacto
- `CONTACT.phone` — formato display (ej: `+51 999 999 999`)
- `SERVICIOS` — tarjetas de servicios (imagen, título, descripción)
- `FEATURES` — items de "Por qué elegirnos"
- `PROYECTOS` — items de la galería

## 🎨 Sistema de diseño

Tokens Tailwind en `tailwind.config.js`:

- Colores: `bg-bg-deep`, `text-teal`, `text-ink-mute`, `border-line`, etc.
- Fuentes: `font-display` (Fraunces), `font-sans` (Manrope)
- Animaciones: `animate-rise`, `animate-slow-zoom`, `animate-wa-pulse`
- Easing: `ease-smooth` → `cubic-bezier(.16,.84,.3,1)`

## 📦 Deploy

El output `dist/` es estático. Sube a Vercel, Netlify, Cloudflare Pages, GitHub Pages o cualquier hosting estático.

## 🔒 Notas

- TypeScript en modo `strict` con `noUnusedLocals` y `noUnusedParameters`.
- Ejecuta `npm run build` para validar tipos antes del deploy.
- Imágenes desde Unsplash (libres) — reemplázalas por fotos reales de tus proyectos para máximo impacto.
