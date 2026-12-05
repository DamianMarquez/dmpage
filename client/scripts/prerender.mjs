// Genera dist/<ruta>/index.html con metadatos y contenido, a partir del build del cliente y de entry-server.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const { pages, render } = await import(pathToFileURL(join(root, 'dist-ssr/entry-server.js')).href);

const escape = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

function withHead(template, seo) {
  const tags = [
    `<title>${escape(seo.title)}</title>`,
    `<link rel="canonical" href="${seo.canonical}" />`,
    ...seo.meta.map(([attribute, key, content]) => `<meta ${attribute}="${key}" content="${escape(content)}" />`),
    ...seo.alternates.map(([lang, href]) => `<link rel="alternate" hreflang="${lang}" href="${href}" />`),
    `<script id="seo-jsonld" type="application/ld+json">${JSON.stringify(seo.structuredData).replaceAll('<', '\\u003c')}</script>`,
  ].join('\n    ');

  const pattern = /<!-- SEO_START -->[\s\S]*<!-- SEO_END -->/;
  if (!pattern.test(template)) throw new Error('Faltan los marcadores SEO en index.html');

  return template
    .replace(/<html lang="[^"]*">/, `<html lang="${seo.lang}">`)
    .replace(pattern, () => tags);
}

const template = await readFile(join(dist, 'index.html'), 'utf8');
// Cáscara sin contenido para rutas desconocidas
await writeFile(join(dist, 'shell.html'), template);

for (const { url, seo } of pages) {
  const body = await render(url);
  const html = withHead(template, seo).replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  const directory = join(dist, url);
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, 'index.html'), html);
  console.log(`prerender ${url}${body ? '' : ' (solo metadatos)'}`);
}

await rm(join(root, 'dist-ssr'), { recursive: true, force: true });
