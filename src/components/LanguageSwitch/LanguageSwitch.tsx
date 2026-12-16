import { useTranslation } from "react-i18next";
import "./LanguageSwitch.css";

export function LanguageSwitch() {
  const { i18n, t } = useTranslation();
  const currentLang = i18n.language.slice(0, 2) === "en" ? "en" : "es";

  const toggleLanguage = () => {
    const nextLang = currentLang === "es" ? "en" : "es";
    i18n.changeLanguage(nextLang);
  };

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className="lang-switch-container"
      aria-label={`ESEN. ${t("language.switchLabel", {
        language: t(`language.${currentLang}`),
      })}`}
    >
      <span className={`lang-switch-slider ${currentLang}`} aria-hidden="true" />
      <span
        className={`lang-switch-text ${currentLang === "es" ? "active" : ""}`}
        aria-hidden="true"
      >
        ES
      </span>
      <span
        className={`lang-switch-text ${currentLang === "en" ? "active" : ""}`}
        aria-hidden="true"
      >
        EN
      </span>
    </button>
  );
}
