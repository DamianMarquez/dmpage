import React from 'react';
import { renderToString } from 'react-dom/server';
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router-dom';

import { portfolioRoutes } from './router/portfolioRoutes';
import { buildSeo } from './seo/buildSeo';
import { seoPages, type SeoPageKey } from './seo/seoConfig';
import { langFromPath, localizePath } from './i18n/paths';

const portfolioPaths = new Set(portfolioRoutes.map((route) => route.path));

/** Todas las rutas con HTML propio. Las de juegos llevan metadatos pero se renderizan en el cliente. */
export const pages = (Object.keys(seoPages) as SeoPageKey[]).flatMap((key) => {
  const { path } = seoPages[key];
  const paths = new Set([path, localizePath(path, 'en')]);
  return [...paths].map((url) => ({ url, seo: buildSeo(key, langFromPath(url)) }));
});

export async function render(url: string): Promise<string> {
  if (!portfolioPaths.has(url)) return '';

  const handler = createStaticHandler(portfolioRoutes);
  const context = await handler.query(new Request(`http://localhost${url}`));
  if (context instanceof Response) throw new Error(`No se pudo renderizar ${url}`);

  return renderToString(
    <React.StrictMode>
      <StaticRouterProvider
        router={createStaticRouter(handler.dataRoutes, context)}
        context={context}
        hydrate={false}
      />
    </React.StrictMode>
  );
}
