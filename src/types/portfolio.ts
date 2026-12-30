export type PageKey = "home" | "profile";

export interface NavItem {
  label: string;
  to: string | { hash: string };
}

export interface Project {
  name: string;
  description: string;
  tags: string[];
  /** Solo si hay algo que ver: las APIs sin interfaz únicamente enlazan el código. */
  demo?: string;
  code: string;
}

/** Los textos están en i18n, en caseStudy.<id>.*. */
export interface CaseStudyItem {
  id: string;
  url: string;
  benefitKeys: string[];
  image: { src: string; width: number; height: number };
}

export interface ContactLink {
  labelKey: string;
  href: string;
  icon: "mail" | "linkedin" | "github" | "whatsapp" | "calendar";
  external?: boolean;
  rel?: string;
}
