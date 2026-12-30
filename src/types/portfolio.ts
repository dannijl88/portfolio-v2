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

export interface ContactLink {
  labelKey: string;
  href: string;
  icon: "mail" | "linkedin" | "github" | "whatsapp" | "calendar";
  primary?: boolean;
  external?: boolean;
  rel?: string;
}
