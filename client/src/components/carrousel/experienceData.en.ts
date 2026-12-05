import type { Company, Project } from "./types";

export const companyTextEn: Record<string, Partial<Company>> = {
  teamcubation: {
    from: "December 2022",
    to: "Present",
    summary: "Technical leadership and full stack development within a talent program, combining mentoring, architecture and delivery of internal products.",
    highlights: [
      "36+ developers mentored across 6 waves.",
      "Learning paths for GoLang, Java, TypeScript and React.",
      "Launched BoostersAI with Power Automate, Copilot Studio and N8N.",
    ],
  },
  "globant-cabify": {
    client: "Client: Cabify (COPs · Driver Acquisition), through Globant",
    from: "April 2021",
    to: "November 2022",
    location: "Buenos Aires Province, Argentina",
    summary: "Built driver acquisition systems and data middleware within the Cabify ecosystem.",
    highlights: [
      "Built the Harvey system to process requests and create Zendesk tickets.",
      "Middleware with gRPC, messaging and data synchronization with the CORE.",
      "Maintenance, technical support and advice on business applications.",
    ],
  },
  "baufest-bbva": {
    from: "February 2020",
    to: "April 2021",
    summary: "Full stack development for BBVA, combining legacy and modern Java with Spring, Go, Kotlin and frontend technologies.",
    highlights: [
      "Worked with Java 1.6/1.8, Spring, Spring Boot, Go and Kotlin.",
      "Experience with MS-SQL, PostgreSQL, JavaScript, HTML and CSS.",
      "Baufest Ambassador, Gaming Interest Group Leader and onboarding mentor.",
    ],
  },
  adamat: {
    role: "Systems Administration Manager",
    from: "April 2017",
    to: "February 2020",
    summary: "End-to-end management of the Systems and Administration area, accountable for goals, structure, people, operations and business decisions.",
    highlights: [
      "Planned general and specific short and long-term goals.",
      "Directed, supervised and led the Systems and Administration area.",
      "Took part in hiring, training and organizational structure.",
    ],
  },
  "coca-cola-latam": {
    client: "Client: Coca-Cola LATAM, through Process Technologies",
    from: "December 2006",
    to: "April 2017",
    summary: "More than ten years leading BI initiatives, data migrations, analytics tools and regional support for several Latin American countries.",
    highlights: [
      "Migration and unification of MSSQL 2000, MSSQL 2005 and DB Global.",
      "Created and grew the BI Support area for South Latin and Latin Center.",
      "Implemented QlikView, Master Data, Pricing and Value Chain Analysis.",
      "Grew the team under my responsibility from 1 to 4 people.",
    ],
  },
};

export const projectTextEn: Record<string, Partial<Project>> = {
  "teamcubation-mentoring": {
    name: "Talent Development Program",
    subtitle: "Mentoring, technical leadership and real delivery",
    period: "2022 - Present",
    description: "Technical training and growth program for new developers, with coaching, code reviews, architectural guidance, continuous feedback and work on real projects.",
    achievements: ["6 waves and 36+ people mentored", "Entry-level profiles growing into Semi-Senior responsibilities", "Technical coordination during product delivery"],
  },
  "teamcubation-automation": {
    name: "Internal Platforms & BoostersAI",
    subtitle: "Automation and AI for internal processes",
    period: "2022 - Present",
    description: "Oversight of and contributions to tools for QA, onboarding, user and profile generation, multi-database sync, risk calculation, and automation training for non-technical profiles.",
    achievements: ["Service orchestration and Google Chat integrations", "Risk application built with GoLang and React/TypeScript", "Multiple low-code and AI training cycles"],
  },
  "globant-harvey": {
    subtitle: "Harassment request processing",
    description: "System to receive and process harassment reports, resolve them and create Zendesk tickets with the outcome.",
    achievements: ["Maintained the website, frontend and backend", "Harvey Process Server", "Zendesk form integrated into the flow"],
  },
  "globant-middlewares": {
    subtitle: "Message centralization, filtering and enrichment",
    description: "Set of services to centralize data from the COPs area, filter Reservations messages, complete information from other applications and publish events through APIs and messaging systems.",
    achievements: ["Mediation between heterogeneous applications and the CORE", "Event-based synchronization", "Integrations with Kibana, Elastic, Rollbar and Amplitude"],
    technologies: ["GoLang", "gRPC", "Messaging", "Groovy", "Java", "Docker", "GitLab", "Google Cloud Run"],
  },
  "baufest-bbva-fullstack": {
    name: "BBVA Full Stack Development",
    subtitle: "Enterprise banking systems",
    description: "Development and maintenance of full stack solutions for BBVA, working on enterprise applications across the stack.",
    achievements: ["Evolved legacy Java applications", "Development with Spring and Spring Boot", "Took part in training and onboarding"],
  },
  "adamat-management": {
    name: "Systems & Administration Management",
    subtitle: "Operations, people and business coordination",
    description: "Responsible for planning, organizing and controlling the Systems and Administration area, coordinating operations, structure, purchasing, staff and support to senior management.",
    achievements: ["Defined goals and organizational structure", "Led the team and supervised its work", "Advised on hiring, training and administrative decisions"],
    technologies: ["Systems Management", "Team Leadership", "Strategic Planning", "Operations"],
  },
  "coca-cola-data": {
    name: "Data Centralization & Migration",
    subtitle: "Regional data foundations",
    description: "Centralized, migrated and unified databases from Argentina, Peru and Chile, later evolving into a global database for South Latin and Latin Center.",
    achievements: ["MSSQL 2000 centralization", "Migration to MSSQL 2005 and DB Global", "Unified regional information and stabilized processes"],
    technologies: ["MSSQL 2000", "MSSQL 2005", "DB Global", "Data Migration", "Master Data"],
  },
  "coca-cola-bi": {
    name: "BI Support & Value Chain Analysis",
    subtitle: "Support, analytics and team growth",
    description: "Created and led the BI support area for South Latin and Latin Center, supporting applications, QlikView, pricing, costs, discounts and Value Chain Analysis.",
    achievements: ["Expanded regional coverage", "Grew the team from 1 to 4 people", "Implemented and stabilized BI tools for LATAM"],
    technologies: ["QlikView", "BI", "SQL Server", "Pricing", "Value Chain Analysis", "Team Leadership"],
  },
};
