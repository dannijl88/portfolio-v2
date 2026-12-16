import { useTranslation } from "react-i18next";
import "./Process.css";

const stepKeys = ["one", "two", "three", "four"] as const;

export function Process() {
  const { t } = useTranslation();

  return (
    <section
      className="process section"
      id="proceso"
      aria-labelledby="process-title"
    >
      <div className="process__inner section__inner">
        <header className="process__header">
          <p className="section__eyebrow">{t("process.eyebrow")}</p>
          <h2 className="section__title" id="process-title">
            {t("process.heading")}
          </h2>
        </header>
        <ol className="process__steps">
          {stepKeys.map((step, index) => (
            <li className="process__step" key={step}>
              <span className="process__step-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="process__step-title">
                {t(`process.steps.${step}.title`)}
              </h3>
              <p className="process__step-text">
                {t(`process.steps.${step}.text`)}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
