# Páginas de servicio por zona (TODO, sin crear todavía)

La estructura está preparada en `src/data/serviceAreas.ts`, pero **no hay ninguna página creada**.
El objetivo es poder publicar en el futuro URLs como:

- `/servicios/desarrollo-web-alicante`
- `/servicios/desarrollo-web-crevillente`

## Pasos cuando se vayan a crear

1. Definir los textos propios de cada zona en `src/locales/es.json` y `src/locales/en.json`
   (título, descripción, contenido diferencial; evitar duplicar la home).
2. Añadir la entrada correspondiente en `serviceAreaPages` (`src/data/serviceAreas.ts`).
3. Crear la página/componente y registrar la ruta con `react-router-dom`
   (ahora mismo `App` se renderiza siempre en `/`).
4. En `scripts/prerender.mjs`, añadir la ruta al array `routes`, generar una plantilla
   por ruta a partir de `dist/index.html` y escribirla en `dist/<ruta>/index.html`.
5. Añadir cada URL a `public/sitemap.xml`.
6. En Vercel, asegurarse de que las rutas nuevas sirven su HTML estático
   (cada página tendrá su propio `index.html` prerenderizado).
7. Enlazarlas desde el portfolio solo cuando el contenido esté listo.

## Datos que necesitará cada página

`ServiceAreaPage` ya define: `path`, `serviceKey`, `city`, `province`, `titleKey` y `descriptionKey`.
No inventar zonas, testimonios, precios ni plazos: usar solo información real.
