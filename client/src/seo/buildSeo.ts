import { siteUrl, seoPages, seoPagesEn, socialImages, type SeoPageKey } from "./seoConfig";
import { localizePath, type Lang } from "../i18n/paths";

export interface SeoData {
  lang: Lang;
  title: string;
  canonical: string;
  meta: [attribute: "name" | "property", key: string, content: string][];
  alternates: [hrefLang: string, href: string][];
  structuredData: Record<string, unknown>[];
}

/** Única fuente de metadatos: la usan SeoHead (navegador) y el prerender (build). */
export function buildSeo(pageKey: SeoPageKey, requestedLang: Lang): SeoData {
  // Los juegos solo existen en español
  const bilingual = !seoPages[pageKey].path.startsWith("/games");
  const lang = bilingual ? requestedLang : "es";
  const page = { ...seoPages[pageKey], ...(lang === "en" ? seoPagesEn[pageKey] : {}) };
  const locale = lang === "en" ? "en-US" : "es-AR";
  const url = (target: Lang) => `${siteUrl}${localizePath(page.path, target)}`;
  const canonical = url(lang);
  const image = socialImages[lang];
  const personId = `${siteUrl}/#person`;

  const structuredData: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": personId,
      name: "Damian Marquez",
      jobTitle: lang === "en"
        ? "Senior Full Stack Developer and Technical Mentor"
        : "Desarrollador Full Stack Senior y mentor técnico",
      url: siteUrl,
      image,
      address: { "@type": "PostalAddress", addressLocality: "Buenos Aires", addressCountry: "AR" },
      knowsAbout: ["Go", "Java", "React", "TypeScript", "Distributed systems", "Software architecture", "AI automation", "Technical mentoring"],
      sameAs: ["https://www.linkedin.com/in/marquez-damian", "https://github.com/DamianMarquez"],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: page.title,
      description: page.description,
      inLanguage: locale,
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": personId },
    },
  ];

  if (pageKey === "home") {
    structuredData.push({
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Damian Marquez",
      description: page.description,
      inLanguage: locale,
      publisher: { "@id": personId },
    });
  } else {
    structuredData.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: lang === "en" ? "Home" : "Inicio", item: url(lang).replace(localizePath(page.path, lang), localizePath("/", lang)) },
        { "@type": "ListItem", position: 2, name: page.breadcrumb, item: canonical },
      ],
    });
  }

  if (page.profilePage) {
    structuredData.push({
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      "@id": `${canonical}#profile`,
      url: canonical,
      name: page.title,
      inLanguage: locale,
      mainEntity: { "@id": personId },
    });
  }

  return {
    lang,
    title: page.title,
    canonical,
    meta: [
      ["name", "description", page.description],
      ["name", "author", "Damian Marquez"],
      ["property", "og:title", page.title],
      ["property", "og:description", page.description],
      ["property", "og:type", "website"],
      ["property", "og:url", canonical],
      ["property", "og:image", image],
      ["property", "og:image:width", "1200"],
      ["property", "og:image:height", "630"],
      ["property", "og:locale", locale.replace("-", "_")],
      ["name", "twitter:card", "summary_large_image"],
      ["name", "twitter:title", page.title],
      ["name", "twitter:description", page.description],
      ["name", "twitter:image", image],
    ],
    alternates: bilingual
      ? [["es", url("es")], ["en", url("en")], ["x-default", url("es")]]
      : [],
    structuredData,
  };
}
