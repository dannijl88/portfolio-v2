import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { getPageKey, PROFILE_PATH, SITE_URL } from "./data/site";
import i18n from "./i18n";

// Punto de entrada para el prerender estático del build (ver scripts/prerender.mjs).
export const routes = ["/", PROFILE_PATH];

export function render(url: string) {
  const page = getPageKey(url);
  return {
    html: renderToString(
      <StaticRouter location={url}>
        <App />
      </StaticRouter>,
    ),
    title: i18n.t(`${page}.meta.title`),
    description: i18n.t(`${page}.meta.description`),
    canonical: `${SITE_URL}${url}`,
  };
}
