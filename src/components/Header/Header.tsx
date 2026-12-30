import { Link, NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { navItems } from "../../data/profile";
import { PROFILE_PATH } from "../../data/site";
import { LanguageSwitch } from "../LanguageSwitch/LanguageSwitch";
import "./Header.css";

export function Header() {
  const { t } = useTranslation();

  return (
    <header className="header">
      <nav className="header__nav" aria-label={t("nav.ariaLabel")}>
        <Link className="header__logo" to="/">
          Daniel Juan
        </Link>
        <div className="header__links">
          {navItems.map((item) => (
            // Contacto existe en las dos páginas; el resto vive en la portada.
            <Link className="header__link" key={item.label} to={item.to}>
              {t(item.label)}
            </Link>
          ))}
          <NavLink className="header__link" to={PROFILE_PATH}>
            {t("nav.perfil")}
          </NavLink>
          <LanguageSwitch />
        </div>
      </nav>
    </header>
  );
}
