import type { CaseStudyItem, Project } from "../types/portfolio";

// El repo y el despliegue conservan el nombre original del proyecto (bookit).
export const slotlyfyLinks = {
  demo: "https://bookit-gamma-three.vercel.app/negocio/peluqueria-demo",
  code: "https://github.com/dannijl88/bookit",
};

// Portada: trabajos explicados para negocios, sin tecnicismos.
export const caseStudies: CaseStudyItem[] = [
  {
    id: "slotlyfy",
    url: slotlyfyLinks.demo,
    benefitKeys: ["bookings", "overlaps", "team", "mobile"],
    image: { src: "/slotlyfy-demo.jpg", width: 1200, height: 800 },
  },
  {
    id: "codelen",
    url: "https://codelen.es",
    benefitKeys: ["quote", "catalogue", "training"],
    image: { src: "/codelen.jpg", width: 1280, height: 853 },
  },
];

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

// Perfil: detalle técnico para quien vaya a leer el código.
export const slotlyfyFeatureKeys: string[] = [
  "projects.slotlyfy.features.auth",
  "projects.slotlyfy.features.ownership",
  "projects.slotlyfy.features.availability",
  "projects.slotlyfy.features.blocks",
  "projects.slotlyfy.features.publicPage",
  "projects.slotlyfy.features.emails",
  "projects.slotlyfy.features.performance",
  "projects.slotlyfy.features.docs",
  "projects.slotlyfy.features.migrations",
  "projects.slotlyfy.features.pwa",
];

// Primero las apps fullstack, después las APIs y por último los frontends.
export const projects: Project[] = [
  {
    name: "DevRecipes",
    description: "projects.devrecipes.description",
    tags: ["React", "TypeScript", "Spring Boot", "JWT", "MySQL"],
    code: "https://github.com/dannijl88/recetas-app",
  },
  {
    name: "DevMovies",
    description: "projects.devmovies.description",
    tags: ["React", "Spring Boot", "TypeScript", "APIRest", "BEM"],
    code: "https://github.com/dannijl88/movies-app",
  },
  {
    name: "Gestor de Biblioteca",
    description: "projects.gestorbiblioteca.description",
    tags: ["Java", "Spring Boot", "Spring Data JPA", "MySQL", "Docker", "JUnit", "Mockito"],
    code: "https://github.com/dannijl88/gestor-biblioteca",
  },
  {
    name: "Tienda de Música",
    description: "projects.tiendamusica.description",
    tags: ["Java", "Spring Boot", "Spring Data JPA", "MySQL", "Docker", "JUnit", "Mockito"],
    code: "https://github.com/dannijl88/tienda-musica",
  },
  {
    name: "TaskFlow",
    description: "projects.taskflow.description",
    tags: ["React", "TypeScript", "Context API", "Vitest"],
    demo: "https://task-flow-sooty-pi.vercel.app",
    code: "https://github.com/dannijl88/TaskFlow",
  },
  {
    name: "SpaceExplorer",
    description: "projects.spaceexplorer.description",
    tags: ["React", "TypeScript", "NASA API", "BEM"],
    demo: "https://space-explorer-livid.vercel.app",
    code: "https://github.com/dannijl88/space-explorer",
  },
  {
    name: "Medicina Tradicional China",
    description: "projects.medicinachina.description",
    tags: ["React", "Tailwind", "HTML", "CSS"],
    demo: "https://medicina-china.vercel.app/",
    code: "https://github.com/dannijl88/medicina-china-react",
  },
];
