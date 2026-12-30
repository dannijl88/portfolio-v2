import { useTranslation } from "react-i18next";
import type { CaseStudyItem } from "../../types/portfolio";
import "./CaseStudy.css";

interface CaseStudyProps {
  item: CaseStudyItem;
  /** Pone la imagen a la izquierda en escritorio. */
  reversed?: boolean;
}

export function CaseStudy({ item, reversed = false }: CaseStudyProps) {
  const { t } = useTranslation();
  const titleId = `${item.id}-title`;

  return (
    <section
      className={`case-study section${reversed ? " case-study--reversed" : ""}`}
      id={item.id}
      aria-labelledby={titleId}
    >
      <div className="case-study__inner section__inner">
        <div className="case-study__content">
          <p className="section__eyebrow">{t(`caseStudy.${item.id}.eyebrow`)}</p>
          <h2 className="section__title" id={titleId}>
            {t(`caseStudy.${item.id}.title`)}
          </h2>
          <p className="section__text">
            {t(`caseStudy.${item.id}.description`)}
          </p>
          <ul className="case-study__benefits">
            {item.benefitKeys.map((key) => (
              <li className="case-study__benefit" key={key}>
                {t(`caseStudy.${item.id}.benefits.${key}`)}
              </li>
            ))}
          </ul>
          <a
            className="case-study__link"
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t(`caseStudy.${item.id}.link`)}
          </a>
        </div>
        <img
          className="case-study__image"
          src={item.image.src}
          alt={t(`caseStudy.${item.id}.imageAlt`)}
          width={item.image.width}
          height={item.image.height}
          loading="lazy"
        />
      </div>
    </section>
  );
}
