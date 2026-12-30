import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Contact } from "../components/Contact/Contact";
import { Experience } from "../components/Experience/Experience";
import { Hero } from "../components/Hero/Hero";
import { Projects } from "../components/Projects/Projects";
import { Stack } from "../components/Stack/Stack";
import { CV_URL, GITHUB_URL, LINKEDIN_URL } from "../data/site";

// Perfil profesional: habla solo a empresas que buscan un desarrollador.
export function Profile() {
  const { t } = useTranslation();

  return (
    <>
      <Hero
        page="profile"
        note={
          <>
            {t("profile.hero.note")}{" "}
            <Link className="hero__note-link" to="/">
              {t("profile.hero.noteLink")}
            </Link>
          </>
        }
      >
        <a className="hero__button hero__button--primary" href={CV_URL} download>
          {t("common.cv")}
        </a>
        <a
          className="hero__button hero__button--secondary"
          href={GITHUB_URL}
          target="_blank"
          rel="me noopener noreferrer"
        >
          GitHub
        </a>
        <a
          className="hero__button hero__button--secondary"
          href={LINKEDIN_URL}
          target="_blank"
          rel="me noopener noreferrer"
        >
          LinkedIn
        </a>
      </Hero>
      <Projects />
      <Stack />
      <Experience />
      <Contact page="profile" />
    </>
  );
}
