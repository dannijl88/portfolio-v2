import { lazy, Suspense, useEffect, useSyncExternalStore } from "react";
import { useTranslation } from "react-i18next";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Footer } from "./components/Footer/Footer";
import { Header } from "./components/Header/Header";
import { ScrollManager } from "./components/ScrollManager/ScrollManager";
import { getPageKey, PROFILE_PATH } from "./data/site";
import { restoreLanguage } from "./i18n";
import { Home } from "./pages/Home";
import { Profile } from "./pages/Profile";

// Las partículas son un fondo decorativo: se cargan en el cliente y después
// de la hidratación para no bloquear el primer render ni el HTML estático.
const ParticlesBackground = lazy(() =>
  import("./components/ParticlesBackground/ParticlesBackground").then(
    (module) => ({ default: module.ParticlesBackground }),
  ),
);

const subscribeToClient = () => () => {};

function getParticlesEnabled() {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getParticlesEnabledOnServer() {
  return false;
}

function ClientParticles() {
  // false en servidor y durante la hidratación; true en cliente si no hay
  // preferencia de movimiento reducido.
  const enabled = useSyncExternalStore(
    subscribeToClient,
    getParticlesEnabled,
    getParticlesEnabledOnServer,
  );

  if (!enabled) {
    return null;
  }

  return (
    <Suspense fallback={null}>
      <ParticlesBackground />
    </Suspense>
  );
}

function App() {
  const { t, i18n } = useTranslation();
  const page = getPageKey(useLocation().pathname);

  // El HTML estático está en español: el idioma guardado se aplica tras hidratar.
  useEffect(restoreLanguage, []);

  useEffect(() => {
    document.documentElement.lang = i18n.language;
    document.title = t(`${page}.meta.title`);
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t(`${page}.meta.description`));
  }, [i18n.language, page, t]);

  return (
    <>
      <a className="skip-link" href="#contenido">
        {t("common.skipLink")}
      </a>
      <ClientParticles />
      <ScrollManager />
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path={PROFILE_PATH} element={<Profile />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
