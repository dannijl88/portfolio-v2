import type { ContactLink, NavItem } from "../types/portfolio";
import {
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  WHATSAPP_URL,
} from "./site";
// Importamos cada icono por su ruta para evitar que el barrel de devicons-react
// arrastre todo el catálogo de iconos al bundle.
import ReactOriginal from "devicons-react/lib/icons/ReactOriginal";
import ReactrouterOriginal from "devicons-react/lib/icons/ReactrouterOriginal";
import TypescriptOriginal from "devicons-react/lib/icons/TypescriptOriginal";
import JavascriptOriginal from "devicons-react/lib/icons/JavascriptOriginal";
import VitejsOriginal from "devicons-react/lib/icons/VitejsOriginal";
import TailwindcssOriginal from "devicons-react/lib/icons/TailwindcssOriginal";
import JavaOriginal from "devicons-react/lib/icons/JavaOriginal";
import SpringOriginal from "devicons-react/lib/icons/SpringOriginal";
import MysqlOriginal from "devicons-react/lib/icons/MysqlOriginal";
import HibernateOriginal from "devicons-react/lib/icons/HibernateOriginal";
import GitOriginal from "devicons-react/lib/icons/GitOriginal";
import GithubOriginal from "devicons-react/lib/icons/GithubOriginal";
import DockerOriginal from "devicons-react/lib/icons/DockerOriginal";
import VitestOriginal from "devicons-react/lib/icons/VitestOriginal";
import JestPlain from "devicons-react/lib/icons/JestPlain";
import PostgresqlOriginal from "devicons-react/lib/icons/PostgresqlOriginal";
import JunitOriginal from "devicons-react/lib/icons/JunitOriginal";
import type { ComponentType, SVGProps } from "react";

export const navItems: NavItem[] = [
  { label: "nav.servicios", to: "/#servicios" },
  { label: "nav.proyecto", to: "/#slotlyfy" },
  { label: "nav.contacto", to: { hash: "#contacto" } },
];

// Claves de i18n (experience.jobs.* y experience.education.*), según el CV.
export const experienceKeys = ["iberlux", "freelance", "girona"] as const;
export const educationKeys = ["daw", "certificate", "languages"] as const;

export const stack = [
  {
    category: "frontend",
    items: [
      { name: "React", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Vite", icon: "vite" },
      { name: "React Router", icon: "reactrouter" },
      { name: "Tailwind", icon: "tailwind" },
    ],
  },
  {
    category: "backend",
    items: [
      { name: "Java", icon: "java" },
      { name: "Spring Boot", icon: "spring" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "mysql" },
      { name: "Hibernate", icon: "hibernate" },
    ],
  },
  {
    category: "testing",
    items: [
      { name: "Vitest", icon: "vitest" },
      { name: "Jest", icon: "jest" },
      { name: "JUnit", icon: "junit" },
    ],
  },
  {
    category: "tools",
    items: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github", invert: true },
      { name: "Docker", icon: "docker" },
    ],
  },
];

export const iconMap: Record<
  string,
  ComponentType<SVGProps<SVGElement> & { size?: number | string }>
> = {
  react: ReactOriginal,
  typescript: TypescriptOriginal,
  javascript: JavascriptOriginal,
  vite: VitejsOriginal,
  reactrouter: ReactrouterOriginal,
  java: JavaOriginal,
  spring: SpringOriginal,
  mysql: MysqlOriginal,
  git: GitOriginal,
  github: GithubOriginal,
  docker: DockerOriginal,
  vitest: VitestOriginal,
  tailwind: TailwindcssOriginal,
  jest: JestPlain,
  postgresql: PostgresqlOriginal,
  hibernate: HibernateOriginal,
  junit: JunitOriginal,
};

export const contactLinks: ContactLink[] = [
  {
    labelKey: "contact.links.email",
    href: `mailto:${EMAIL}`,
    icon: "mail",
  },
  {
    labelKey: "contact.links.whatsapp",
    href: WHATSAPP_URL,
    icon: "whatsapp",
    external: true,
    rel: "noopener noreferrer",
  },
  {
    labelKey: "contact.links.linkedin",
    href: LINKEDIN_URL,
    icon: "linkedin",
    external: true,
    rel: "me noopener noreferrer",
  },
  {
    labelKey: "contact.links.github",
    href: GITHUB_URL,
    icon: "github",
    external: true,
    rel: "me noopener noreferrer",
  },
];
