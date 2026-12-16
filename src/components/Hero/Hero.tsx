import "./Hero.css";
import { useTranslation } from "react-i18next";
import { CV_URL, GITHUB_URL, LINKEDIN_URL } from "../../data/site";

export function Hero() {
  const { t } = useTranslation();

  return (
    <section className="hero section" aria-labelledby="hero-title">
      <div className="hero__inner section__inner">
        <div className="hero__status">
          <span className="hero__status-dot" aria-hidden="true" />
          {t("hero.status")}
        </div>
        <h1 className="hero__title" id="hero-title">
          {t("hero.title")}
        </h1>
        <p className="hero__description">{t("hero.description")}</p>
        <div className="hero__actions">
          <a className="hero__button hero__button--primary" href="#slotlyfy">
            {t("hero.actions.slotlyfy")}
          </a>
          <a className="hero__button hero__button--secondary" href="#contacto">
            {t("hero.actions.contact")}
          </a>
        </div>
        <div className="hero__socials">
          <a
            className="hero__social-link"
            href={GITHUB_URL}
            target="_blank"
            rel="me noopener noreferrer"
          >
            {t("hero.social.github")}
          </a>
          <a
            className="hero__social-link"
            href={LINKEDIN_URL}
            target="_blank"
            rel="me noopener noreferrer"
          >
            {t("hero.social.linkedin")}
          </a>
          <a
            className="hero__social-link"
            href={CV_URL}
            target="_blank"
            download
          >
            {t("hero.social.cv")}
          </a>
        </div>
      </div>
    </section>
  );
}
