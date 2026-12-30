import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { PROFILE_PATH } from "../../data/site";
import "./About.css";

export function About() {
  const { t } = useTranslation();

  return (
    <section
      className="about section"
      id="sobre-mi"
      aria-labelledby="about-title"
    >
      <div className="section__inner">
        <p className="section__eyebrow">{t("about.title")}</p>
        <h2 className="section__title" id="about-title">
          {t("about.subtitle")}
        </h2>
        <p className="section__text">{t("about.description")}</p>
        <Link className="about__link" to={PROFILE_PATH}>
          {t("about.link")}
        </Link>
      </div>
    </section>
  );
}
