import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import type { PageKey } from "../../types/portfolio";
import "./Hero.css";

interface HeroProps {
  page: PageKey;
  /** Botones principales. */
  children: ReactNode;
  /** Enlace discreto hacia la página del otro público. */
  note: ReactNode;
}

export function Hero({ page, children, note }: HeroProps) {
  const { t } = useTranslation();

  return (
    <section className="hero section" aria-labelledby="hero-title">
      <div className="hero__inner section__inner">
        <div className="hero__status">
          <span className="hero__status-dot" aria-hidden="true" />
          {t(`${page}.hero.status`)}
        </div>
        <h1 className="hero__title" id="hero-title">
          {t(`${page}.hero.title`)}
        </h1>
        <p className="hero__description">{t(`${page}.hero.description`)}</p>
        <div className="hero__actions">{children}</div>
        <p className="hero__note">{note}</p>
      </div>
    </section>
  );
}
