import { readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

// Genera un HTML estático por ruta, con su contenido y sus metadatos.
const distDir = path.join(process.cwd(), "dist");
const ssrDir = path.join(process.cwd(), "dist-ssr");
const template = await readFile(path.join(distDir, "index.html"), "utf8");

const { render, routes } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);

const escapeHtml = (text) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function replaceOnce(html, pattern, replacement) {
  if (!pattern.test(html)) {
    throw new Error(`No se encontró ${pattern} en dist/index.html`);
  }
  return html.replace(pattern, replacement);
}

const setMeta = (html, attribute, name, value) =>
  replaceOnce(
    html,
    new RegExp(`(<meta\\s+${attribute}="${name}"\\s+content=")[^"]*`),
    (_, start) => start + escapeHtml(value),
  );

for (const route of routes) {
  const page = render(route);
  if (!page.html.includes("<h1")) {
    throw new Error(`El HTML prerenderizado de ${route} no tiene contenido`);
  }

  let html = replaceOnce(
    template,
    /<div id="root">\s*<\/div>/,
    () => `<div id="root">${page.html}</div>`,
  );
  html = replaceOnce(
    html,
    /<title>[^<]*<\/title>/,
    () => `<title>${escapeHtml(page.title)}</title>`,
  );
  html = replaceOnce(
    html,
    /(<link rel="canonical" href=")[^"]*/,
    (_, start) => start + page.canonical,
  );
  html = setMeta(html, "name", "description", page.description);
  html = setMeta(html, "property", "og:url", page.canonical);
  for (const [attribute, prefix] of [["property", "og"], ["name", "twitter"]]) {
    html = setMeta(html, attribute, `${prefix}:title`, page.title);
    html = setMeta(html, attribute, `${prefix}:description`, page.description);
  }

  // "/perfil" -> perfil.html; Vercel lo sirve sin extensión (cleanUrls en vercel.json).
  const file = route === "/" ? "index.html" : `${route.slice(1)}.html`;
  await writeFile(path.join(distDir, file), html, "utf8");
  console.log(`Prerenderizado ${route} (${page.html.length} caracteres de HTML)`);
}

await rm(ssrDir, { recursive: true, force: true });
