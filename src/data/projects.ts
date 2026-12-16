import type { Project } from "../types/portfolio";

export interface FeaturedProjectLinks {
  demo: string;
  backend: string;
  code: string;
}

// Enlaces reales del caso Slotlyfy (el repo y la demo aún se llaman bookit).
export const slotlyfyLinks: FeaturedProjectLinks = {
  demo: "https://bookit-gamma-three.vercel.app",
  backend: "https://bookit-api-y6p3.onrender.com",
  code: "https://github.com/dannijl88/bookit",
};

export const slotlyfyStack: string[] = [
  "Java 25",
  "Spring Boot",
  "Spring Security",
  "JPA/Hibernate",
  "PostgreSQL",
  "Flyway",
  "React",
  "Vite",
  "Tailwind",
];

// Claves de i18n de las funcionalidades reales del proyecto.
// Se renderizan como lista en la tarjeta destacada.
export const slotlyfyFeatureKeys: string[] = [
  "projects.slotlyfy.features.auth",
  "projects.slotlyfy.features.ownership",
  "projects.slotlyfy.features.availability",
  "projects.slotlyfy.features.blocks",
  "projects.slotlyfy.features.guest",
  "projects.slotlyfy.features.publicPage",
  "projects.slotlyfy.features.emails",
  "projects.slotlyfy.features.performance",
  "projects.slotlyfy.features.docs",
  "projects.slotlyfy.features.migrations",
  "projects.slotlyfy.features.pwa",
];

// Proyectos ordenados por relevancia para el objetivo freelance:
// primero las apps fullstack completas, después APIs y frontends.
export const projects: Project[] = [
  {
    name: "DevRecipes",
    description: "projects.devrecipes.description",
    tags: ["React", "TypeScript", "Spring Boot", "JWT", "MySQL"],
    demo: "https://recetas-app-4phf.vercel.app",
    code: "https://github.com/dannijl88/recetas-app",
    featured: false,
  },
  {
    name: "DevMovies",
    description: "projects.devmovies.description",
    tags: ["React", "Spring Boot", "TypeScript", "APIRest", "BEM"],
    demo: "https://github.com/dannijl88/movies-app",
    code: "https://github.com/dannijl88/movies-app",
    featured: false,
  },
  {
    name: "TaskFlow",
    description: "projects.taskflow.description",
    tags: ["React", "TypeScript", "Context API", "Vitest"],
    demo: "https://task-flow-sooty-pi.vercel.app",
    code: "https://github.com/dannijl88/TaskFlow",
    featured: false,
  },
  {
    name: "Medicina Tradicional China",
    description: "projects.medicinachina.description",
    tags: ["React", "Tailwind", "HTML", "CSS"],
    demo: "https://medicina-china.vercel.app/",
    code: "https://github.com/dannijl88/medicina-china-react",
    featured: false,
  },
  {
    name: "Gestor de Biblioteca",
    description: "projects.gestorbiblioteca.description",
    tags: ["Java", "Spring Boot", "Spring Data JPA", "MySQL", "Docker", "JUnit", "Mockito"],
    demo: "https://github.com/dannijl88/gestor-biblioteca",
    code: "https://github.com/dannijl88/gestor-biblioteca",
    featured: false,
  },
  {
    name: "Tienda de Música",
    description: "projects.tiendamusica.description",
    tags: ["Java", "Spring Boot", "Spring Data JPA", "MySQL", "Docker", "JUnit", "Mockito"],
    demo: "https://github.com/dannijl88/tienda-musica",
    code: "https://github.com/dannijl88/tienda-musica",
    featured: false,
  },
  {
    name: "App Clima",
    description: "projects.appclima.description",
    tags: ["React", "TypeScript", "Tailwind", "APIRest"],
    demo: "https://apptiempo.danijuan.com/",
    code: "https://github.com/dannijl88/app-clima-react",
    featured: false,
  },
  {
    name: "SpaceExplorer",
    description: "projects.spaceexplorer.description",
    tags: ["React", "TypeScript", "NASA API", "BEM"],
    demo: "https://space-explorer-livid.vercel.app",
    code: "https://github.com/dannijl88/space-explorer",
    featured: false,
  },
];
