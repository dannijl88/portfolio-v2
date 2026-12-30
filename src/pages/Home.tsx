import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { About } from "../components/About/About";
import { CaseStudy } from "../components/CaseStudy/CaseStudy";
import { Contact } from "../components/Contact/Contact";
import { Hero } from "../components/Hero/Hero";
import { Process } from "../components/Process/Process";
import { Services } from "../components/Services/Services";
import { caseStudies } from "../data/projects";
import { PROFILE_PATH } from "../data/site";

// Portada: habla solo a negocios que necesitan una web o una app.
export function Home() {
  const { t } = useTranslation();

  return (
    <>
      <Hero
        page="home"
        note={
          <>
            {t("home.hero.note")}{" "}
            <Link className="hero__note-link" to={PROFILE_PATH}>
              {t("home.hero.noteLink")}
            </Link>
          </>
        }
      >
        <a className="hero__button hero__button--primary" href="#contacto">
          {t("home.hero.actions.contact")}
        </a>
        <a className="hero__button hero__button--secondary" href="#slotlyfy">
          {t("home.hero.actions.project")}
        </a>
      </Hero>
      <Services />
      {caseStudies.map((item, index) => (
        <CaseStudy key={item.id} item={item} reversed={index % 2 === 1} />
      ))}
      <Process />
      <About />
      <Contact page="home" />
    </>
  );
}
