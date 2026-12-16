import { useTranslation } from "react-i18next";
import "./Services.css";

const serviceKeys = ["webs", "management", "automation", "maintenance"] as const;
const exampleKeys = ["one", "two", "three"] as const;

export function Services() {
  const { t } = useTranslation();

  return (
    <section
      className="services section"
      id="servicios"
      aria-labelledby="services-title"
    >
      <div className="services__inner section__inner">
        <header className="services__header">
          <p className="section__eyebrow">{t("services.title")}</p>
          <h2 className="section__title" id="services-title">
            {t("services.heading")}
          </h2>
          <p className="section__text">{t("services.description")}</p>
        </header>
        <div className="services__grid">
          {serviceKeys.map((service) => (
            <article className="services__card" key={service}>
              <h3 className="services__card-title">
                {t(`services.items.${service}.title`)}
              </h3>
              <p className="services__card-problem">
                {t(`services.items.${service}.problem`)}
              </p>
              <ul className="services__card-examples">
                {exampleKeys.map((example) => (
                  <li className="services__card-example" key={example}>
                    {t(`services.items.${service}.examples.${example}`)}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
