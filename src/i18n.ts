import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import es from "./locales/es.json";
import en from "./locales/en.json";

const STORAGE_KEY = "language";

i18n.use(initReactI18next).init({
  resources: {
    es: { translation: es },
    en: { translation: en },
  },
  lng: "es",
  fallbackLng: "es",
  supportedLngs: ["es", "en"],
  initAsync: false,
  interpolation: {
    escapeValue: false,
  },
});

// localStorage puede no estar disponible (modo privado, cookies bloqueadas).
export function restoreLanguage() {
  try {
    if (localStorage.getItem(STORAGE_KEY) === "en") {
      void i18n.changeLanguage("en");
    }
  } catch {
    // Sin almacenamiento se queda el idioma por defecto.
  }
}

export function setLanguage(language: "es" | "en") {
  void i18n.changeLanguage(language);
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // El cambio se aplica igualmente, solo que no se recuerda.
  }
}

export default i18n;
