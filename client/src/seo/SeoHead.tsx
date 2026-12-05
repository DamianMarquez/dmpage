import { useEffect } from "react";
import { buildSeo } from "./buildSeo";
import type { SeoPageKey } from "./seoConfig";
import { useI18n } from "../i18n";

interface Props {
  page: SeoPageKey;
}

function upsert<T extends Element>(selector: string, create: () => T): T {
  return document.head.querySelector<T>(selector) ?? document.head.appendChild(create());
}

export default function SeoHead({ page }: Props) {
  const { lang } = useI18n();

  useEffect(() => {
    const seo = buildSeo(page, lang);
    document.documentElement.lang = seo.lang;
    document.title = seo.title;

    upsert("link[rel=canonical]", () =>
      Object.assign(document.createElement("link"), { rel: "canonical" })
    ).setAttribute("href", seo.canonical);

    for (const [attribute, key, content] of seo.meta) {
      upsert(`meta[${attribute}="${key}"]`, () => {
        const element = document.createElement("meta");
        element.setAttribute(attribute, key);
        return element;
      }).setAttribute("content", content);
    }

    document.head.querySelectorAll("link[rel=alternate][hreflang]").forEach((link) => link.remove());
    for (const [hrefLang, href] of seo.alternates) {
      const link = document.createElement("link");
      link.rel = "alternate";
      link.hreflang = hrefLang;
      link.href = href;
      document.head.appendChild(link);
    }

    upsert("script#seo-jsonld", () =>
      Object.assign(document.createElement("script"), { id: "seo-jsonld", type: "application/ld+json" })
    ).textContent = JSON.stringify(seo.structuredData);
  }, [page, lang]);

  return null;
}
