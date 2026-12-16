import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { navItems } from "../../data/profile";
import { LanguageSwitch } from "../LanguageSwitch/LanguageSwitch";
import "./Header.css";

export function Header() {
  const { t } = useTranslation();

  return (
    <header className="header">
      <nav className="header__nav" aria-label={t("nav.ariaLabel")}>
        <Link
          className="header__logo"
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Daniel Juan
        </Link>
        <div className="header__links">
          {navItems.map((item) => (
            <a
              className="header__link"
              key={item.target}
              href={`#${item.target}`}
            >
              {t(item.label)}
            </a>
          ))}
          <LanguageSwitch />
        </div>
      </nav>
    </header>
  );
}
