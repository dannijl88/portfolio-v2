import { useTranslation } from "react-i18next";
import { CV_URL, GITHUB_URL, LINKEDIN_URL } from "../../data/site";
import "./Footer.css";

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <span className="footer__name">Daniel Juan Lician</span>
        <div className="footer__links">
          <a
            className="footer__link"
            href={GITHUB_URL}
            target="_blank"
            rel="me noopener noreferrer"
          >
            {t("hero.social.github")}
          </a>
          <a
            className="footer__link"
            href={LINKEDIN_URL}
            target="_blank"
            rel="me noopener noreferrer"
          >
            {t("hero.social.linkedin")}
          </a>
          <a className="footer__link" href={CV_URL} target="_blank" download>
            CV
          </a>
        </div>
        <span className="footer__year">2026</span>
      </div>
    </footer>
  );
}
