import { useTranslation } from "react-i18next";
import { slotlyfyBenefitKeys, slotlyfyLinks } from "../../data/projects";
import "./CaseStudy.css";

export function CaseStudy() {
  const { t } = useTranslation();

  return (
    <section
      className="case-study section"
      id="slotlyfy"
      aria-labelledby="case-study-title"
    >
      <div className="case-study__inner section__inner">
        <div className="case-study__content">
          <p className="section__eyebrow">{t("caseStudy.eyebrow")}</p>
          <h2 className="section__title" id="case-study-title">
            {t("caseStudy.title")}
          </h2>
          <p className="section__text">{t("caseStudy.description")}</p>
          <ul className="case-study__benefits">
            {slotlyfyBenefitKeys.map((key) => (
              <li className="case-study__benefit" key={key}>
                {t(`caseStudy.benefits.${key}`)}
              </li>
            ))}
          </ul>
          <a
            className="case-study__link"
            href={slotlyfyLinks.demo}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("caseStudy.demo")}
          </a>
        </div>
        <img
          className="case-study__image"
          src="/slotlyfy-demo.jpg"
          alt={t("caseStudy.imageAlt")}
          width={1200}
          height={800}
          loading="lazy"
        />
      </div>
    </section>
  );
}
