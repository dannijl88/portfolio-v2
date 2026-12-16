// TODO(páginas de servicio por zona): estructura preparada, sin páginas creadas todavía.
//
// El objetivo es poder añadir en el futuro URLs como:
//   /servicios/desarrollo-web-alicante
//   /servicios/desarrollo-web-crevillente
//
// Pasos documentados en docs/paginas-servicio-por-zona.md. No renderizar nada
// mientras `serviceAreaPages` esté vacío ni añadir entradas al sitemap antes de
// que las páginas existan con contenido propio.

export interface ServiceAreaPage {
  /** Ruta completa, por ejemplo "/servicios/desarrollo-web-alicante". */
  path: string;
  /** Clave de i18n del servicio principal (services.items.*). */
  serviceKey: string;
  /** Ciudad o zona de servicio. */
  city: string;
  /** Provincia. */
  province: string;
  /** Clave de i18n del título de la página. */
  titleKey: string;
  /** Clave de i18n de la meta descripción de la página. */
  descriptionKey: string;
}

export const serviceAreaPages: ServiceAreaPage[] = [];
