import { readFile, writeFile, rm } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

// TODO(páginas de servicio por zona): añadir aquí las rutas nuevas cuando
// existan sus componentes y traducciones (ver docs/paginas-servicio-por-zona.md).
const routes = ["/"];

const root = process.cwd();
const distDir = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");
const indexFile = path.join(distDir, "index.html");
const rootPattern = /<div id="root">\s*<\/div>/;

const template = await readFile(indexFile, "utf8");
if (!rootPattern.test(template)) {
  throw new Error('No se encontró <div id="root"></div> en dist/index.html');
}

const { render } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);

for (const route of routes) {
  if (route !== "/") {
    // TODO: cuando haya más rutas, generar una plantilla HTML por ruta
    // y escribirla en dist/<ruta>/index.html.
    continue;
  }

  const appHtml = render(route);
  if (
    !appHtml.includes("<h1") ||
    !appHtml.includes('id="servicios"') ||
    !appHtml.includes('id="slotlyfy"')
  ) {
    throw new Error("El HTML prerenderizado no contiene el contenido esperado");
  }

  const html = template.replace(
    rootPattern,
    () => `<div id="root">${appHtml}</div>`,
  );
  await writeFile(indexFile, html, "utf8");
  console.log(`Prerenderizado ${route} (${appHtml.length} caracteres de HTML)`);
}

await rm(ssrDir, { recursive: true, force: true });
