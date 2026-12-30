import type { PageKey } from "../types/portfolio";

// Datos de contacto y enlaces canónicos del portfolio.
// danijuan.dev redirige a www.danijuan.dev, que es la URL canónica.

export const SITE_URL = "https://www.danijuan.dev";
export const EMAIL = "dannijl88web@gmail.com";
export const GITHUB_URL = "https://github.com/dannijl88";
export const LINKEDIN_URL = "https://linkedin.com/in/danieljuanlician";
export const CV_URL = "/CV_Daniel_Juan_Lician_Backend.pdf";

// TODO: Rellenar con la URL real cuando exista y cambiar la constante a true.
// El enlace se renderizará automáticamente en la sección de contacto.
export const SHOW_WHATSAPP = false;
export const WHATSAPP_URL = "";

// TODO: Rellenar con la URL real cuando exista y cambiar la constante a true.
export const SHOW_CALENDLY = false;
export const CALENDLY_URL = "";

// Página para empresas que contratan; la portada ("/") es para clientes.
export const PROFILE_PATH = "/perfil";

export function getPageKey(pathname: string): PageKey {
  return pathname.replace(/\/$/, "") === PROFILE_PATH ? "profile" : "home";
}
