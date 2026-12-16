import { lazy, Suspense, useEffect, useSyncExternalStore } from "react";
import { useTranslation } from "react-i18next";
import { Footer } from "./components/Footer/Footer";
import { Header } from "./components/Header/Header";
import { Hero } from "./components/Hero/Hero";
import { Services } from "./components/Services/Services";
import { Projects } from "./components/Projects/Projects";
import { Stack } from "./components/Stack/Stack";
import { Process } from "./components/Process/Process";
import { About } from "./components/About/About";
import { Contact } from "./components/Contact/Contact";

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

  useEffect(() => {
    const language = i18n.language.slice(0, 2) === "en" ? "en" : "es";
    document.documentElement.lang = language;
    document.title = t("meta.title");
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t("meta.description"));
  }, [i18n.language, t]);

  return (
    <>
      <a className="skip-link" href="#contenido">
        {i18n.language.slice(0, 2) === "en"
          ? "Skip to main content"
          : "Saltar al contenido"}
      </a>
      <ClientParticles />
      <Header />
      <main id="contenido">
        <Hero />
        <Services />
        <Projects />
        <Stack />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
