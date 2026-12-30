import { useTranslation } from "react-i18next";
import { educationKeys, experienceKeys } from "../../data/profile";
import "./Experience.css";

export function Experience() {
  const { t } = useTranslation();
  const groups = [
    { name: "jobs", keys: experienceKeys },
    { name: "education", keys: educationKeys },
  ] as const;

  return (
    <section
      className="experience section"
      id="experiencia"
      aria-labelledby="experience-title"
    >
      <div className="section__inner">
        <p className="section__eyebrow">{t("experience.eyebrow")}</p>
        <h2 className="section__title" id="experience-title">
          {t("experience.title")}
        </h2>
        <div className="experience__groups">
          {groups.map(({ name, keys }) => (
            <div key={name}>
              <h3 className="experience__group-title">
                {t(`experience.${name}.title`)}
              </h3>
              <ul className="experience__list">
                {keys.map((key) => (
                  <li className="experience__item" key={key}>
                    <p className="experience__date">
                      {t(`experience.${name}.${key}.date`)}
                    </p>
                    <h4 className="experience__name">
                      {t(`experience.${name}.${key}.name`)}
                    </h4>
                    <p className="experience__text">
                      {t(`experience.${name}.${key}.text`)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
