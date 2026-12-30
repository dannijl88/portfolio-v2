import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// React Router no mueve el scroll al navegar: lo hacemos aquí, tanto al cambiar
// de página como al ir a una sección (#contacto) desde otra página.
export function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const previousPath = useRef(pathname);

  useEffect(() => {
    const pageChanged = previousPath.current !== pathname;
    previousPath.current = pathname;

    // Atrás/adelante y carga inicial: el navegador ya restaura la posición.
    if (navigationType === "POP") {
      return;
    }

    if (pageChanged) {
      document.getElementById("contenido")?.focus({ preventScroll: true });
    }

    const behavior = pageChanged ? "instant" : "auto";
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) {
      target.scrollIntoView({ behavior });
    } else {
      window.scrollTo({ top: 0, behavior });
    }
  }, [pathname, hash, key, navigationType]);

  return null;
}
