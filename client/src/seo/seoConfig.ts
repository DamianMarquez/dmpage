export const siteUrl = "https://marquezdamian.com.ar";
export const socialImages = {
  es: `${siteUrl}/og-image.png`,
  en: `${siteUrl}/og-image.en.png`,
};

export type SeoPageKey =
  | "home"
  | "about"
  | "experience"
  | "skills"
  | "contact"
  | "games"
  | "hexagonalDefender"
  | "monolithMayhem";

export interface SeoPage {
  path: string;
  title: string;
  description: string;
  heading: string;
  breadcrumb?: string;
  profilePage?: boolean;
}

export const seoPages: Record<SeoPageKey, SeoPage> = {
  home: {
    path: "/",
    title: "Damian Marquez | Desarrollador Full Stack Senior",
    description:
      "Damian Marquez es desarrollador Full Stack Senior, arquitecto de soluciones y mentor técnico especializado en Go, Java, React, sistemas distribuidos y automatización con AI.",
    heading: "Damian Marquez",
  },
  about: {
    path: "/sections/about",
    title: "Sobre Damian Marquez | Arquitectura, liderazgo y mentoring",
    description:
      "Conocé la trayectoria de Damian Marquez en ingeniería de software, arquitectura de soluciones, liderazgo técnico, mentoring y automatización.",
    heading: "Sobre Damian Marquez",
    breadcrumb: "Sobre mí",
    profilePage: true,
  },
  experience: {
    path: "/sections/experience",
    title: "Experiencia profesional | Damian Marquez",
    description:
      "Experiencia profesional de Damian Marquez en Go, Java, React, sistemas distribuidos, Business Intelligence, cloud, automatización y liderazgo técnico.",
    heading: "Experiencia profesional",
    breadcrumb: "Experiencia",
  },
  skills: {
    path: "/sections/skills",
    title: "Skills y tecnologías | Go, Java, React y AI",
    description:
      "Stack técnico de Damian Marquez: Go, Java, Spring Boot, React, TypeScript, Node.js, bases de datos, cloud, mensajería, AI y automatización.",
    heading: "Skills y tecnologías",
    breadcrumb: "Skills",
  },
  contact: {
    path: "/sections/contact",
    title: "Contacto | Damian Marquez",
    description:
      "Contactá a Damian Marquez para oportunidades remotas, consultoría, arquitectura de software, mentoring técnico y colaboraciones interesantes.",
    heading: "Contacto",
    breadcrumb: "Contacto",
  },
  games: {
    path: "/games",
    title: "Juegos educativos | Damian Marquez",
    description: "Juegos interactivos para aprender conceptos de arquitectura y desarrollo de software.",
    heading: "Juegos educativos",
    breadcrumb: "Juegos",
  },
  hexagonalDefender: {
    path: "/games/hexagonal-defender",
    title: "Hexagonal Defender | Juegos educativos",
    description: "Defendé tu arquitectura. Identificá dónde pertenece cada componente de una Arquitectura Hexagonal.",
    heading: "Hexagonal Defender",
    breadcrumb: "Hexagonal Defender",
  },
  monolithMayhem: {
    path: "/games/monolith-mayhem",
    title: "Monolith Mayhem | Juegos educativos",
    description: "Construí un monolito modular y aprendé cómo el acoplamiento afecta los cambios.",
    heading: "Monolith Mayhem",
    breadcrumb: "Monolith Mayhem",
  },
};

/** Textos en inglés de las páginas del portfolio (los juegos solo existen en español). */
export const seoPagesEn: Partial<Record<SeoPageKey, Pick<SeoPage, "title" | "description" | "breadcrumb">>> = {
  home: {
    title: "Damian Marquez | Senior Full Stack Developer",
    description:
      "Damian Marquez is a Senior Full Stack Developer, solution architect and technical mentor specialized in Go, Java, React, distributed systems and AI automation.",
  },
  about: {
    title: "About Damian Marquez | Architecture, leadership and mentoring",
    description:
      "Damian Marquez’s path through software engineering, solution architecture, technical leadership, mentoring and automation.",
    breadcrumb: "About",
  },
  experience: {
    title: "Professional experience | Damian Marquez",
    description:
      "Damian Marquez’s experience in Go, Java, React, distributed systems, Business Intelligence, cloud, automation and technical leadership.",
    breadcrumb: "Experience",
  },
  skills: {
    title: "Skills and technologies | Go, Java, React and AI",
    description:
      "Damian Marquez’s stack: Go, Java, Spring Boot, React, TypeScript, Node.js, databases, cloud, messaging, AI and automation.",
    breadcrumb: "Skills",
  },
  contact: {
    title: "Contact | Damian Marquez",
    description:
      "Contact Damian Marquez about remote opportunities, consulting, software architecture, technical mentoring and collaborations.",
    breadcrumb: "Contact",
  },
};
