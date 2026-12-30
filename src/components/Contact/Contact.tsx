import { useTranslation } from "react-i18next";
import { contactLinks } from "../../data/profile";
import {
  CALENDLY_URL,
  SHOW_CALENDLY,
} from "../../data/site";
import type { ContactLink, PageKey } from "../../types/portfolio";
import "./Contact.css";

// Enlaces opcionales ocultos tras constantes (ver src/data/site.ts).
// TODO: Cuando exista CALENDLY_URL real, activar su constante.
const extraContactLinks: ContactLink[] = [
  ...(SHOW_CALENDLY && CALENDLY_URL
    ? [
        {
          labelKey: "contact.links.calendly",
          href: CALENDLY_URL,
          icon: "calendar" as const,
          external: true,
          rel: "noopener noreferrer",
        },
      ]
    : []),
];

function ContactIcon({ icon }: { icon: ContactLink["icon"] }) {
  if (icon === "mail") {
    return (
      <svg className="contact__icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 6h16v12H4z" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    );
  }

  if (icon === "linkedin") {
    return (
      <svg className="contact__icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6.5 10v8" />
        <path d="M6.5 6v.5" />
        <path d="M11 18v-8" />
        <path d="M11 13.5c0-2 1.2-3.5 3.2-3.5 1.9 0 3.3 1.2 3.3 3.7V18" />
      </svg>
    );
  }

  if (icon === "whatsapp") {
    return (
      <svg className="contact__icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 20l1.2-3.6A8 8 0 1 1 8 19z" />
        <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5" />
      </svg>
    );
  }

  if (icon === "calendar") {
    return (
      <svg className="contact__icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 6h16v14H4z" />
        <path d="M4 10h16" />
        <path d="M8 4v4" />
        <path d="M16 4v4" />
      </svg>
    );
  }

  return (
    <svg className="contact__icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3.5a8.5 8.5 0 0 0-2.7 16.6c.4.1.5-.2.5-.4v-1.5c-2.2.5-2.7-.9-2.7-.9-.4-.9-.9-1.2-.9-1.2-.7-.5 0-.5 0-.5.8.1 1.2.8 1.2.8.7 1.2 1.9.9 2.4.7.1-.5.3-.9.5-1.1-1.8-.2-3.6-.9-3.6-3.9 0-.9.3-1.6.8-2.1-.1-.2-.4-1 .1-2.1 0 0 .7-.2 2.2.8a7.7 7.7 0 0 1 4 0c1.5-1 2.2-.8 2.2-.8.5 1.1.2 1.9.1 2.1.5.5.8 1.2.8 2.1 0 3-1.8 3.7-3.6 3.9.3.3.6.8.6 1.6v2.3c0 .2.1.5.6.4A8.5 8.5 0 0 0 12 3.5Z" />
    </svg>
  );
}

export function Contact({ page }: { page: PageKey }) {
  const { t } = useTranslation();
  // Canal principal: WhatsApp para negocios, email para empresas que contratan.
  const primaryKey =
    page === "home" ? "contact.links.whatsapp" : "contact.links.email";
  const allLinks = [...contactLinks, ...extraContactLinks];
  const links = [
    ...allLinks.filter((link) => link.labelKey === primaryKey),
    ...allLinks.filter((link) => link.labelKey !== primaryKey),
  ];

  return (
    <section
      className="contact section"
      id="contacto"
      aria-labelledby="contact-title"
    >
      <div className="contact__inner section__inner">
        <p className="section__eyebrow">{t("contact.title")}</p>
        <h2 className="contact__title section__title" id="contact-title">
          {t(`${page}.contact.heading`)}
        </h2>
        <p className="contact__text">{t(`${page}.contact.text`)}</p>
        <div className="contact__links">
          {links.map((link) => {
            const className = link.labelKey === primaryKey
              ? "contact__link contact__link--primary"
              : "contact__link";
            return (
              <a
                className={className}
                href={link.href}
                key={link.labelKey}
                target={link.external ? "_blank" : undefined}
                rel={link.rel}
              >
                <ContactIcon icon={link.icon} />
                <span className="contact__label">{t(link.labelKey)}</span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
