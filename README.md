# Portfolio de Daniel Juan

Portfolio personal de Daniel Juan Lician, desarrollador web fullstack en Crevillente (Alicante).
Webs, apps de gestión y automatizaciones a medida para pequeños negocios, además de proyectos
propios como Slotlyfy.

Stack: React 19, TypeScript, Vite, CSS con metodología BEM, i18next (es/en) y devicons-react.
Dominio de producción: https://danijuan.dev

## Scripts

```bash
npm install
npm run dev        # servidor de desarrollo
npm run lint       # ESLint
npm run typecheck  # comprobación de tipos
npm run build      # build de cliente + prerender estático en dist/
npm run preview    # sirve el build de dist/
```

`npm run build` genera el HTML de la home con el contenido real incrustado en `dist/index.html`
(prerender con `react-dom/server` y `StaticRouter`, sin dependencias extra). Las partículas se
cargan en el cliente después de la hidratación y se desactivan con `prefers-reduced-motion`.

## Estructura

- `src/components/`: secciones y componentes (Hero, Services, Projects, Stack, Process, About, Contact, Header, Footer...).
- `src/data/`: enlaces y constantes del sitio (`site.ts`), perfil/stack/contacto (`profile.ts`), proyectos (`projects.ts`) y estructura de futuras páginas por zona (`serviceAreas.ts`).
- `src/locales/`: traducciones `es.json` y `en.json`.
- `public/`: CV, `robots.txt`, `sitemap.xml`, `favicon.svg`.
- `scripts/prerender.mjs`: inyecta el HTML renderizado en `dist/index.html`.
- `docs/paginas-servicio-por-zona.md`: TODO para crear páginas tipo `/servicios/desarrollo-web-alicante`.

## TODOs pendientes de datos reales

- `src/data/site.ts`: `SHOW_WHATSAPP`, `WHATSAPP_URL`, `SHOW_CALENDLY`, `CALENDLY_URL` (ocultos).
- `src/data/site.ts`: `SHOW_TESTIMONIALS` (oculta métricas y testimonio real de Slotlyfy).
- `index.html`: `og:image` y `twitter:image` cuando exista una imagen real.
- `src/data/serviceAreas.ts` y `docs/paginas-servicio-por-zona.md`: páginas de servicio por zona.
